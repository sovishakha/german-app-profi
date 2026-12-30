package de.wortschatz.geschichten;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONException;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/**
 * One notification a day. The web app hands over the time and the text for each of the next days ("2026-12-30": "...").
 * The alarm is set again whenever the app is opened. After a restart of the phone it therefore waits for the next visit:
 * starting with the phone would need a permission that virus scanners dislike.
 * A day without a text, for example because the goal is already met, shows nothing.
 */
public class Reminder extends BroadcastReceiver {
  static final String CHANNEL = "daily", SHOW = "de.wortschatz.geschichten.SHOW";

  static SharedPreferences store(Context c) { return c.getSharedPreferences("reminder", Context.MODE_PRIVATE); }
  static String today() { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()); }

  static void plan(Context c) {
    AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent p = PendingIntent.getBroadcast(c, 1, new Intent(c, Reminder.class).setAction(SHOW), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    am.cancel(p);
    try {
      JSONObject o = new JSONObject(store(c).getString("plan", "{}"));
      if (!o.optBoolean("on")) return;
      Calendar t = Calendar.getInstance();
      t.set(Calendar.HOUR_OF_DAY, o.getInt("h")); t.set(Calendar.MINUTE, o.getInt("m")); t.set(Calendar.SECOND, 0); t.set(Calendar.MILLISECOND, 0);
      if (t.getTimeInMillis() <= System.currentTimeMillis()) t.add(Calendar.DAY_OF_MONTH, 1);
      am.set(AlarmManager.RTC_WAKEUP, t.getTimeInMillis(), p);
    } catch (JSONException e) { /* no plan yet */ }
  }

  @Override public void onReceive(Context c, Intent i) {
    if (SHOW.equals(i.getAction())) show(c);
    plan(c);
  }

  static void show(Context c) {
    String text;
    try { text = new JSONObject(store(c).getString("plan", "{}")).getJSONObject("msgs").optString(today()); } catch (JSONException e) { return; }
    if (text.isEmpty() || today().equals(store(c).getString("shown", ""))) return;
    NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    Intent open = new Intent(c, Main.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
    Notification.Builder b = (Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CHANNEL) : new Notification.Builder(c)).setSmallIcon(R.drawable.note).setColor(0xff2a6fdb).setContentTitle("Profi").setContentText(text)
      .setStyle(new Notification.BigTextStyle().bigText(text)).setAutoCancel(true)
      .setContentIntent(PendingIntent.getActivity(c, 2, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
    if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Tägliche Erinnerung", NotificationManager.IMPORTANCE_DEFAULT));
    nm.notify(1, b.build());
    store(c).edit().putString("shown", today()).apply();
  }
}
