// #require "__std"
(function () {
  const __now = Date.now;
  const __date = new Date(0);
  let __lastTs = NaN;

  function __sync(ts) {
    const t = ts === undefined ? __now() : +ts;
    if (t !== __lastTs) {
      __date.setTime(t);
      __lastTs = t;
    }
    return __date;
  }

  __hzs_export("std.time", {
    now: () => __now(),
    unix: (ts) => Math.floor((ts === undefined ? __now() : +ts) / 1000),

    year: (ts) => __sync(ts).getFullYear(),
    month: (ts) => __sync(ts).getMonth() + 1,
    day: (ts) => __sync(ts).getDate(),
    weekday: (ts) => __sync(ts).getDay(),
    hour: (ts) => __sync(ts).getHours(),
    minute: (ts) => __sync(ts).getMinutes(),
    second: (ts) => __sync(ts).getSeconds(),
    millisecond: (ts) => __sync(ts).getMilliseconds(),

    timezoneOffset: (ts) => __sync(ts).getTimezoneOffset(),
    iso: (ts) => __sync(ts).toISOString(),
  });
})();
