-- Run in EACH game D1 separately. JST calendar days; today is partial.
-- Legacy session events cannot be converted into unique browsers.
WITH clock AS (SELECT CAST((unixepoch('now')+32400)/86400 AS INTEGER) AS today),
played AS (SELECT visitor_hash,day_jst FROM gameplay_daily_activity,clock WHERE played=1 AND day_jst BETWEEN today-89 AND today),
first_seen AS (SELECT visitor_hash,MIN(day_jst) AS first_day FROM played GROUP BY visitor_hash),
weekly AS (SELECT DISTINCT visitor_hash FROM played,clock WHERE day_jst>=today-6),
cohorts AS (SELECT f.visitor_hash,f.first_day,
 EXISTS(SELECT 1 FROM played p WHERE p.visitor_hash=f.visitor_hash AND p.day_jst=f.first_day+1) AS d1,
 EXISTS(SELECT 1 FROM played p WHERE p.visitor_hash=f.visitor_hash AND p.day_jst=f.first_day+7) AS d7
 FROM first_seen f)
SELECT
 (SELECT COUNT(DISTINCT visitor_hash) FROM played,clock WHERE day_jst=today) AS dau_today,
 (SELECT COUNT(DISTINCT visitor_hash) FROM played,clock WHERE day_jst=today-1) AS dau_yesterday,
 (SELECT COUNT(*) FROM weekly) AS wau,
 (SELECT COUNT(DISTINCT visitor_hash) FROM played,clock WHERE day_jst>=today-29) AS mau,
 (SELECT COUNT(*) FROM weekly w JOIN first_seen f USING(visitor_hash),clock WHERE f.first_day<today-6) AS returning_wau,
 (SELECT ROUND(100.0*SUM(f.first_day<today-6)/NULLIF(COUNT(*),0),1) FROM weekly w JOIN first_seen f USING(visitor_hash),clock) AS returning_share_pct,
 (SELECT COUNT(*) FROM cohorts,clock WHERE first_day BETWEEN today-30 AND today-2) AS d1_eligible,
 (SELECT ROUND(100.0*AVG(d1),1) FROM cohorts,clock WHERE first_day BETWEEN today-30 AND today-2) AS d1_pct,
 (SELECT COUNT(*) FROM cohorts,clock WHERE first_day BETWEEN today-30 AND today-8) AS d7_eligible,
 (SELECT ROUND(100.0*AVG(d7),1) FROM cohorts,clock WHERE first_day BETWEEN today-30 AND today-8) AS d7_pct;

-- Acquisition by temporary session, not unique browser. Existing 30-day data unchanged.
-- Only sources with a known UTM are definitively classified.
SELECT source,COUNT(DISTINCT CASE WHEN event='visit' THEN session_id END) AS visits,
 COUNT(DISTINCT CASE WHEN event<>'visit' THEN session_id END) AS playing_sessions
FROM gameplay_events WHERE received_at>= (unixepoch('now')-30*86400)*1000
GROUP BY source ORDER BY visits DESC;
