package de.wortschatz.geschichten;

import android.app.Activity;
import android.content.Intent;
import android.media.AudioFormat;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.ParcelFileDescriptor;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import java.io.IOException;
import java.io.OutputStream;
import java.util.ArrayList;

/** Speech as text, with the recognition that is on the phone. This app itself has no internet permission and stores no sound. Everything here runs on the main thread. */
class Hearing implements RecognitionListener {
  interface Out { void text(String t, boolean done, boolean pack); }
  static final int SILENCE = 25000;
  final Activity app;
  final Out out;
  final Handler main = new Handler(Looper.getMainLooper());
  SpeechRecognizer r;
  ParcelFileDescriptor end;
  byte[] sound;            // null while dictating
  String text = "";
  boolean live, own, pack; // own: the recognition that works without the internet
  int quiet, turn;
  final Runnable late = new Runnable() { @Override public void run() { onError(SpeechRecognizer.ERROR_SPEECH_TIMEOUT); } };

  Hearing(Activity app, Out out) { this.app = app; this.out = out; }

  static boolean offline(Activity a) { return android.os.Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(a); }
  /** "file": can write down a recording, "live": only while somebody speaks, "": not at all */
  static String can(Activity a) { return !offline(a) && !SpeechRecognizer.isRecognitionAvailable(a) ? "" : android.os.Build.VERSION.SDK_INT >= 33 ? "file" : "live"; }

  void recording(byte[] pcm) { begin(pcm); }
  void dictation() { begin(null); }

  void begin(byte[] pcm) {
    stop();
    sound = pcm; text = ""; pack = false; quiet = 0; live = true;
    own = offline(app);
    listen();
  }

  void listen() {
    release();
    r = own ? SpeechRecognizer.createOnDeviceSpeechRecognizer(app) : SpeechRecognizer.createSpeechRecognizer(app);
    r.setRecognitionListener(this);
    Intent i = ask();
    if (sound != null) try { i = feed(i); } catch (IOException e) { fail(); return; }
    turn++;
    main.postDelayed(late, SILENCE);
    r.startListening(i);
  }

  Intent ask() {
    return new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
      .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
      .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "de-DE")
      .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
      .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, app.getPackageName());
  }

  /** Hands the recording over through a pipe: 16 kHz, mono, 16 bit. */
  Intent feed(Intent i) throws IOException {
    final ParcelFileDescriptor[] p = ParcelFileDescriptor.createPipe();
    final byte[] b = sound;
    end = p[0];
    new Thread(new Runnable() { @Override public void run() {
      OutputStream o = new ParcelFileDescriptor.AutoCloseOutputStream(p[1]);
      try { o.write(b); o.write(new byte[32000]); } catch (IOException e) { /* the other side has heard enough */ }
      finally { try { o.close(); } catch (IOException e) { /* closed already */ } }
    } }).start();
    return i.putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE, end)
      .putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_CHANNEL_COUNT, 1)
      .putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_ENCODING, AudioFormat.ENCODING_PCM_16BIT)
      .putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_SAMPLING_RATE, 16000)
      .putExtra(RecognizerIntent.EXTRA_SEGMENTED_SESSION, RecognizerIntent.EXTRA_AUDIO_SOURCE);
  }

  static String best(Bundle b) {
    ArrayList<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
    return l == null || l.isEmpty() || l.get(0) == null ? "" : l.get(0).trim();
  }
  void add(String t) { if (!t.isEmpty()) { text = text.isEmpty() ? t : text + " " + t; quiet = 0; } }
  void again() { main.removeCallbacks(late); if (live) main.postDelayed(late, SILENCE); }

  @Override public void onPartialResults(Bundle b) { if (!live) return; again(); String t = best(b); if (!t.isEmpty()) out.text(text.isEmpty() ? t : text + " " + t, false, false); }
  @Override public void onSegmentResults(Bundle b) { if (!live) return; again(); add(best(b)); out.text(text, false, false); }
  @Override public void onEndOfSegmentedSession() { if (live) finish(); }
  @Override public void onResults(Bundle b) {
    if (!live) return;
    add(best(b));
    if (sound != null) { finish(); return; }
    out.text(text, false, false);
    listen(); // a pause while dictating is not the end
  }
  @Override public void onError(int code) {
    if (!live) return;
    boolean nothing = code == SpeechRecognizer.ERROR_NO_MATCH || code == SpeechRecognizer.ERROR_SPEECH_TIMEOUT;
    if (sound == null && nothing && ++quiet < 3) { listen(); return; }
    if (!text.isEmpty()) { finish(); return; }
    if (own && !(sound == null && nothing)) {
      if (android.os.Build.VERSION.SDK_INT >= 33 && (code == SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE || code == SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED)) { pack = code == SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE; try { r.triggerModelDownload(ask()); } catch (RuntimeException e) { pack = false; } }
      own = false;
      if (SpeechRecognizer.isRecognitionAvailable(app)) { listen(); return; }
    }
    fail();
  }
  @Override public void onReadyForSpeech(Bundle b) {}
  @Override public void onBeginningOfSpeech() { if (live) again(); }
  @Override public void onRmsChanged(float f) {}
  @Override public void onBufferReceived(byte[] b) {}
  @Override public void onEndOfSpeech() {}
  @Override public void onEvent(int i, Bundle b) {}

  void finish() { String t = text; stop(); out.text(t, true, false); }
  void fail() { boolean p = pack; stop(); out.text("", true, p); }
  void stop() { live = false; sound = null; release(); }
  void release() {
    main.removeCallbacks(late);
    if (r != null) { r.setRecognitionListener(null); r.destroy(); r = null; }
    if (end != null) { try { end.close(); } catch (IOException e) { /* closed already */ } end = null; }
  }
}
