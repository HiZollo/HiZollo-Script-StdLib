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
    if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
      const tmp = a % b;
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
    const modN = BigInt(n);
    if (modN === 1n) return 0;

    let base = ((BigInt(a) % modN) + modN) % modN;
    let exp = BigInt(e);
    let r = 1n;

    while (exp > 0n) {
      if (exp & 1n) r = r * base % modN;
      base = base * base % modN;
      exp >>= 1n;
    }

    return Number(r);
  }

  function isPrime(n) {
    if (n < 2) return false;

    for (const p of [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]) {
      if (n % p === 0) return n === p;
    }

    const bn = BigInt(n);
    let d = bn - 1n;
    let s = 0;

    while ((d & 1n) === 0n) {
      d >>= 1n;
      s++;
    }

    const bases = [2n, 325n, 9375n, 28178n, 450775n, 9780504n, 1795265022n];

    for (const a of bases) {
      if (a % bn === 0n) continue;
      let x = BigInt(modPow(a % bn, d, bn));
      if (x === 1n || x === bn - 1n) continue;

      let composite = true;

      for (let r = 1; r < s; r++) {
        x = x * x % bn;
        if (x === bn - 1n) {
          composite = false;
          break;
        }
      }

      if (composite) return false;
    }

    return true;
  }

  function _gcdBig(a, b) {
    while (b !== 0n) {
      const tmp = a % b;
      a = b;
      b = tmp;
    }
    return a;
  }

  function pollardRho(n) {
    if (n % 2 === 0) return 2;
    if (n % 3 === 0) return 3;

    const bn = BigInt(n);

    while (true) {
      const c = BigInt(Math.floor(Math.random() * (n - 1)) + 1);
      let y = BigInt(Math.floor(Math.random() * (n - 1)) + 1);
      const f = x => (x * x + c) % bn;

      let g = 1n;
      let r = 1;
      let q = 1n;
      let x, ys;

      while (g === 1n) {
        x = y;
        for (let i = 0; i < r; i++) y = f(y);

        let k = 0;
        while (k < r && g === 1n) {
          ys = y;
          const limit = Math.min(128, r - k);
          q = 1n;

          for (let i = 0; i < limit; i++) {
            y = f(y);
            const diff = x > y ? x - y : y - x;
            q = q * diff % bn;
          }

          g = _gcdBig(q, bn);
          k += limit;
        }

        r *= 2;
      }

      if (g === bn) do {
        ys = f(ys);
        const diff = x > ys ? x - ys : ys - x;
        g = _gcdBig(diff, bn);
      } while (g === 1n);

      if (g !== bn) return Number(g);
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
