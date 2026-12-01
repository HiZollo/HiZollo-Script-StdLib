(function () {
  /***** Constants *****/
  function PI() {
    return Math.PI;
  }

  function E() {
    return Math.E;
  }
  /**/

  /***** Exponential & Logarithm *****/
  function pow(base, exp) {
    return base**exp;
  }

  function exp(p) {
    return pow(E(), p);
  }

  const { log: ln, log10, log2 } = Math;

  function log(num, base = 10) {
    if (base === 10) return log10(num);
    if (base === 2) return log2(num);
    return ln(num)/ln(base);
  }
  /**/
  
  /***** Roots *****/
  const { sqrt, cbrt } = Math;
  function root(num, root = 2) {
    if (root === 2) return sqrt(num);
    if (root === 3) return cbrt(num);
    return pow(num, 1/root);
  }
  /**/


  /***** Degree and Radian *****/
  var __default_angle_unit = "rad";

  function setDefaultAngleUnit(unit) {
    if (unit === "deg" || unit == "rad")
      return __default_angle_unit = unit;

    throw Error("INVALID_UNIT");
  }

  function deg2rad(deg) {
    return deg*PI()/180
  }

  function rad2deg(rad) {
    return rad*180/PI();
  }
  /**/

  /***** Trigonometric Functions *****/
  function _trig_factory(method) {
    return function (num, unit = __default_angle_unit) {
      if (unit === "deg") {
        num = deg2rad(num);
      }

      return Math[method](num);
    }
  }

  function _inv_trig_factory(method) {
    return function (num, unit = __default_angle_unit) {
      const result = Math[method](num);

      if (unit === "deg") return rad2deg(result);
      return result;
    }
  }

  const sin = _trig_factory("sin");
  const cos = _trig_factory("cos");
  const tan = _trig_factory("tan");
  function cot(...args) { return 1/tan(...args); }
  function sec(...args) { return 1/cos(...args); }
  function csc(...args) { return 1/sin(...args); }

  const arcsin = _inv_trig_factory("asin");
  const arccos = _inv_trig_factory("acos");
  const arctan = _inv_trig_factory("atan");
  function arccot(num, unit) { return arctan(1/num, unit); }
  function arcsec(num, unit) { return arccos(1/num, unit); }
  function arccsc(num, unit) { return arcsin(1/num, unit); }
  /**/

  /***** Hyperbolic Functions *****/
  const sinh = Math.sinh;
  const cosh = Math.cosh;
  const tanh = Math.tanh;
  function coth(num) { return 1 / tanh(num); }
  function sech(num) { return 1 / cosh(num); }
  function csch(num) { return 1 / sinh(num); }

  const arcsinh = Math.asinh;
  const arccosh = Math.acosh;
  const arctanh = Math.atanh;
  function arccoth(num) { return arctanh(1/num); }
  function arcsech(num) { return arccosh(1/num); }
  function arccsch(num) { return arcsinh(1/num); }
  /**/

  /***** Utilities *****/
  const { abs, random, ceil, floor, round } = Math;

  function mod(a, b) {
    return a % b;
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
      const tmp = a;
      a = b;
      b = tmp;
    }

    return a;
  }

  function lcm(a, b) {
    return a * b / gcd(a, b);
  }

  function factorial(num) {
    let result = 1;
    for (let i = 2; i <= num; ++i) result *= i;
    return result;
  }

  function modPow(a, e, n) {
    let r = 1;
    while (e > 0) {
      if (e & 1) r = r * a % n;
      a = a * a % n;
      e >>= 1;
    }
    return r;
  }

  function isPrime(n) {
    if (n < 2) return false;

    for (const p of [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]) {
      if (n % p === 0) return n === p;
    }

    let d = n - 1;
    let s = 0;

    while ((d & 1) === 0) {
      d >>= 1;
      s++;
    }

    const bases = [2, 325, 9375, 28178, 450775, 9780504, 1795265022];

    for (const a of bases) {
      if (a % n === 0) continue;
      let x = modPow(a % n, d, n);
      if (x === 1 || x === n - 1) continue;

      let composite = true;

      for (let r = 1; r < s; r++) {
        x = x * x % n;
        if (x === n - 1) {
          composite = false;
          break;
        }
      }

      if (composite) return false;
    }

    return true;
  }

  function pollardRho(n) {
    if (n % 2 === 0) return 2;
    if (n % 3 === 0) return 3;

    while (true) {
      const c = Math.floor(Math.random() * 1000000) + 1;
      let y = Math.floor(Math.random() * 1000000) + 1;
      const f = x => (x * x + c) % n;

      let g = 1;
      let r = 1;
      let q = 1;
      let x, ys;

      while (g === 1) {
        x = y;
        for (let i = 0; i < r; i++) y = f(y);

        let k = 0;
        while (k < r && g === 1) {
          ys = y;
          const limit = Math.min(128, r - k);
          q = 1;

          for (let i = 0; i < limit; i++) {
            y = f(y);
            q = q * Math.abs(x - y) % n;
          }

          g = gcd(q, n);
          k += limit;
        }

        r *= 2;
      }

      if (g === n) do {
        ys = f(ys);
        g = gcd(Math.abs(x - ys), n);
      } while (g === 1);

      if (g !== n) return g;
    }
  }

  function findFactor(n) {
    if (n < 2) return 1
    if (isPrime(n)) return n;
    return pollardRho(n);
  }


  function randomInt(min, max) {
    return ~~(random() * (max - min + 1) + min);
  }
  /**/


  __hzs_export("std.Math", {
    PI, E, 
    pow, exp, ln, log10, log2, log,
    sqrt, cbrt, root,
    setDefaultAngleUnit, deg2rad, rad2deg,
    sin, cos, tan, cot, sec, csc,
    arcsin, arccos, arctan, arccot, arcsec, arccsc,
    sinh, cosh, tanh, coth, sech, csch,
    arcsinh, arccosh, arctanh, arccoth, arcsech, arccsch,
    abs, random, ceil, floor, round,
    mod, gcd, lcm, factorial, modPow, isPrime, findFactor, randomInt
  })
})()
