package de.wortschatz.geschichten;

import android.app.Activity;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.*;
import java.io.*;
import java.util.*;

/** Shows the web app from the files inside the APK. The only thing it may reach on the internet is the optional account, at the addresses in ACCOUNT. */
public class Main extends Activity {
  static final String HOST = "appassets.androidplatform.net";
  /** Signing in, renewing the sign-in, and the stored progress. */
  static final List<String> ACCOUNT = Arrays.asList("identitytoolkit.googleapis.com", "securetoken.googleapis.com", "firestore.googleapis.com");
  WebView web;
  volatile TextToSpeech tts;
  volatile boolean german;
  boolean visited;
  Hearing hearing;
  static final String GOOGLE = "com.google.android.tts";
  static final String MIC = android.Manifest.permission.RECORD_AUDIO;
  static final String[] AUDIO = { PermissionRequest.RESOURCE_AUDIO_CAPTURE };
  PermissionRequest asked;

  @Override public void onRequestPermissionsResult(int code, String[] names, int[] results) {
    if (code == 2) { js("wortRemind", String.valueOf(results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED)); return; }
    if (code == 3) { if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) hearing.dictation(); else heard("", true, false); return; }
    if (asked == null) return;
    if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) asked.grant(AUDIO); else asked.deny();
    asked = null;
  }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setBackgroundColor(Color.TRANSPARENT);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    web.addJavascriptInterface(new Bridge(), "WortApp");
    web.setWebChromeClient(new WebChromeClient() {
      /** Only the microphone, only for the app's own pages, for the speaking exercise. */
      @Override public void onPermissionRequest(final PermissionRequest r) {
        runOnUiThread(new Runnable() { @Override public void run() {
          boolean mic = HOST.equals(r.getOrigin().getHost()) && Arrays.asList(r.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE);
          if (!mic) { r.deny(); return; }
          if (checkSelfPermission(MIC) == PackageManager.PERMISSION_GRANTED) { r.grant(AUDIO); return; }
          if (asked != null) asked.deny();
          asked = r;
          requestPermissions(new String[] { MIC }, 1);
        } });
      }
    });
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        if (HOST.equals(r.getUrl().getHost())) {
          String p = r.getUrl().getPath();
          p = p == null || p.equals("/") ? "index.html" : p.substring(1);
          try { return answer(200, "OK", type(p), getAssets().open("site/" + p)); } catch (IOException e) { /* 404 below */ }
        }
        if ("https".equals(r.getUrl().getScheme()) && ACCOUNT.contains(r.getUrl().getHost())) return null;
        return answer(404, "Not Found", "text/plain", new ByteArrayInputStream(new byte[0]));
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith("https://" + HOST + "/"); }
    });
    setContentView(web);
    hearing = new Hearing(this, new Hearing.Out() { @Override public void text(String t, boolean done, boolean pack) { heard(t, done, pack); } });
    startVoice(null);
    web.loadUrl("https://" + HOST + "/");
  }

  /** Connects to the phone's own reader. If that has no German voice, Google's reader is tried, where it is installed. */
  void startVoice(final String engine) {
    german = false;
    final TextToSpeech[] me = new TextToSpeech[1];
    me[0] = tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
      @Override public void onInit(final int status) {
        runOnUiThread(new Runnable() { @Override public void run() { if (tts == me[0]) ready(status, engine); } });
      }
    }, engine);
  }
  void ready(int status, String engine) {
    boolean ok = status == TextToSpeech.SUCCESS && tts.setLanguage(Locale.GERMANY) >= TextToSpeech.LANG_AVAILABLE;
    if (!ok && engine == null) for (TextToSpeech.EngineInfo e : tts.getEngines()) if (e.name.equals(GOOGLE) && !GOOGLE.equals(tts.getDefaultEngine())) { tts.shutdown(); startVoice(GOOGLE); return; }
    if (!ok) return;
    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
      @Override public void onStart(String id) {}
      @Override public void onDone(String id) { said(id); }
      @Override public void onError(String id) { said(id); }
      /** Which word is being read, from Android 8 on. */
      @Override public void onRangeStart(String id, int start, int end, int frame) { js("wortAt", id + "," + start); }
    });
    pickVoice();
    german = true;
    js("wortVoices", "");
  }
  /** German voices that are on the phone, best quality first. Voices that need the internet only count where there is no other. */
  List<Voice> voices() {
    List<Voice> here = new ArrayList<Voice>(), online = new ArrayList<Voice>();
    Set<Voice> all = null;
    try { all = tts.getVoices(); } catch (RuntimeException e) { /* some readers can't list their voices */ }
    if (all != null) for (Voice v : all) {
      if (v == null || v.getLocale() == null || !isGerman(v.getLocale()) || v.getName().endsWith("-language")) continue;
      if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
      (v.isNetworkConnectionRequired() ? online : here).add(v);
    }
    List<Voice> l = here.isEmpty() ? online : here;
    Collections.sort(l, new Comparator<Voice>() { @Override public int compare(Voice a, Voice b) {
      return a.getQuality() != b.getQuality() ? b.getQuality() - a.getQuality() : a.getName().compareTo(b.getName());
    } });
    return l.size() > 8 ? l.subList(0, 8) : l;
  }
  static boolean isGerman(Locale l) {
    try { return l.getISO3Language().equals("deu") && (l.getCountry().isEmpty() || l.getISO3Country().equals("DEU")); } catch (MissingResourceException e) { return false; }
  }
  /** The learner's choice. Without one, the reader's own German voice stays unless the phone has a better one. */
  void pickVoice() {
    List<Voice> l = voices();
    if (l.isEmpty()) return;
    String want = getPreferences(MODE_PRIVATE).getString("voice", ""), own = voiceName();
    Voice best = l.get(0);
    for (Voice v : l) if (v.getName().equals(own) && v.getQuality() >= best.getQuality()) best = v;
    for (Voice v : l) if (v.getName().equals(want)) best = v;
    tts.setVoice(best);
  }
  String voiceName() { try { Voice v = tts.getVoice(); return v == null ? "" : v.getName(); } catch (RuntimeException e) { return ""; } }

  static WebResourceResponse answer(int code, String why, String type, InputStream in) {
    Map<String, String> h = new HashMap<String, String>();
    h.put("Cache-Control", "no-store");
    return new WebResourceResponse(type, type.startsWith("text") || type.contains("json") || type.contains("svg") ? "utf-8" : null, code, why, h, in);
  }

  static String type(String p) {
    String e = p.substring(p.lastIndexOf('.') + 1);
    if (e.equals("html")) return "text/html";
    if (e.equals("js")) return "text/javascript";
    if (e.equals("css")) return "text/css";
    if (e.equals("json")) return "application/json";
    if (e.equals("svg")) return "image/svg+xml";
    if (e.equals("png")) return "image/png";
    if (e.equals("woff2")) return "font/woff2";
    return "application/octet-stream";
  }

  void heard(String t, boolean done, boolean pack) {
    try { js("wortText", new org.json.JSONObject().put("t", t).put("done", done).put("pack", pack).toString()); } catch (org.json.JSONException e) { /* cannot happen with these values */ }
  }
  void said(String id) { js("wortSaid", id); }
  void js(final String f, final String a) {
    runOnUiThread(new Runnable() { @Override public void run() { web.evaluateJavascript("window." + f + "&&" + f + "(" + a + ")", null); } });
  }

  class Bridge {
    /** False when the phone has no German voice. */
    @JavascriptInterface public boolean say(String text, float rate, int id) {
      if (!german) return false;
      tts.setSpeechRate(rate);
      return tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, String.valueOf(id)) == TextToSpeech.SUCCESS;
    }
    @JavascriptInterface public void hush() { if (tts != null) tts.stop(); }
    /** The German voices to choose from: [{"n": name, "on": in use}] */
    @JavascriptInterface public String voices() {
      org.json.JSONArray a = new org.json.JSONArray();
      if (german) { String on = voiceName(); try { for (Voice v : Main.this.voices()) a.put(new org.json.JSONObject().put("n", v.getName()).put("on", v.getName().equals(on))); } catch (org.json.JSONException e) { /* cannot happen with these values */ } }
      return a.toString();
    }
    @JavascriptInterface public void voice(String name) { getPreferences(MODE_PRIVATE).edit().putString("voice", name).apply(); if (german) pickVoice(); }
    /** Opens the phone's settings for reading aloud, where more voices can be downloaded. */
    @JavascriptInterface public void moreVoices() {
      runOnUiThread(new Runnable() { @Override public void run() {
        for (String a : new String[] { "com.android.settings.TTS_SETTINGS", android.provider.Settings.ACTION_SETTINGS })
          try { startActivity(new android.content.Intent(a)); visited = true; return; } catch (RuntimeException e) { /* try the next one */ }
      } });
    }
    @JavascriptInterface public void copy(final String text) {
      runOnUiThread(new Runnable() { @Override public void run() {
        ((android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(android.content.ClipData.newPlainText("Profi", text));
      } });
    }
    /** What the phone can write down: "file", "live" or "". */
    @JavascriptInterface public String hears() { return Hearing.can(Main.this); }
    /** Writes down a recording, sent as base64: 16 kHz, mono, 16 bit. */
    @JavascriptInterface public void transcribe(String pcm) {
      final byte[] b = android.util.Base64.decode(pcm, android.util.Base64.DEFAULT);
      runOnUiThread(new Runnable() { @Override public void run() { hearing.recording(b); } });
    }
    /** Writes along while the learner speaks. */
    @JavascriptInterface public void dictate() {
      runOnUiThread(new Runnable() { @Override public void run() {
        if (checkSelfPermission(MIC) == PackageManager.PERMISSION_GRANTED) hearing.dictation(); else requestPermissions(new String[] { MIC }, 3);
      } });
    }
    @JavascriptInterface public void stopText() { runOnUiThread(new Runnable() { @Override public void run() { hearing.stop(); } }); }
    /** Short vibration. Newer Android versions have crisp built-in effects. */
    @JavascriptInterface public void buzz(int effect, String times, String strengths) {
      Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
      if (v == null || !v.hasVibrator()) return;
      String[] a = times.split(","), b = strengths.split(",");
      long[] t = new long[a.length]; int[] s = new int[a.length];
      for (int i = 0; i < a.length; i++) { t[i] = Long.parseLong(a[i]); s[i] = Integer.parseInt(b[i]); }
      if (android.os.Build.VERSION.SDK_INT >= 29 && effect >= 0) { v.vibrate(VibrationEffect.createPredefined(effect)); return; }
      if (android.os.Build.VERSION.SDK_INT >= 26) { v.vibrate(VibrationEffect.createWaveform(t, s, -1)); return; }
      v.vibrate(t, -1);
    }
    /** Daily reminder: {on, h, m, ask, msgs: {"2026-12-30": "text"}}. Asks for the permission only when the learner has just switched it on. */
    @JavascriptInterface public void remind(final String plan) {
      final boolean ask;
      try { org.json.JSONObject o = new org.json.JSONObject(plan); ask = o.optBoolean("on") && o.optBoolean("ask"); } catch (org.json.JSONException e) { return; }
      Reminder.store(Main.this).edit().putString("plan", plan).apply();
      Reminder.plan(Main.this);
      if (!ask) return;
      runOnUiThread(new Runnable() { @Override public void run() {
        String p = android.Manifest.permission.POST_NOTIFICATIONS;
        if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) { requestPermissions(new String[] { p }, 2); return; }
        js("wortRemind", String.valueOf(getSystemService(android.app.NotificationManager.class).areNotificationsEnabled()));
      } });
    }
    @JavascriptInterface public void bar(final String colour) {
      runOnUiThread(new Runnable() { @Override public void run() { try { getWindow().setStatusBarColor(Color.parseColor(colour)); } catch (IllegalArgumentException e) { } } });
    }
  }

  /** Back goes one step back inside the app and closes it only from the start page. */
  @Override public void onBackPressed() {
    web.evaluateJavascript("window.wortBack?wortBack():false", new ValueCallback<String>() {
      @Override public void onReceiveValue(String v) { if (!"true".equals(v)) finish(); }
    });
  }
  @Override protected void onPause() { super.onPause(); if (tts != null) tts.stop(); if (hearing.live) hearing.finish(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); if (visited) { visited = false; tts.shutdown(); startVoice(null); } }
  @Override protected void onDestroy() { if (tts != null) tts.shutdown(); hearing.stop(); web.destroy(); super.onDestroy(); }
}
