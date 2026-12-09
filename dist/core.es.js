var wd = Object.defineProperty;
var kd = (N, h, m) => h in N ? wd(N, h, { enumerable: !0, configurable: !0, writable: !0, value: m }) : N[h] = m;
var d = (N, h, m) => kd(N, typeof h != "symbol" ? h + "" : h, m);
var Fr = { exports: {} }, Sd = Fr.exports, gc;
function Td() {
  return gc || (gc = 1, (function(N, h) {
    (function(m, v) {
      v(h);
    })(Sd, (function(m) {
      var v = (() => {
        var U, cc, fc, pc, hc, mc, di;
        var b = Object.defineProperty, w = Object.getOwnPropertyDescriptor, k = Object.getOwnPropertyNames, D = Object.prototype.hasOwnProperty, G = (e, t) => {
          for (var i in t) b(e, i, { get: t[i], enumerable: !0 });
        }, W = (e, t, i, r) => {
          if (t && typeof t == "object" || typeof t == "function") for (let n of k(t)) !D.call(e, n) && n !== i && b(e, n, { get: () => t[n], enumerable: !(r = w(t, n)) || r.enumerable });
          return e;
        }, ce = (e) => W(b({}, "__esModule", { value: !0 }), e), se = {};
        G(se, { BoxedType: () => O, ComputeEngine: () => sc, NumericValue: () => $e, version: () => _d });
        var H = Math.cosh || function(e) {
          return Math.abs(e) < 1e-9 ? 1 - e : (Math.exp(e) + Math.exp(-e)) * 0.5;
        }, ne = Math.sinh || function(e) {
          return Math.abs(e) < 1e-9 ? e : (Math.exp(e) - Math.exp(-e)) * 0.5;
        }, je = function(e) {
          var t = Math.PI / 4;
          if (-t > e || e > t) return Math.cos(e) - 1;
          var i = e * e;
          return i * (i * (i * (i * (i * (i * (i * (i / 20922789888e3 - 1 / 87178291200) + 1 / 479001600) - 1 / 3628800) + 1 / 40320) - 1 / 720) + 1 / 24) - 1 / 2);
        }, ti = function(e, t) {
          var i = Math.abs(e), r = Math.abs(t);
          return i < 3e3 && r < 3e3 ? Math.sqrt(i * i + r * r) : (i < r ? (i = r, r = e / t) : r = t / e, i * Math.sqrt(1 + r * r));
        }, Et = function() {
          throw SyntaxError("Invalid Param");
        };
        function pe(e, t) {
          var i = Math.abs(e), r = Math.abs(t);
          return e === 0 ? Math.log(r) : t === 0 ? Math.log(i) : i < 3e3 && r < 3e3 ? Math.log(e * e + t * t) * 0.5 : (e = e / 2, t = t / 2, 0.5 * Math.log(e * e + t * t) + Math.LN2);
        }
        var oe = function(e, t) {
          var i = { re: 0, im: 0 };
          if (e == null) i.re = i.im = 0;
          else if (t !== void 0) i.re = e, i.im = t;
          else switch (typeof e) {
            case "object":
              if ("im" in e && "re" in e) i.re = e.re, i.im = e.im;
              else if ("abs" in e && "arg" in e) {
                if (!Number.isFinite(e.abs) && Number.isFinite(e.arg)) return Y.INFINITY;
                i.re = e.abs * Math.cos(e.arg), i.im = e.abs * Math.sin(e.arg);
              } else if ("r" in e && "phi" in e) {
                if (!Number.isFinite(e.r) && Number.isFinite(e.phi)) return Y.INFINITY;
                i.re = e.r * Math.cos(e.phi), i.im = e.r * Math.sin(e.phi);
              } else e.length === 2 ? (i.re = e[0], i.im = e[1]) : Et();
              break;
            case "string":
              i.im = i.re = 0;
              var r = e.match(/\d+\.?\d*e[+-]?\d+|\d+\.?\d*|\.\d+|./g), n = 1, a = 0;
              r === null && Et();
              for (var s = 0; s < r.length; s++) {
                var o = r[s];
                o === " " || o === "	" || o === `
` || (o === "+" ? n++ : o === "-" ? a++ : o === "i" || o === "I" ? (n + a === 0 && Et(), r[s + 1] !== " " && !isNaN(Number(r[s + 1])) ? (i.im += parseFloat((a % 2 ? "-" : "") + r[s + 1]), s++) : i.im += parseFloat((a % 2 ? "-" : "") + "1"), n = a = 0) : ((n + a === 0 || isNaN(Number(o))) && Et(), r[s + 1] === "i" || r[s + 1] === "I" ? (i.im += parseFloat((a % 2 ? "-" : "") + o), s++) : i.re += parseFloat((a % 2 ? "-" : "") + o), n = a = 0));
              }
              n + a > 0 && Et();
              break;
            case "number":
              i.im = 0, i.re = e;
              break;
            default:
              Et();
          }
          return isNaN(i.re) || isNaN(i.im), i;
        }, Y = class A {
          constructor(t, i) {
            this.re = 0, this.im = 0;
            var r = oe(t, i);
            this.re = r.re, this.im = r.im;
          }
          sign() {
            var t = this.abs();
            return new A(this.re / t, this.im / t);
          }
          add(t, i) {
            var r = new A(t, i);
            return this.isInfinite() && r.isInfinite() ? A.NAN : this.isInfinite() || r.isInfinite() ? A.INFINITY : new A(this.re + r.re, this.im + r.im);
          }
          sub(t, i) {
            var r = new A(t, i);
            return this.isInfinite() && r.isInfinite() ? A.NAN : this.isInfinite() || r.isInfinite() ? A.INFINITY : new A(this.re - r.re, this.im - r.im);
          }
          mul(t, i) {
            var r = new A(t, i);
            return this.isInfinite() && r.isZero() || this.isZero() && r.isInfinite() ? A.NAN : this.isInfinite() || r.isInfinite() ? A.INFINITY : r.im === 0 && this.im === 0 ? new A(this.re * r.re, 0) : new A(this.re * r.re - this.im * r.im, this.re * r.im + this.im * r.re);
          }
          div(t, i) {
            var r = new A(t, i);
            if (this.isZero() && r.isZero() || this.isInfinite() && r.isInfinite()) return A.NAN;
            if (this.isInfinite() || r.isZero()) return A.INFINITY;
            if (this.isZero() || r.isInfinite()) return A.ZERO;
            t = this.re, i = this.im;
            var n = r.re, a = r.im, s, o;
            return a === 0 ? new A(t / n, i / n) : Math.abs(n) < Math.abs(a) ? (o = n / a, s = n * o + a, new A((t * o + i) / s, (i * o - t) / s)) : (o = a / n, s = a * o + n, new A((t + i * o) / s, (i - t * o) / s));
          }
          pow(t, i) {
            var r = new A(t, i);
            if (t = this.re, i = this.im, r.isZero()) return A.ONE;
            if (r.im === 0) {
              if (i === 0 && t > 0) return new A(Math.pow(t, r.re), 0);
              if (t === 0) switch ((r.re % 4 + 4) % 4) {
                case 0:
                  return new A(Math.pow(i, r.re), 0);
                case 1:
                  return new A(0, Math.pow(i, r.re));
                case 2:
                  return new A(-Math.pow(i, r.re), 0);
                case 3:
                  return new A(0, -Math.pow(i, r.re));
              }
            }
            if (t === 0 && i === 0 && r.re > 0 && r.im >= 0) return A.ZERO;
            var n = Math.atan2(i, t), a = pe(t, i);
            return t = Math.exp(r.re * a - r.im * n), i = r.im * a + r.re * n, new A(t * Math.cos(i), t * Math.sin(i));
          }
          sqrt() {
            var t = this.re, i = this.im, r = this.abs(), n, a;
            if (t >= 0) {
              if (i === 0) return new A(Math.sqrt(t), 0);
              n = 0.5 * Math.sqrt(2 * (r + t));
            } else n = Math.abs(i) / Math.sqrt(2 * (r - t));
            return t <= 0 ? a = 0.5 * Math.sqrt(2 * (r - t)) : a = Math.abs(i) / Math.sqrt(2 * (r + t)), new A(n, i < 0 ? -a : a);
          }
          exp() {
            var t = Math.exp(this.re);
            return this.im, new A(t * Math.cos(this.im), t * Math.sin(this.im));
          }
          expm1() {
            var t = this.re, i = this.im;
            return new A(Math.expm1(t) * Math.cos(i) + je(i), Math.exp(t) * Math.sin(i));
          }
          log() {
            var t = this.re, i = this.im;
            return new A(pe(t, i), Math.atan2(i, t));
          }
          abs() {
            return ti(this.re, this.im);
          }
          arg() {
            return Math.atan2(this.im, this.re);
          }
          sin() {
            var t = this.re, i = this.im;
            return new A(Math.sin(t) * H(i), Math.cos(t) * ne(i));
          }
          cos() {
            var t = this.re, i = this.im;
            return new A(Math.cos(t) * H(i), -Math.sin(t) * ne(i));
          }
          tan() {
            var t = 2 * this.re, i = 2 * this.im, r = Math.cos(t) + H(i);
            return new A(Math.sin(t) / r, ne(i) / r);
          }
          cot() {
            var t = 2 * this.re, i = 2 * this.im, r = Math.cos(t) - H(i);
            return new A(-Math.sin(t) / r, ne(i) / r);
          }
          sec() {
            var t = this.re, i = this.im, r = 0.5 * H(2 * i) + 0.5 * Math.cos(2 * t);
            return new A(Math.cos(t) * H(i) / r, Math.sin(t) * ne(i) / r);
          }
          csc() {
            var t = this.re, i = this.im, r = 0.5 * H(2 * i) - 0.5 * Math.cos(2 * t);
            return new A(Math.sin(t) * H(i) / r, -Math.cos(t) * ne(i) / r);
          }
          asin() {
            var t = this.re, i = this.im, r = new A(i * i - t * t + 1, -2 * t * i).sqrt(), n = new A(r.re - i, r.im + t).log();
            return new A(n.im, -n.re);
          }
          acos() {
            var t = this.re, i = this.im, r = new A(i * i - t * t + 1, -2 * t * i).sqrt(), n = new A(r.re - i, r.im + t).log();
            return new A(Math.PI / 2 - n.im, n.re);
          }
          atan() {
            var t = this.re, i = this.im;
            if (t === 0) {
              if (i === 1) return new A(0, 1 / 0);
              if (i === -1) return new A(0, -1 / 0);
            }
            var r = t * t + (1 - i) * (1 - i), n = new A((1 - i * i - t * t) / r, -2 * t / r).log();
            return new A(-0.5 * n.im, 0.5 * n.re);
          }
          acot() {
            var t = this.re, i = this.im;
            if (i === 0) return new A(Math.atan2(1, t), 0);
            var r = t * t + i * i;
            return r !== 0 ? new A(t / r, -i / r).atan() : new A(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).atan();
          }
          asec() {
            var t = this.re, i = this.im;
            if (t === 0 && i === 0) return new A(0, 1 / 0);
            var r = t * t + i * i;
            return r !== 0 ? new A(t / r, -i / r).acos() : new A(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).acos();
          }
          acsc() {
            var t = this.re, i = this.im;
            if (t === 0 && i === 0) return new A(Math.PI / 2, 1 / 0);
            var r = t * t + i * i;
            return r !== 0 ? new A(t / r, -i / r).asin() : new A(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).asin();
          }
          sinh() {
            var t = this.re, i = this.im;
            return new A(ne(t) * Math.cos(i), H(t) * Math.sin(i));
          }
          cosh() {
            var t = this.re, i = this.im;
            return new A(H(t) * Math.cos(i), ne(t) * Math.sin(i));
          }
          tanh() {
            var t = 2 * this.re, i = 2 * this.im, r = H(t) + Math.cos(i);
            return new A(ne(t) / r, Math.sin(i) / r);
          }
          coth() {
            var t = 2 * this.re, i = 2 * this.im, r = H(t) - Math.cos(i);
            return new A(ne(t) / r, -Math.sin(i) / r);
          }
          csch() {
            var t = this.re, i = this.im, r = Math.cos(2 * i) - H(2 * t);
            return new A(-2 * ne(t) * Math.cos(i) / r, 2 * H(t) * Math.sin(i) / r);
          }
          sech() {
            var t = this.re, i = this.im, r = Math.cos(2 * i) + H(2 * t);
            return new A(2 * H(t) * Math.cos(i) / r, -2 * ne(t) * Math.sin(i) / r);
          }
          asinh() {
            var t = this.im;
            this.im = -this.re, this.re = t;
            var i = this.asin();
            return this.re = -this.im, this.im = t, t = i.re, i.re = -i.im, i.im = t, i;
          }
          acosh() {
            var t = this.acos();
            if (t.im <= 0) {
              var i = t.re;
              t.re = -t.im, t.im = i;
            } else {
              var i = t.im;
              t.im = -t.re, t.re = i;
            }
            return t;
          }
          atanh() {
            var t = this.re, i = this.im, r = t > 1 && i === 0, n = 1 - t, a = 1 + t, s = n * n + i * i, o = s !== 0 ? new A((a * n - i * i) / s, (i * n + a * i) / s) : new A(t !== -1 ? t / 0 : 0, i !== 0 ? i / 0 : 0), l = o.re;
            return o.re = pe(o.re, o.im) / 2, o.im = Math.atan2(o.im, l) / 2, r && (o.im = -o.im), o;
          }
          acoth() {
            var t = this.re, i = this.im;
            if (t === 0 && i === 0) return new A(0, Math.PI / 2);
            var r = t * t + i * i;
            return r !== 0 ? new A(t / r, -i / r).atanh() : new A(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).atanh();
          }
          acsch() {
            var t = this.re, i = this.im;
            if (i === 0) return new A(t !== 0 ? Math.log(t + Math.sqrt(t * t + 1)) : 1 / 0, 0);
            var r = t * t + i * i;
            return r !== 0 ? new A(t / r, -i / r).asinh() : new A(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).asinh();
          }
          asech() {
            var t = this.re, i = this.im;
            if (this.isZero()) return A.INFINITY;
            var r = t * t + i * i;
            return r !== 0 ? new A(t / r, -i / r).acosh() : new A(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).acosh();
          }
          inverse() {
            if (this.isZero()) return A.INFINITY;
            if (this.isInfinite()) return A.ZERO;
            var t = this.re, i = this.im, r = t * t + i * i;
            return new A(t / r, -i / r);
          }
          conjugate() {
            return new A(this.re, -this.im);
          }
          neg() {
            return new A(-this.re, -this.im);
          }
          ceil(t) {
            return t = Math.pow(10, t || 0), new A(Math.ceil(this.re * t) / t, Math.ceil(this.im * t) / t);
          }
          floor(t) {
            return t = Math.pow(10, t || 0), new A(Math.floor(this.re * t) / t, Math.floor(this.im * t) / t);
          }
          round(t) {
            return t = Math.pow(10, t || 0), new A(Math.round(this.re * t) / t, Math.round(this.im * t) / t);
          }
          equals(t, i) {
            var r = new A(t, i);
            return Math.abs(r.re - this.re) <= A.EPSILON && Math.abs(r.im - this.im) <= A.EPSILON;
          }
          clone() {
            return new A(this.re, this.im);
          }
          toString() {
            var t = this.re, i = this.im, r = "";
            return this.isNaN() ? "NaN" : this.isInfinite() ? "Infinity" : (Math.abs(t) < A.EPSILON && (t = 0), Math.abs(i) < A.EPSILON && (i = 0), i === 0 ? r + t : (t !== 0 ? (r += t, r += " ", i < 0 ? (i = -i, r += "-") : r += "+", r += " ") : i < 0 && (i = -i, r += "-"), i !== 1 && (r += i), r + "i"));
          }
          toVector() {
            return [this.re, this.im];
          }
          valueOf() {
            return this.im === 0 ? this.re : null;
          }
          isNaN() {
            return isNaN(this.re) || isNaN(this.im);
          }
          isZero() {
            return this.im === 0 && this.re === 0;
          }
          isFinite() {
            return isFinite(this.re) && isFinite(this.im);
          }
          isInfinite() {
            return !(this.isNaN() || this.isFinite());
          }
        };
        Y.ZERO = new Y(0, 0), Y.ONE = new Y(1, 0), Y.I = new Y(0, 1), Y.PI = new Y(Math.PI, 0), Y.E = new Y(Math.E, 0), Y.INFINITY = new Y(1 / 0, 1 / 0), Y.NAN = new Y(NaN, NaN), Y.EPSILON = 1e-15;
        var Ee = 9e15, ve = 1e9, mt = "0123456789abcdef", At = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", Ci = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", zr = { precision: 20, rounding: 4, modulo: 1, toExpNeg: -7, toExpPos: 21, minE: -Ee, maxE: Ee, crypto: !1 }, Rs, zt, Z = !0, Or = "[DecimalError] ", ii = Or + "Invalid argument: ", Vs = Or + "Precision limit exceeded", Bs = Or + "crypto unavailable", Zs = "[object Decimal]", Ue = Math.floor, Ae = Math.pow, Cc = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, qc = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Dc = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Gs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, gt = 1e7, B = 7, Pc = 9007199254740991, Fc = At.length - 1, ra = Ci.length - 1, S = { toStringTag: Zs };
        S.absoluteValue = S.abs = function() {
          var e = new this.constructor(this);
          return e.s < 0 && (e.s = 1), z(e);
        }, S.ceil = function() {
          return z(new this.constructor(this), this.e + 1, 2);
        }, S.clampedTo = S.clamp = function(e, t) {
          var i, r = this, n = r.constructor;
          if (e = new n(e), t = new n(t), !e.s || !t.s) return new n(NaN);
          if (e.gt(t)) throw Error(ii + t);
          return i = r.cmp(e), i < 0 ? e : r.cmp(t) > 0 ? t : new n(r);
        }, S.comparedTo = S.cmp = function(e) {
          var t, i, r, n, a = this, s = a.d, o = (e = new a.constructor(e)).d, l = a.s, u = e.s;
          if (!s || !o) return !l || !u ? NaN : l !== u ? l : s === o ? 0 : !s ^ l < 0 ? 1 : -1;
          if (!s[0] || !o[0]) return s[0] ? l : o[0] ? -u : 0;
          if (l !== u) return l;
          if (a.e !== e.e) return a.e > e.e ^ l < 0 ? 1 : -1;
          for (r = s.length, n = o.length, t = 0, i = r < n ? r : n; t < i; ++t) if (s[t] !== o[t]) return s[t] > o[t] ^ l < 0 ? 1 : -1;
          return r === n ? 0 : r > n ^ l < 0 ? 1 : -1;
        }, S.cosine = S.cos = function() {
          var e, t, i = this, r = i.constructor;
          return i.d ? i.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(i.e, i.sd()) + B, r.rounding = 1, i = Lc(r, Qs(r, i)), r.precision = e, r.rounding = t, z(zt == 2 || zt == 3 ? i.neg() : i, e, t, !0)) : new r(1) : new r(NaN);
        }, S.cubeRoot = S.cbrt = function() {
          var e, t, i, r, n, a, s, o, l, u, c = this, f = c.constructor;
          if (!c.isFinite() || c.isZero()) return new f(c);
          for (Z = !1, a = c.s * Ae(c.s * c, 0.3333333333333333), !a || Math.abs(a) == 1 / 0 ? (i = Re(c.d), e = c.e, (a = (e - i.length + 1) % 3) && (i += a == 1 || a == -2 ? "0" : "00"), a = Ae(i, 0.3333333333333333), e = Ue((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? i = "5e" + e : (i = a.toExponential(), i = i.slice(0, i.indexOf("e") + 1) + e), r = new f(i), r.s = c.s) : r = new f(a.toString()), s = (e = f.precision) + 3; ; ) if (o = r, l = o.times(o).times(o), u = l.plus(c), r = le(u.plus(c).times(o), u.plus(l), s + 2, 1), Re(o.d).slice(0, s) === (i = Re(r.d)).slice(0, s)) if (i = i.slice(s - 3, s + 1), i == "9999" || !n && i == "4999") {
            if (!n && (z(o, e + 1, 0), o.times(o).times(o).eq(c))) {
              r = o;
              break;
            }
            s += 4, n = 1;
          } else {
            (!+i || !+i.slice(1) && i.charAt(0) == "5") && (z(r, e + 1, 1), t = !r.times(r).times(r).eq(c));
            break;
          }
          return Z = !0, z(r, e, f.rounding, t);
        }, S.decimalPlaces = S.dp = function() {
          var e, t = this.d, i = NaN;
          if (t) {
            if (e = t.length - 1, i = (e - Ue(this.e / B)) * B, e = t[e], e) for (; e % 10 == 0; e /= 10) i--;
            i < 0 && (i = 0);
          }
          return i;
        }, S.dividedBy = S.div = function(e) {
          return le(this, new this.constructor(e));
        }, S.dividedToIntegerBy = S.divToInt = function(e) {
          var t = this, i = t.constructor;
          return z(le(t, new i(e), 0, 1, 1), i.precision, i.rounding);
        }, S.equals = S.eq = function(e) {
          return this.cmp(e) === 0;
        }, S.floor = function() {
          return z(new this.constructor(this), this.e + 1, 3);
        }, S.greaterThan = S.gt = function(e) {
          return this.cmp(e) > 0;
        }, S.greaterThanOrEqualTo = S.gte = function(e) {
          var t = this.cmp(e);
          return t == 1 || t === 0;
        }, S.hyperbolicCosine = S.cosh = function() {
          var e, t, i, r, n, a = this, s = a.constructor, o = new s(1);
          if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
          if (a.isZero()) return o;
          i = s.precision, r = s.rounding, s.precision = i + Math.max(a.e, a.sd()) + 4, s.rounding = 1, n = a.d.length, n < 32 ? (e = Math.ceil(n / 3), t = (1 / Gr(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = qi(s, 1, a.times(t), new s(1), !0);
          for (var l, u = e, c = new s(8); u--; ) l = a.times(a), a = o.minus(l.times(c.minus(l.times(c))));
          return z(a, s.precision = i, s.rounding = r, !0);
        }, S.hyperbolicSine = S.sinh = function() {
          var e, t, i, r, n = this, a = n.constructor;
          if (!n.isFinite() || n.isZero()) return new a(n);
          if (t = a.precision, i = a.rounding, a.precision = t + Math.max(n.e, n.sd()) + 4, a.rounding = 1, r = n.d.length, r < 3) n = qi(a, 2, n, n, !0);
          else {
            e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, n = n.times(1 / Gr(5, e)), n = qi(a, 2, n, n, !0);
            for (var s, o = new a(5), l = new a(16), u = new a(20); e--; ) s = n.times(n), n = n.times(o.plus(s.times(l.times(s).plus(u))));
          }
          return a.precision = t, a.rounding = i, z(n, t, i, !0);
        }, S.hyperbolicTangent = S.tanh = function() {
          var e, t, i = this, r = i.constructor;
          return i.isFinite() ? i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, le(i.sinh(), i.cosh(), r.precision = e, r.rounding = t)) : new r(i.s);
        }, S.inverseCosine = S.acos = function() {
          var e = this, t = e.constructor, i = e.abs().cmp(1), r = t.precision, n = t.rounding;
          return i !== -1 ? i === 0 ? e.isNeg() ? Mt(t, r, n) : new t(0) : new t(NaN) : e.isZero() ? Mt(t, r + 4, n).times(0.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = n, e.times(2));
        }, S.inverseHyperbolicCosine = S.acosh = function() {
          var e, t, i = this, r = i.constructor;
          return i.lte(1) ? new r(i.eq(1) ? 0 : NaN) : i.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(i.e), i.sd()) + 4, r.rounding = 1, Z = !1, i = i.times(i).minus(1).sqrt().plus(i), Z = !0, r.precision = e, r.rounding = t, i.ln()) : new r(i);
        }, S.inverseHyperbolicSine = S.asinh = function() {
          var e, t, i = this, r = i.constructor;
          return !i.isFinite() || i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(i.e), i.sd()) + 6, r.rounding = 1, Z = !1, i = i.times(i).plus(1).sqrt().plus(i), Z = !0, r.precision = e, r.rounding = t, i.ln());
        }, S.inverseHyperbolicTangent = S.atanh = function() {
          var e, t, i, r, n = this, a = n.constructor;
          return n.isFinite() ? n.e >= 0 ? new a(n.abs().eq(1) ? n.s / 0 : n.isZero() ? n : NaN) : (e = a.precision, t = a.rounding, r = n.sd(), Math.max(r, e) < 2 * -n.e - 1 ? z(new a(n), e, t, !0) : (a.precision = i = r - n.e, n = le(n.plus(1), new a(1).minus(n), i + e, 1), a.precision = e + 4, a.rounding = 1, n = n.ln(), a.precision = e, a.rounding = t, n.times(0.5))) : new a(NaN);
        }, S.inverseSine = S.asin = function() {
          var e, t, i, r, n = this, a = n.constructor;
          return n.isZero() ? new a(n) : (t = n.abs().cmp(1), i = a.precision, r = a.rounding, t !== -1 ? t === 0 ? (e = Mt(a, i + 4, r).times(0.5), e.s = n.s, e) : new a(NaN) : (a.precision = i + 6, a.rounding = 1, n = n.div(new a(1).minus(n.times(n)).sqrt().plus(1)).atan(), a.precision = i, a.rounding = r, n.times(2)));
        }, S.inverseTangent = S.atan = function() {
          var e, t, i, r, n, a, s, o, l, u = this, c = u.constructor, f = c.precision, p = c.rounding;
          if (u.isFinite()) {
            if (u.isZero()) return new c(u);
            if (u.abs().eq(1) && f + 4 <= ra) return s = Mt(c, f + 4, p).times(0.25), s.s = u.s, s;
          } else {
            if (!u.s) return new c(NaN);
            if (f + 4 <= ra) return s = Mt(c, f + 4, p).times(0.5), s.s = u.s, s;
          }
          for (c.precision = o = f + 10, c.rounding = 1, i = Math.min(28, o / B + 2 | 0), e = i; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
          for (Z = !1, t = Math.ceil(o / B), r = 1, l = u.times(u), s = new c(u), n = u; e !== -1; ) if (n = n.times(l), a = s.minus(n.div(r += 2)), n = n.times(l), s = a.plus(n.div(r += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
          return i && (s = s.times(2 << i - 1)), Z = !0, z(s, c.precision = f, c.rounding = p, !0);
        }, S.isFinite = function() {
          return !!this.d;
        }, S.isInteger = S.isInt = function() {
          return !!this.d && Ue(this.e / B) > this.d.length - 2;
        }, S.isNaN = function() {
          return !this.s;
        }, S.isNegative = S.isNeg = function() {
          return this.s < 0;
        }, S.isPositive = S.isPos = function() {
          return this.s > 0;
        }, S.isZero = function() {
          return !!this.d && this.d[0] === 0;
        }, S.lessThan = S.lt = function(e) {
          return this.cmp(e) < 0;
        }, S.lessThanOrEqualTo = S.lte = function(e) {
          return this.cmp(e) < 1;
        }, S.logarithm = S.log = function(e) {
          var t, i, r, n, a, s, o, l, u = this, c = u.constructor, f = c.precision, p = c.rounding, g = 5;
          if (e == null) e = new c(10), t = !0;
          else {
            if (e = new c(e), i = e.d, e.s < 0 || !i || !i[0] || e.eq(1)) return new c(NaN);
            t = e.eq(10);
          }
          if (i = u.d, u.s < 0 || !i || !i[0] || u.eq(1)) return new c(i && !i[0] ? -1 / 0 : u.s != 1 ? NaN : i ? 0 : 1 / 0);
          if (t) if (i.length > 1) a = !0;
          else {
            for (n = i[0]; n % 10 === 0; ) n /= 10;
            a = n !== 1;
          }
          if (Z = !1, o = f + g, s = ni(u, o), r = t ? Br(c, o + 10) : ni(e, o), l = le(s, r, o, 1), ar(l.d, n = f, p)) do
            if (o += 10, s = ni(u, o), r = t ? Br(c, o + 10) : ni(e, o), l = le(s, r, o, 1), !a) {
              +Re(l.d).slice(n + 1, n + 15) + 1 == 1e14 && (l = z(l, f + 1, 0));
              break;
            }
          while (ar(l.d, n += 10, p));
          return Z = !0, z(l, f, p);
        }, S.minus = S.sub = function(e) {
          var t, i, r, n, a, s, o, l, u, c, f, p, g = this, x = g.constructor;
          if (e = new x(e), !g.d || !e.d) return !g.s || !e.s ? e = new x(NaN) : g.d ? e.s = -e.s : e = new x(e.d || g.s !== e.s ? g : NaN), e;
          if (g.s != e.s) return e.s = -e.s, g.plus(e);
          if (u = g.d, p = e.d, o = x.precision, l = x.rounding, !u[0] || !p[0]) {
            if (p[0]) e.s = -e.s;
            else if (u[0]) e = new x(g);
            else return new x(l === 3 ? -0 : 0);
            return Z ? z(e, o, l) : e;
          }
          if (i = Ue(e.e / B), c = Ue(g.e / B), u = u.slice(), a = c - i, a) {
            for (f = a < 0, f ? (t = u, a = -a, s = p.length) : (t = p, i = c, s = u.length), r = Math.max(Math.ceil(o / B), s) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--; ) t.push(0);
            t.reverse();
          } else {
            for (r = u.length, s = p.length, f = r < s, f && (s = r), r = 0; r < s; r++) if (u[r] != p[r]) {
              f = u[r] < p[r];
              break;
            }
            a = 0;
          }
          for (f && (t = u, u = p, p = t, e.s = -e.s), s = u.length, r = p.length - s; r > 0; --r) u[s++] = 0;
          for (r = p.length; r > a; ) {
            if (u[--r] < p[r]) {
              for (n = r; n && u[--n] === 0; ) u[n] = gt - 1;
              --u[n], u[r] += gt;
            }
            u[r] -= p[r];
          }
          for (; u[--s] === 0; ) u.pop();
          for (; u[0] === 0; u.shift()) --i;
          return u[0] ? (e.d = u, e.e = Vr(u, i), Z ? z(e, o, l) : e) : new x(l === 3 ? -0 : 0);
        }, S.modulo = S.mod = function(e) {
          var t, i = this, r = i.constructor;
          return e = new r(e), !i.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || i.d && !i.d[0] ? z(new r(i), r.precision, r.rounding) : (Z = !1, r.modulo == 9 ? (t = le(i, e.abs(), 0, 3, 1), t.s *= e.s) : t = le(i, e, 0, r.modulo, 1), t = t.times(e), Z = !0, i.minus(t));
        }, S.naturalExponential = S.exp = function() {
          return na(this);
        }, S.naturalLogarithm = S.ln = function() {
          return ni(this);
        }, S.negated = S.neg = function() {
          var e = new this.constructor(this);
          return e.s = -e.s, z(e);
        }, S.plus = S.add = function(e) {
          var t, i, r, n, a, s, o, l, u, c, f = this, p = f.constructor;
          if (e = new p(e), !f.d || !e.d) return !f.s || !e.s ? e = new p(NaN) : f.d || (e = new p(e.d || f.s === e.s ? f : NaN)), e;
          if (f.s != e.s) return e.s = -e.s, f.minus(e);
          if (u = f.d, c = e.d, o = p.precision, l = p.rounding, !u[0] || !c[0]) return c[0] || (e = new p(f)), Z ? z(e, o, l) : e;
          if (a = Ue(f.e / B), r = Ue(e.e / B), u = u.slice(), n = a - r, n) {
            for (n < 0 ? (i = u, n = -n, s = c.length) : (i = c, r = a, s = u.length), a = Math.ceil(o / B), s = a > s ? a + 1 : s + 1, n > s && (n = s, i.length = 1), i.reverse(); n--; ) i.push(0);
            i.reverse();
          }
          for (s = u.length, n = c.length, s - n < 0 && (n = s, i = c, c = u, u = i), t = 0; n; ) t = (u[--n] = u[n] + c[n] + t) / gt | 0, u[n] %= gt;
          for (t && (u.unshift(t), ++r), s = u.length; u[--s] == 0; ) u.pop();
          return e.d = u, e.e = Vr(u, r), Z ? z(e, o, l) : e;
        }, S.precision = S.sd = function(e) {
          var t, i = this;
          if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(ii + e);
          return i.d ? (t = js(i.d), e && i.e + 1 > t && (t = i.e + 1)) : t = NaN, t;
        }, S.round = function() {
          var e = this, t = e.constructor;
          return z(new t(e), e.e + 1, t.rounding);
        }, S.sine = S.sin = function() {
          var e, t, i = this, r = i.constructor;
          return i.isFinite() ? i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(i.e, i.sd()) + B, r.rounding = 1, i = Oc(r, Qs(r, i)), r.precision = e, r.rounding = t, z(zt > 2 ? i.neg() : i, e, t, !0)) : new r(NaN);
        }, S.squareRoot = S.sqrt = function() {
          var e, t, i, r, n, a, s = this, o = s.d, l = s.e, u = s.s, c = s.constructor;
          if (u !== 1 || !o || !o[0]) return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? s : 1 / 0);
          for (Z = !1, u = Math.sqrt(+s), u == 0 || u == 1 / 0 ? (t = Re(o), (t.length + l) % 2 == 0 && (t += "0"), u = Math.sqrt(t), l = Ue((l + 1) / 2) - (l < 0 || l % 2), u == 1 / 0 ? t = "5e" + l : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + l), r = new c(t)) : r = new c(u.toString()), i = (l = c.precision) + 3; ; ) if (a = r, r = a.plus(le(s, a, i + 2, 1)).times(0.5), Re(a.d).slice(0, i) === (t = Re(r.d)).slice(0, i)) if (t = t.slice(i - 3, i + 1), t == "9999" || !n && t == "4999") {
            if (!n && (z(a, l + 1, 0), a.times(a).eq(s))) {
              r = a;
              break;
            }
            i += 4, n = 1;
          } else {
            (!+t || !+t.slice(1) && t.charAt(0) == "5") && (z(r, l + 1, 1), e = !r.times(r).eq(s));
            break;
          }
          return Z = !0, z(r, l, c.rounding, e);
        }, S.tangent = S.tan = function() {
          var e, t, i = this, r = i.constructor;
          return i.isFinite() ? i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, i = i.sin(), i.s = 1, i = le(i, new r(1).minus(i.times(i)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, z(zt == 2 || zt == 4 ? i.neg() : i, e, t, !0)) : new r(NaN);
        }, S.times = S.mul = function(e) {
          var t, i, r, n, a, s, o, l, u, c = this, f = c.constructor, p = c.d, g = (e = new f(e)).d;
          if (e.s *= c.s, !p || !p[0] || !g || !g[0]) return new f(!e.s || p && !p[0] && !g || g && !g[0] && !p ? NaN : !p || !g ? e.s / 0 : e.s * 0);
          for (i = Ue(c.e / B) + Ue(e.e / B), l = p.length, u = g.length, l < u && (a = p, p = g, g = a, s = l, l = u, u = s), a = [], s = l + u, r = s; r--; ) a.push(0);
          for (r = u; --r >= 0; ) {
            for (t = 0, n = l + r; n > r; ) o = a[n] + g[r] * p[n - r - 1] + t, a[n--] = o % gt | 0, t = o / gt | 0;
            a[n] = (a[n] + t) % gt | 0;
          }
          for (; !a[--s]; ) a.pop();
          return t ? ++i : a.shift(), e.d = a, e.e = Vr(a, i), Z ? z(e, f.precision, f.rounding) : e;
        }, S.toBinary = function(e, t) {
          return aa(this, 2, e, t);
        }, S.toDecimalPlaces = S.toDP = function(e, t) {
          var i = this, r = i.constructor;
          return i = new r(i), e === void 0 ? i : (et(e, 0, ve), t === void 0 ? t = r.rounding : et(t, 0, 8), z(i, e + i.e + 1, t));
        }, S.toExponential = function(e, t) {
          var i, r = this, n = r.constructor;
          return e === void 0 ? i = It(r, !0) : (et(e, 0, ve), t === void 0 ? t = n.rounding : et(t, 0, 8), r = z(new n(r), e + 1, t), i = It(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + i : i;
        }, S.toFixed = function(e, t) {
          var i, r, n = this, a = n.constructor;
          return e === void 0 ? i = It(n) : (et(e, 0, ve), t === void 0 ? t = a.rounding : et(t, 0, 8), r = z(new a(n), e + n.e + 1, t), i = It(r, !1, e + r.e + 1)), n.isNeg() && !n.isZero() ? "-" + i : i;
        }, S.toFraction = function(e) {
          var t, i, r, n, a, s, o, l, u, c, f, p, g = this, x = g.d, _ = g.constructor;
          if (!x) return new _(g);
          if (u = i = new _(1), r = l = new _(0), t = new _(r), a = t.e = js(x) - g.e - 1, s = a % B, t.d[0] = Ae(10, s < 0 ? B + s : s), e == null) e = a > 0 ? t : u;
          else {
            if (o = new _(e), !o.isInt() || o.lt(u)) throw Error(ii + o);
            e = o.gt(t) ? a > 0 ? t : u : o;
          }
          for (Z = !1, o = new _(Re(x)), c = _.precision, _.precision = a = x.length * B * 2; f = le(o, t, 0, 1, 1), n = i.plus(f.times(r)), n.cmp(e) != 1; ) i = r, r = n, n = u, u = l.plus(f.times(n)), l = n, n = t, t = o.minus(f.times(n)), o = n;
          return n = le(e.minus(i), r, 0, 1, 1), l = l.plus(n.times(u)), i = i.plus(n.times(r)), l.s = u.s = g.s, p = le(u, r, a, 1).minus(g).abs().cmp(le(l, i, a, 1).minus(g).abs()) < 1 ? [u, r] : [l, i], _.precision = c, Z = !0, p;
        }, S.toHexadecimal = S.toHex = function(e, t) {
          return aa(this, 16, e, t);
        }, S.toNearest = function(e, t) {
          var i = this, r = i.constructor;
          if (i = new r(i), e == null) {
            if (!i.d) return i;
            e = new r(1), t = r.rounding;
          } else {
            if (e = new r(e), t === void 0 ? t = r.rounding : et(t, 0, 8), !i.d) return e.s ? i : e;
            if (!e.d) return e.s && (e.s = i.s), e;
          }
          return e.d[0] ? (Z = !1, i = le(i, e, 0, t, 1).times(e), Z = !0, z(i)) : (e.s = i.s, i = e), i;
        }, S.toNumber = function() {
          return +this;
        }, S.toOctal = function(e, t) {
          return aa(this, 8, e, t);
        }, S.toPower = S.pow = function(e) {
          var t, i, r, n, a, s, o = this, l = o.constructor, u = +(e = new l(e));
          if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new l(Ae(+o, u));
          if (o = new l(o), o.eq(1)) return o;
          if (r = l.precision, a = l.rounding, e.eq(1)) return z(o, r, a);
          if (t = Ue(e.e / B), t >= e.d.length - 1 && (i = u < 0 ? -u : u) <= Pc) return n = Us(l, o, i, r), e.s < 0 ? new l(1).div(n) : z(n, r, a);
          if (s = o.s, s < 0) {
            if (t < e.d.length - 1) return new l(NaN);
            if ((e.d[t] & 1) == 0 && (s = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1) return o.s = s, o;
          }
          return i = Ae(+o, u), t = i == 0 || !isFinite(i) ? Ue(u * (Math.log("0." + Re(o.d)) / Math.LN10 + o.e + 1)) : new l(i + "").e, t > l.maxE + 1 || t < l.minE - 1 ? new l(t > 0 ? s / 0 : 0) : (Z = !1, l.rounding = o.s = 1, i = Math.min(12, (t + "").length), n = na(e.times(ni(o, r + i)), r), n.d && (n = z(n, r + 5, 1), ar(n.d, r, a) && (t = r + 10, n = z(na(e.times(ni(o, t + i)), t), t + 5, 1), +Re(n.d).slice(r + 1, r + 15) + 1 == 1e14 && (n = z(n, r + 1, 0)))), n.s = s, Z = !0, l.rounding = a, z(n, r, a));
        }, S.toPrecision = function(e, t) {
          var i, r = this, n = r.constructor;
          return e === void 0 ? i = It(r, r.e <= n.toExpNeg || r.e >= n.toExpPos) : (et(e, 1, ve), t === void 0 ? t = n.rounding : et(t, 0, 8), r = z(new n(r), e, t), i = It(r, e <= r.e || r.e <= n.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + i : i;
        }, S.toSignificantDigits = S.toSD = function(e, t) {
          var i = this, r = i.constructor;
          return e === void 0 ? (e = r.precision, t = r.rounding) : (et(e, 1, ve), t === void 0 ? t = r.rounding : et(t, 0, 8)), z(new r(i), e, t);
        }, S.toString = function() {
          var e = this, t = e.constructor, i = It(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
          return e.isNeg() && !e.isZero() ? "-" + i : i;
        }, S.truncated = S.trunc = function() {
          return z(new this.constructor(this), this.e + 1, 1);
        }, S.valueOf = S.toJSON = function() {
          var e = this, t = e.constructor, i = It(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
          return e.isNeg() ? "-" + i : i;
        };
        function Re(e) {
          var t, i, r, n = e.length - 1, a = "", s = e[0];
          if (n > 0) {
            for (a += s, t = 1; t < n; t++) r = e[t] + "", i = B - r.length, i && (a += ri(i)), a += r;
            s = e[t], r = s + "", i = B - r.length, i && (a += ri(i));
          } else if (s === 0) return "0";
          for (; s % 10 === 0; ) s /= 10;
          return a + s;
        }
        function et(e, t, i) {
          if (e !== ~~e || e < t || e > i) throw Error(ii + e);
        }
        function ar(e, t, i, r) {
          var n, a, s, o;
          for (a = e[0]; a >= 10; a /= 10) --t;
          return --t < 0 ? (t += B, n = 0) : (n = Math.ceil((t + 1) / B), t %= B), a = Ae(10, B - t), o = e[n] % a | 0, r == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), s = i < 4 && o == 99999 || i > 3 && o == 49999 || o == 5e4 || o == 0) : s = (i < 4 && o + 1 == a || i > 3 && o + 1 == a / 2) && (e[n + 1] / a / 100 | 0) == Ae(10, t - 2) - 1 || (o == a / 2 || o == 0) && (e[n + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), s = (r || i < 4) && o == 9999 || !r && i > 3 && o == 4999) : s = ((r || i < 4) && o + 1 == a || !r && i > 3 && o + 1 == a / 2) && (e[n + 1] / a / 1e3 | 0) == Ae(10, t - 3) - 1, s;
        }
        function Rr(e, t, i) {
          for (var r, n = [0], a, s = 0, o = e.length; s < o; ) {
            for (a = n.length; a--; ) n[a] *= t;
            for (n[0] += mt.indexOf(e.charAt(s++)), r = 0; r < n.length; r++) n[r] > i - 1 && (n[r + 1] === void 0 && (n[r + 1] = 0), n[r + 1] += n[r] / i | 0, n[r] %= i);
          }
          return n.reverse();
        }
        function Lc(e, t) {
          var i, r, n;
          if (t.isZero()) return t;
          r = t.d.length, r < 32 ? (i = Math.ceil(r / 3), n = (1 / Gr(4, i)).toString()) : (i = 16, n = "2.3283064365386962890625e-10"), e.precision += i, t = qi(e, 1, t.times(n), new e(1));
          for (var a = i; a--; ) {
            var s = t.times(t);
            t = s.times(s).minus(s).times(8).plus(1);
          }
          return e.precision -= i, t;
        }
        var le = /* @__PURE__ */ (function() {
          function e(r, n, a) {
            var s, o = 0, l = r.length;
            for (r = r.slice(); l--; ) s = r[l] * n + o, r[l] = s % a | 0, o = s / a | 0;
            return o && r.unshift(o), r;
          }
          function t(r, n, a, s) {
            var o, l;
            if (a != s) l = a > s ? 1 : -1;
            else for (o = l = 0; o < a; o++) if (r[o] != n[o]) {
              l = r[o] > n[o] ? 1 : -1;
              break;
            }
            return l;
          }
          function i(r, n, a, s) {
            for (var o = 0; a--; ) r[a] -= o, o = r[a] < n[a] ? 1 : 0, r[a] = o * s + r[a] - n[a];
            for (; !r[0] && r.length > 1; ) r.shift();
          }
          return function(r, n, a, s, o, l) {
            var u, c, f, p, g, x, _, E, q, R, F, P, M, Ge, St, Jn, Pr, Ps, Tt, Qn, Yn = r.constructor, Fs = r.s == n.s ? 1 : -1, Je = r.d, fe = n.d;
            if (!Je || !Je[0] || !fe || !fe[0]) return new Yn(!r.s || !n.s || (Je ? fe && Je[0] == fe[0] : !fe) ? NaN : Je && Je[0] == 0 || !fe ? Fs * 0 : Fs / 0);
            for (l ? (g = 1, c = r.e - n.e) : (l = gt, g = B, c = Ue(r.e / g) - Ue(n.e / g)), Tt = fe.length, Pr = Je.length, q = new Yn(Fs), R = q.d = [], f = 0; fe[f] == (Je[f] || 0); f++) ;
            if (fe[f] > (Je[f] || 0) && c--, a == null ? (Ge = a = Yn.precision, s = Yn.rounding) : o ? Ge = a + (r.e - n.e) + 1 : Ge = a, Ge < 0) R.push(1), x = !0;
            else {
              if (Ge = Ge / g + 2 | 0, f = 0, Tt == 1) {
                for (p = 0, fe = fe[0], Ge++; (f < Pr || p) && Ge--; f++) St = p * l + (Je[f] || 0), R[f] = St / fe | 0, p = St % fe | 0;
                x = p || f < Pr;
              } else {
                for (p = l / (fe[0] + 1) | 0, p > 1 && (fe = e(fe, p, l), Je = e(Je, p, l), Tt = fe.length, Pr = Je.length), Jn = Tt, F = Je.slice(0, Tt), P = F.length; P < Tt; ) F[P++] = 0;
                Qn = fe.slice(), Qn.unshift(0), Ps = fe[0], fe[1] >= l / 2 && ++Ps;
                do
                  p = 0, u = t(fe, F, Tt, P), u < 0 ? (M = F[0], Tt != P && (M = M * l + (F[1] || 0)), p = M / Ps | 0, p > 1 ? (p >= l && (p = l - 1), _ = e(fe, p, l), E = _.length, P = F.length, u = t(_, F, E, P), u == 1 && (p--, i(_, Tt < E ? Qn : fe, E, l))) : (p == 0 && (u = p = 1), _ = fe.slice()), E = _.length, E < P && _.unshift(0), i(F, _, P, l), u == -1 && (P = F.length, u = t(fe, F, Tt, P), u < 1 && (p++, i(F, Tt < P ? Qn : fe, P, l))), P = F.length) : u === 0 && (p++, F = [0]), R[f++] = p, u && F[0] ? F[P++] = Je[Jn] || 0 : (F = [Je[Jn]], P = 1);
                while ((Jn++ < Pr || F[0] !== void 0) && Ge--);
                x = F[0] !== void 0;
              }
              R[0] || R.shift();
            }
            if (g == 1) q.e = c, Rs = x;
            else {
              for (f = 1, p = R[0]; p >= 10; p /= 10) f++;
              q.e = f + c * g - 1, z(q, o ? a + q.e + 1 : a, s, x);
            }
            return q;
          };
        })();
        function z(e, t, i, r) {
          var n, a, s, o, l, u, c, f, p, g = e.constructor;
          e: if (t != null) {
            if (f = e.d, !f) return e;
            for (n = 1, o = f[0]; o >= 10; o /= 10) n++;
            if (a = t - n, a < 0) a += B, s = t, c = f[p = 0], l = c / Ae(10, n - s - 1) % 10 | 0;
            else if (p = Math.ceil((a + 1) / B), o = f.length, p >= o) if (r) {
              for (; o++ <= p; ) f.push(0);
              c = l = 0, n = 1, a %= B, s = a - B + 1;
            } else break e;
            else {
              for (c = o = f[p], n = 1; o >= 10; o /= 10) n++;
              a %= B, s = a - B + n, l = s < 0 ? 0 : c / Ae(10, n - s - 1) % 10 | 0;
            }
            if (r = r || t < 0 || f[p + 1] !== void 0 || (s < 0 ? c : c % Ae(10, n - s - 1)), u = i < 4 ? (l || r) && (i == 0 || i == (e.s < 0 ? 3 : 2)) : l > 5 || l == 5 && (i == 4 || r || i == 6 && (a > 0 ? s > 0 ? c / Ae(10, n - s) : 0 : f[p - 1]) % 10 & 1 || i == (e.s < 0 ? 8 : 7)), t < 1 || !f[0]) return f.length = 0, u ? (t -= e.e + 1, f[0] = Ae(10, (B - t % B) % B), e.e = -t || 0) : f[0] = e.e = 0, e;
            if (a == 0 ? (f.length = p, o = 1, p--) : (f.length = p + 1, o = Ae(10, B - a), f[p] = s > 0 ? (c / Ae(10, n - s) % Ae(10, s) | 0) * o : 0), u) for (; ; ) if (p == 0) {
              for (a = 1, s = f[0]; s >= 10; s /= 10) a++;
              for (s = f[0] += o, o = 1; s >= 10; s /= 10) o++;
              a != o && (e.e++, f[0] == gt && (f[0] = 1));
              break;
            } else {
              if (f[p] += o, f[p] != gt) break;
              f[p--] = 0, o = 1;
            }
            for (a = f.length; f[--a] === 0; ) f.pop();
          }
          return Z && (e.e > g.maxE ? (e.d = null, e.e = NaN) : e.e < g.minE && (e.e = 0, e.d = [0])), e;
        }
        function It(e, t, i) {
          if (!e.isFinite()) return Js(e);
          var r, n = e.e, a = Re(e.d), s = a.length;
          return t ? (i && (r = i - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + ri(r) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : n < 0 ? (a = "0." + ri(-n - 1) + a, i && (r = i - s) > 0 && (a += ri(r))) : n >= s ? (a += ri(n + 1 - s), i && (r = i - n - 1) > 0 && (a = a + "." + ri(r))) : ((r = n + 1) < s && (a = a.slice(0, r) + "." + a.slice(r)), i && (r = i - s) > 0 && (n + 1 === s && (a += "."), a += ri(r))), a;
        }
        function Vr(e, t) {
          var i = e[0];
          for (t *= B; i >= 10; i /= 10) t++;
          return t;
        }
        function Br(e, t, i) {
          if (t > Fc) throw Z = !0, i && (e.precision = i), Error(Vs);
          return z(new e(At), t, 1, !0);
        }
        function Mt(e, t, i) {
          if (t > ra) throw Error(Vs);
          return z(new e(Ci), t, i, !0);
        }
        function js(e) {
          var t = e.length - 1, i = t * B + 1;
          if (t = e[t], t) {
            for (; t % 10 == 0; t /= 10) i--;
            for (t = e[0]; t >= 10; t /= 10) i++;
          }
          return i;
        }
        function ri(e) {
          for (var t = ""; e--; ) t += "0";
          return t;
        }
        function Us(e, t, i, r) {
          var n, a = new e(1), s = Math.ceil(r / B + 4);
          for (Z = !1; ; ) {
            if (i % 2 && (a = a.times(t), Ys(a.d, s) && (n = !0)), i = Ue(i / 2), i === 0) {
              i = a.d.length - 1, n && a.d[i] === 0 && ++a.d[i];
              break;
            }
            t = t.times(t), Ys(t.d, s);
          }
          return Z = !0, a;
        }
        function Ws(e) {
          return e.d[e.d.length - 1] & 1;
        }
        function Hs(e, t, i) {
          for (var r, n, a = new e(t[0]), s = 0; ++s < t.length; ) {
            if (n = new e(t[s]), !n.s) {
              a = n;
              break;
            }
            r = a.cmp(n), (r === i || r === 0 && a.s === i) && (a = n);
          }
          return a;
        }
        function na(e, t) {
          var i, r, n, a, s, o, l, u = 0, c = 0, f = 0, p = e.constructor, g = p.rounding, x = p.precision;
          if (!e.d || !e.d[0] || e.e > 17) return new p(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
          for (t == null ? (Z = !1, l = x) : l = t, o = new p(0.03125); e.e > -2; ) e = e.times(o), f += 5;
          for (r = Math.log(Ae(2, f)) / Math.LN10 * 2 + 5 | 0, l += r, i = a = s = new p(1), p.precision = l; ; ) {
            if (a = z(a.times(e), l, 1), i = i.times(++c), o = s.plus(le(a, i, l, 1)), Re(o.d).slice(0, l) === Re(s.d).slice(0, l)) {
              for (n = f; n--; ) s = z(s.times(s), l, 1);
              if (t == null) if (u < 3 && ar(s.d, l - r, g, u)) p.precision = l += 10, i = a = o = new p(1), c = 0, u++;
              else return z(s, p.precision = x, g, Z = !0);
              else return p.precision = x, s;
            }
            s = o;
          }
        }
        function ni(e, t) {
          var i, r, n, a, s, o, l, u, c, f, p, g = 1, x = 10, _ = e, E = _.d, q = _.constructor, R = q.rounding, F = q.precision;
          if (_.s < 0 || !E || !E[0] || !_.e && E[0] == 1 && E.length == 1) return new q(E && !E[0] ? -1 / 0 : _.s != 1 ? NaN : E ? 0 : _);
          if (t == null ? (Z = !1, c = F) : c = t, q.precision = c += x, i = Re(E), r = i.charAt(0), Math.abs(a = _.e) < 15e14) {
            for (; r < 7 && r != 1 || r == 1 && i.charAt(1) > 3; ) _ = _.times(e), i = Re(_.d), r = i.charAt(0), g++;
            a = _.e, r > 1 ? (_ = new q("0." + i), a++) : _ = new q(r + "." + i.slice(1));
          } else return u = Br(q, c + 2, F).times(a + ""), _ = ni(new q(r + "." + i.slice(1)), c - x).plus(u), q.precision = F, t == null ? z(_, F, R, Z = !0) : _;
          for (f = _, l = s = _ = le(_.minus(1), _.plus(1), c, 1), p = z(_.times(_), c, 1), n = 3; ; ) {
            if (s = z(s.times(p), c, 1), u = l.plus(le(s, new q(n), c, 1)), Re(u.d).slice(0, c) === Re(l.d).slice(0, c)) if (l = l.times(2), a !== 0 && (l = l.plus(Br(q, c + 2, F).times(a + ""))), l = le(l, new q(g), c, 1), t == null) if (ar(l.d, c - x, R, o)) q.precision = c += x, u = s = _ = le(f.minus(1), f.plus(1), c, 1), p = z(_.times(_), c, 1), n = o = 1;
            else return z(l, q.precision = F, R, Z = !0);
            else return q.precision = F, l;
            l = u, n += 2;
          }
        }
        function Js(e) {
          return String(e.s * e.s / 0);
        }
        function Zr(e, t) {
          var i, r, n;
          for ((i = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (i < 0 && (i = r), i += +t.slice(r + 1), t = t.substring(0, r)) : i < 0 && (i = t.length), r = 0; t.charCodeAt(r) === 48; r++) ;
          for (n = t.length; t.charCodeAt(n - 1) === 48; --n) ;
          if (t = t.slice(r, n), t) {
            if (n -= r, e.e = i = i - r - 1, e.d = [], r = (i + 1) % B, i < 0 && (r += B), r < n) {
              for (r && e.d.push(+t.slice(0, r)), n -= B; r < n; ) e.d.push(+t.slice(r, r += B));
              t = t.slice(r), r = B - t.length;
            } else r -= n;
            for (; r--; ) t += "0";
            e.d.push(+t), Z && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
          } else e.e = 0, e.d = [0];
          return e;
        }
        function zc(e, t) {
          var i, r, n, a, s, o, l, u, c;
          if (t.indexOf("_") > -1) {
            if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Gs.test(t)) return Zr(e, t);
          } else if (t === "Infinity" || t === "NaN") return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
          if (qc.test(t)) i = 16, t = t.toLowerCase();
          else if (Cc.test(t)) i = 2;
          else if (Dc.test(t)) i = 8;
          else throw Error(ii + t);
          for (a = t.search(/p/i), a > 0 ? (l = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, r = e.constructor, s && (t = t.replace(".", ""), o = t.length, a = o - a, n = Us(r, new r(i), a, a * 2)), u = Rr(t, i, gt), c = u.length - 1, a = c; u[a] === 0; --a) u.pop();
          return a < 0 ? new r(e.s * 0) : (e.e = Vr(u, c), e.d = u, Z = !1, s && (e = le(e, n, o * 4)), l && (e = e.times(Math.abs(l) < 54 ? Ae(2, l) : te.pow(2, l))), Z = !0, e);
        }
        function Oc(e, t) {
          var i, r = t.d.length;
          if (r < 3) return t.isZero() ? t : qi(e, 2, t, t);
          i = 1.4 * Math.sqrt(r), i = i > 16 ? 16 : i | 0, t = t.times(1 / Gr(5, i)), t = qi(e, 2, t, t);
          for (var n, a = new e(5), s = new e(16), o = new e(20); i--; ) n = t.times(t), t = t.times(a.plus(n.times(s.times(n).minus(o))));
          return t;
        }
        function qi(e, t, i, r, n) {
          var a, s, o, l, u = e.precision, c = Math.ceil(u / B);
          for (Z = !1, l = i.times(i), o = new e(r); ; ) {
            if (s = le(o.times(l), new e(t++ * t++), u, 1), o = n ? r.plus(s) : r.minus(s), r = le(s.times(l), new e(t++ * t++), u, 1), s = o.plus(r), s.d[c] !== void 0) {
              for (a = c; s.d[a] === o.d[a] && a--; ) ;
              if (a == -1) break;
            }
            a = o, o = r, r = s, s = a;
          }
          return Z = !0, s.d.length = c + 1, s;
        }
        function Gr(e, t) {
          for (var i = e; --t; ) i *= e;
          return i;
        }
        function Qs(e, t) {
          var i, r = t.s < 0, n = Mt(e, e.precision, 1), a = n.times(0.5);
          if (t = t.abs(), t.lte(a)) return zt = r ? 4 : 1, t;
          if (i = t.divToInt(n), i.isZero()) zt = r ? 3 : 2;
          else {
            if (t = t.minus(i.times(n)), t.lte(a)) return zt = Ws(i) ? r ? 2 : 3 : r ? 4 : 1, t;
            zt = Ws(i) ? r ? 1 : 4 : r ? 3 : 2;
          }
          return t.minus(n).abs();
        }
        function aa(e, t, i, r) {
          var n, a, s, o, l, u, c, f, p, g = e.constructor, x = i !== void 0;
          if (x ? (et(i, 1, ve), r === void 0 ? r = g.rounding : et(r, 0, 8)) : (i = g.precision, r = g.rounding), !e.isFinite()) c = Js(e);
          else {
            for (c = It(e), s = c.indexOf("."), x ? (n = 2, t == 16 ? i = i * 4 - 3 : t == 8 && (i = i * 3 - 2)) : n = t, s >= 0 && (c = c.replace(".", ""), p = new g(1), p.e = c.length - s, p.d = Rr(It(p), 10, n), p.e = p.d.length), f = Rr(c, 10, n), a = l = f.length; f[--l] == 0; ) f.pop();
            if (!f[0]) c = x ? "0p+0" : "0";
            else {
              if (s < 0 ? a-- : (e = new g(e), e.d = f, e.e = a, e = le(e, p, i, r, 0, n), f = e.d, a = e.e, u = Rs), s = f[i], o = n / 2, u = u || f[i + 1] !== void 0, u = r < 4 ? (s !== void 0 || u) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : s > o || s === o && (r === 4 || u || r === 6 && f[i - 1] & 1 || r === (e.s < 0 ? 8 : 7)), f.length = i, u) for (; ++f[--i] > n - 1; ) f[i] = 0, i || (++a, f.unshift(1));
              for (l = f.length; !f[l - 1]; --l) ;
              for (s = 0, c = ""; s < l; s++) c += mt.charAt(f[s]);
              if (x) {
                if (l > 1) if (t == 16 || t == 8) {
                  for (s = t == 16 ? 4 : 3, --l; l % s; l++) c += "0";
                  for (f = Rr(c, n, t), l = f.length; !f[l - 1]; --l) ;
                  for (s = 1, c = "1."; s < l; s++) c += mt.charAt(f[s]);
                } else c = c.charAt(0) + "." + c.slice(1);
                c = c + (a < 0 ? "p" : "p+") + a;
              } else if (a < 0) {
                for (; ++a; ) c = "0" + c;
                c = "0." + c;
              } else if (++a > l) for (a -= l; a--; ) c += "0";
              else a < l && (c = c.slice(0, a) + "." + c.slice(a));
            }
            c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
          }
          return e.s < 0 ? "-" + c : c;
        }
        function Ys(e, t) {
          if (e.length > t) return e.length = t, !0;
        }
        function Rc(e) {
          return new this(e).abs();
        }
        function Vc(e) {
          return new this(e).acos();
        }
        function Bc(e) {
          return new this(e).acosh();
        }
        function Zc(e, t) {
          return new this(e).plus(t);
        }
        function Gc(e) {
          return new this(e).asin();
        }
        function jc(e) {
          return new this(e).asinh();
        }
        function Uc(e) {
          return new this(e).atan();
        }
        function Wc(e) {
          return new this(e).atanh();
        }
        function Hc(e, t) {
          e = new this(e), t = new this(t);
          var i, r = this.precision, n = this.rounding, a = r + 4;
          return !e.s || !t.s ? i = new this(NaN) : !e.d && !t.d ? (i = Mt(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), i.s = e.s) : !t.d || e.isZero() ? (i = t.s < 0 ? Mt(this, r, n) : new this(0), i.s = e.s) : !e.d || t.isZero() ? (i = Mt(this, a, 1).times(0.5), i.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, i = this.atan(le(e, t, a, 1)), t = Mt(this, a, 1), this.precision = r, this.rounding = n, i = e.s < 0 ? i.minus(t) : i.plus(t)) : i = this.atan(le(e, t, a, 1)), i;
        }
        function Jc(e) {
          return new this(e).cbrt();
        }
        function Qc(e) {
          return z(e = new this(e), e.e + 1, 2);
        }
        function Yc(e, t, i) {
          return new this(e).clamp(t, i);
        }
        function Kc(e) {
          if (!e || typeof e != "object") throw Error(Or + "Object expected");
          var t, i, r, n = e.defaults === !0, a = ["precision", 1, ve, "rounding", 0, 8, "toExpNeg", -Ee, 0, "toExpPos", 0, Ee, "maxE", 0, Ee, "minE", -Ee, 0, "modulo", 0, 9];
          for (t = 0; t < a.length; t += 3) if (i = a[t], n && (this[i] = zr[i]), (r = e[i]) !== void 0) if (Ue(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[i] = r;
          else throw Error(ii + i + ": " + r);
          if (i = "crypto", n && (this[i] = zr[i]), (r = e[i]) !== void 0) if (r === !0 || r === !1 || r === 0 || r === 1) if (r) if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[i] = !0;
          else throw Error(Bs);
          else this[i] = !1;
          else throw Error(ii + i + ": " + r);
          return this;
        }
        function Xc(e) {
          return new this(e).cos();
        }
        function ef(e) {
          return new this(e).cosh();
        }
        function Ks(e) {
          var t, i, r;
          function n(a) {
            var s, o, l, u = this;
            if (!(u instanceof n)) return new n(a);
            if (u.constructor = n, Xs(a)) {
              u.s = a.s, Z ? !a.d || a.e > n.maxE ? (u.e = NaN, u.d = null) : a.e < n.minE ? (u.e = 0, u.d = [0]) : (u.e = a.e, u.d = a.d.slice()) : (u.e = a.e, u.d = a.d ? a.d.slice() : a.d);
              return;
            }
            if (l = typeof a, l === "number") {
              if (a === 0) {
                u.s = 1 / a < 0 ? -1 : 1, u.e = 0, u.d = [0];
                return;
              }
              if (a < 0 ? (a = -a, u.s = -1) : u.s = 1, a === ~~a && a < 1e7) {
                for (s = 0, o = a; o >= 10; o /= 10) s++;
                Z ? s > n.maxE ? (u.e = NaN, u.d = null) : s < n.minE ? (u.e = 0, u.d = [0]) : (u.e = s, u.d = [a]) : (u.e = s, u.d = [a]);
                return;
              }
              if (a * 0 !== 0) {
                a || (u.s = NaN), u.e = NaN, u.d = null;
                return;
              }
              return Zr(u, a.toString());
            }
            if (l === "string") return (o = a.charCodeAt(0)) === 45 ? (a = a.slice(1), u.s = -1) : (o === 43 && (a = a.slice(1)), u.s = 1), Gs.test(a) ? Zr(u, a) : zc(u, a);
            if (l === "bigint") return a < 0 ? (a = -a, u.s = -1) : u.s = 1, Zr(u, a.toString());
            throw Error(ii + a);
          }
          if (n.prototype = S, n.ROUND_UP = 0, n.ROUND_DOWN = 1, n.ROUND_CEIL = 2, n.ROUND_FLOOR = 3, n.ROUND_HALF_UP = 4, n.ROUND_HALF_DOWN = 5, n.ROUND_HALF_EVEN = 6, n.ROUND_HALF_CEIL = 7, n.ROUND_HALF_FLOOR = 8, n.EUCLID = 9, n.config = n.set = Kc, n.clone = Ks, n.isDecimal = Xs, n.abs = Rc, n.acos = Vc, n.acosh = Bc, n.add = Zc, n.asin = Gc, n.asinh = jc, n.atan = Uc, n.atanh = Wc, n.atan2 = Hc, n.cbrt = Jc, n.ceil = Qc, n.clamp = Yc, n.cos = Xc, n.cosh = ef, n.div = tf, n.exp = rf, n.floor = nf, n.hypot = af, n.ln = sf, n.log = of, n.log10 = uf, n.log2 = lf, n.max = cf, n.min = ff, n.mod = pf, n.mul = hf, n.pow = mf, n.random = gf, n.round = df, n.sign = yf, n.sin = bf, n.sinh = vf, n.sqrt = xf, n.sub = Nf, n.sum = _f, n.tan = wf, n.tanh = kf, n.trunc = Sf, e === void 0 && (e = {}), e && e.defaults !== !0) for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < r.length; ) e.hasOwnProperty(i = r[t++]) || (e[i] = this[i]);
          return n.config(e), n;
        }
        function tf(e, t) {
          return new this(e).div(t);
        }
        function rf(e) {
          return new this(e).exp();
        }
        function nf(e) {
          return z(e = new this(e), e.e + 1, 3);
        }
        function af() {
          var e, t, i = new this(0);
          for (Z = !1, e = 0; e < arguments.length; ) if (t = new this(arguments[e++]), t.d) i.d && (i = i.plus(t.times(t)));
          else {
            if (t.s) return Z = !0, new this(1 / 0);
            i = t;
          }
          return Z = !0, i.sqrt();
        }
        function Xs(e) {
          return e instanceof te || e && e.toStringTag === Zs || !1;
        }
        function sf(e) {
          return new this(e).ln();
        }
        function of(e, t) {
          return new this(e).log(t);
        }
        function lf(e) {
          return new this(e).log(2);
        }
        function uf(e) {
          return new this(e).log(10);
        }
        function cf() {
          return Hs(this, arguments, -1);
        }
        function ff() {
          return Hs(this, arguments, 1);
        }
        function pf(e, t) {
          return new this(e).mod(t);
        }
        function hf(e, t) {
          return new this(e).mul(t);
        }
        function mf(e, t) {
          return new this(e).pow(t);
        }
        function gf(e) {
          var t, i, r, n, a = 0, s = new this(1), o = [];
          if (e === void 0 ? e = this.precision : et(e, 1, ve), r = Math.ceil(e / B), this.crypto) if (crypto.getRandomValues) for (t = crypto.getRandomValues(new Uint32Array(r)); a < r; ) n = t[a], n >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : o[a++] = n % 1e7;
          else if (crypto.randomBytes) {
            for (t = crypto.randomBytes(r *= 4); a < r; ) n = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), n >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (o.push(n % 1e7), a += 4);
            a = r / 4;
          } else throw Error(Bs);
          else for (; a < r; ) o[a++] = Math.random() * 1e7 | 0;
          for (r = o[--a], e %= B, r && e && (n = Ae(10, B - e), o[a] = (r / n | 0) * n); o[a] === 0; a--) o.pop();
          if (a < 0) i = 0, o = [0];
          else {
            for (i = -1; o[0] === 0; i -= B) o.shift();
            for (r = 1, n = o[0]; n >= 10; n /= 10) r++;
            r < B && (i -= B - r);
          }
          return s.e = i, s.d = o, s;
        }
        function df(e) {
          return z(e = new this(e), e.e + 1, this.rounding);
        }
        function yf(e) {
          return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
        }
        function bf(e) {
          return new this(e).sin();
        }
        function vf(e) {
          return new this(e).sinh();
        }
        function xf(e) {
          return new this(e).sqrt();
        }
        function Nf(e, t) {
          return new this(e).sub(t);
        }
        function _f() {
          var e = 0, t = arguments, i = new this(t[e]);
          for (Z = !1; i.s && ++e < t.length; ) i = i.plus(t[e]);
          return Z = !0, z(i, this.precision, this.rounding);
        }
        function wf(e) {
          return new this(e).tan();
        }
        function kf(e) {
          return new this(e).tanh();
        }
        function Sf(e) {
          return z(e = new this(e), e.e + 1, 1);
        }
        S[Symbol.for("nodejs.util.inspect.custom")] = S.toString, S[Symbol.toStringTag] = "Decimal";
        var te = S.constructor = Ks(zr);
        At = new te(At), Ci = new te(Ci);
        var jr = te, tt = "\x1B[0m", sr = "\x1B[30;1m", Tf = "\x1B[33m", eo = "\x1B[34;1m", Ur = "\x1B[36;1m", Ef = "\x1B[101;97m", sa = "\x1B[1m", oa;
        function to(e) {
          if (!oa) {
            let t = `^[${["Zyyy", "Zinh", "Arab", "Armn", "Beng", "Bopo", "Cyrl", "Deva", "Ethi", "Geor", "Grek", "Gujr", "Guru", "Hang", "Hani", "Hebr", "Hira", "Kana", "Knda", "Khmr", "Laoo", "Latn", "Mlym", "Mymr", "Orya", "Sinh", "Taml", "Telu", "Thaa", "Thai", "Tibt"].map((i) => `\\p{Script=${i}}`).join("")}]*$`;
            oa = new RegExp(t, "u");
          }
          return oa.test(e);
        }
        function nt(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || Wr.test(e) ? !0 : to(e) ? new RegExp("^[\\p{XIDS}_]\\p{XIDC}*$", "u").test(e) : !1;
        }
        var Af = "\\u{FE0F}", If = "\\u{20E3}", Mf = "\\u{200D}", $f = "\\p{RI}\\p{RI}", Cf = "(?:[\\u{E0020}-\\u{E007E}]+\\u{E007F})", io = `(?:\\p{EMod}|${Af}${If}?|${Cf})`, qf = "(?:(?=\\P{XIDC})\\p{Emoji})", ro = `(?:${qf}${io}*|\\p{Emoji}${io}+|${$f})`, no = `(?:${ro})(${Mf}${ro})*`, Df = new RegExp(`(?:${no})+`, "u"), Wr = new RegExp(`^(?:${no})+$`, "u");
        function xi(e) {
          return typeof e != "string" ? "not-a-string" : e === "" ? "empty-string" : e.normalize() !== e ? "expected-nfc" : /[\u200E\u200F\u2066-\u2069\u202A-\u202E]/.test(e) ? "unexpected-bidi-marker" : Wr.test(e) ? "valid" : new RegExp("\\p{XIDC}", "u").test(e) && Df.test(e) ? "unexpected-mixed-emoji" : to(e) ? nt(e) ? "valid" : nt(e[0]) ? "invalid-char" : "invalid-first-char" : "unexpected-script";
        }
        var la = ["number", "finite_number", "complex", "finite_complex", "imaginary", "real", "finite_real", "rational", "finite_rational", "integer", "finite_integer", "non_finite_number"], ao = ["indexed_collection", "list", "tuple"], ua = [...ao, "collection", "set", "record", "dictionary"], ca = ["scalar", ...la, "boolean", "string"], so = ["value", ...ua, ...ca], oo = ["expression", "symbol", "function", ...so], Hr = ["any", "unknown", "nothing", "never", "error", ...oo], Pf = { number: la, non_finite_number: [], finite_number: ["finite_complex", "finite_real", "finite_integer", "finite_rational"], complex: ["finite_complex", "imaginary", "finite_real", "finite_rational", "finite_integer", "non_finite_number"], finite_complex: ["imaginary", "finite_real", "finite_rational", "finite_integer"], imaginary: [], real: ["rational", "integer", "finite_real", "finite_rational", "finite_integer", "non_finite_number"], finite_real: ["finite_rational", "finite_integer"], rational: ["finite_rational", "finite_integer", "integer", "non_finite_number"], finite_rational: ["finite_integer"], integer: ["finite_integer", "non_finite_number"], finite_integer: [], any: Hr, unknown: [], nothing: [], never: [], error: [], value: so, scalar: ca, collection: ua, indexed_collection: ao, list: [], set: [], tuple: [], record: [], dictionary: [], function: [], symbol: [], boolean: [], string: [], expression: oo };
        function or(e, t) {
          return t === "any" || e === "never" ? !0 : e === "unknown" || t === "unknown" ? !1 : e === t ? !0 : Pf[t].includes(e);
        }
        function I(e, t) {
          if (typeof e == "string" && (e = K(e)), typeof t == "string" && (t = K(t)), t === "any") return !0;
          if (t === "never") return !1;
          if (t === "error") return e === "error";
          if (t === "nothing") return e === "nothing";
          if (e === "nothing") return !1;
          if (t === "unknown") return !0;
          if (e === "unknown") return !1;
          if (typeof t == "string") return typeof e == "string" ? or(e, t) : e.kind === "value" ? typeof e.value == "boolean" ? t === "boolean" : typeof e.value == "number" ? Number.isInteger(e.value) ? or("integer", t) : or("number", t) : typeof e.value == "boolean" ? or("boolean", t) : typeof e.value == "string" ? or("string", t) : !1 : e.kind === "union" ? e.types.every((i) => I(i, t)) : e.kind === "intersection" ? e.types.some((i) => I(i, t)) : e.kind === "negation" ? !I(e.type, t) : e.kind === "numeric" ? !!I(e.type, t) : t === "number" ? lo(e) : t === "symbol" ? fa(e) : t === "expression" ? Ff(e) : t === "function" ? ho(e) : t === "scalar" ? uo(e) : t === "value" ? po(e) : t === "indexed_collection" ? fo(e) : t === "collection" ? co(e) : t === "tuple" ? e.kind === "tuple" : t === "list" ? e.kind === "list" : t === "set" ? e.kind === "set" : t === "record" ? e.kind === "record" : t === "dictionary" ? e.kind === "dictionary" : !1;
          if (t.kind === "union") return typeof e != "string" && e.kind === "union" ? e.types.every((i) => t.types.some((r) => I(i, r))) : t.types.some((i) => I(e, i));
          if (t.kind === "expression") {
            if (e === "symbol") return !0;
            if (typeof e == "string") return !1;
            if (e.kind === "expression") return t.operator === "Symbol" ? fa(e) : e.operator === t.operator;
            if (e.kind === "symbol") return !0;
          }
          if (typeof e == "string") return !1;
          if (t.kind === "reference") {
            if (e.kind === "reference") return e.name === t.name;
            if (t.alias === !0 && t.def) return I(e, t.def);
          }
          if (e.kind === "union") return e.types.some((i) => I(i, t));
          if (e.kind === "intersection" && t.kind === "intersection") return t.types.every((i) => e.types.some((r) => I(r, i)));
          if (e.kind === "intersection") return e.types.every((i) => I(i, t));
          if (t.kind === "intersection") return t.types.every((i) => I(e, i));
          if (e.kind === "signature" && t.kind === "signature") {
            if (!I(e.result, t.result)) return !1;
            if (e.optArgs || e.variadicArg) {
              if (t.args) {
                if (!e.args || e.args.length !== t.args.length) return !1;
                for (let i = 0; i < t.args.length; i++) if (!I(t.args[i].type, e.args[i].type)) return !1;
              } else if (e.args) return !1;
              if (t.optArgs) {
                if (!e.optArgs || e.optArgs.length !== t.optArgs.length) return !1;
                for (let i = 0; i < e.optArgs.length; i++) if (!I(t.optArgs[i].type, e.optArgs[i].type)) return !1;
              } else if (e.optArgs) return !1;
              if (t.variadicArg) {
                if (!e.variadicArg || e.variadicMin != t.variadicMin || !I(t.variadicArg.type, e.variadicArg.type)) return !1;
              } else if (e.variadicArg) return !1;
            } else {
              if (t.args && !e.args) return !1;
              let i = 0;
              if (t.args) {
                if (e.args.length < t.args.length) return !1;
                for (; i < t.args.length; ) {
                  if (!I(t.args[i].type, e.args[i].type)) return !1;
                  i += 1;
                }
              }
              if (t.optArgs) {
                if (i >= e.args.length) return !0;
                for (let r = 0; r < t.optArgs.length; r++) {
                  if (!I(t.optArgs[r].type, e.args[i].type)) return !1;
                  if (i += 1, i >= e.args.length) return !0;
                }
              }
              if (t.variadicArg) {
                if (i >= e.args.length && t.variadicMin === 0) return !0;
                if (t.variadicMin > 0 && i + t.variadicMin > e.args.length) return !1;
                for (; i < e.args.length; ) {
                  if (!I(t.variadicArg.type, e.args[i].type)) return !1;
                  i += 1;
                }
              }
            }
            return !0;
          }
          if (e.kind === "record" && t.kind === "record") {
            for (let i of Object.keys(t.elements)) if (!(i in e.elements) || !I(e.elements[i], t.elements[i])) return !1;
            return !0;
          }
          if (e.kind === "dictionary" && t.kind === "dictionary") return I(e.values, t.values);
          if (t.kind === "indexed_collection") return e.kind === "indexed_collection" || e.kind === "list" ? I(e.elements, t.elements) : e.kind === "tuple" ? e.elements.every((i) => I(i.type, t.elements)) : !1;
          if (t.kind === "collection") {
            if (e.kind === "collection" || e.kind === "indexed_collection" || e.kind === "list") return I(e.elements, t.elements);
            if (e.kind === "tuple") return e.elements.every((i) => I(i.type, t.elements));
            if (e.kind === "set") return I(e.elements, t.elements);
            if (e.kind === "dictionary") return I(K(`tuple<string, ${ue(e.values)}>`), t.elements);
            if (e.kind === "record") return I(K(`tuple<$string, ${ue(Qe(...Object.values(e.elements)))}>`), t.elements);
          }
          if (e.kind === "tuple" && t.kind === "tuple") {
            if (e.elements.length !== t.elements.length) return !1;
            for (let i = 0; i < e.elements.length; i++) {
              let r = e.elements[i], n = t.elements[i];
              if (!I(r.type, n.type) || r.name !== n.name) return !1;
            }
            return !0;
          }
          if (t.kind === "list" && e.kind === "list") {
            if (!I(e.elements, t.elements)) return !1;
            if (t.dimensions) {
              if (!e.dimensions || e.dimensions.length !== t.dimensions.length) return !1;
              for (let i = 0; i < e.dimensions.length; i++) if (t.dimensions[i] !== -1 && e.dimensions[i] !== t.dimensions[i]) return !1;
            }
            return !0;
          }
          if (e.kind === "symbol" && t.kind === "symbol") return e.name === t.name;
          if (e.kind === "numeric" && t.kind === "numeric") return !(!I(e.type, t.type) || (e.lower ?? -1 / 0) < (t.lower ?? -1 / 0) || (e.upper ?? 1 / 0) > (t.upper ?? 1 / 0));
          if (t.kind === "set" && e.kind === "set") return !!I(e.elements, t.elements);
          if (e.kind === "negation" && t.kind === "negation") return I(e.type, t.type);
          if (t.kind === "negation") return !I(e, t.type);
          if (t.kind === "value" && e.kind === "value") return t.value === e.value;
          if (e.kind === "value") {
            if (typeof e.value == "boolean") return I("boolean", t);
            if (typeof e.value == "number") return Number.isInteger(e.value) ? I("integer", t) : I("real", t);
            if (typeof e.value == "string") return I("string", t);
          }
          return !1;
        }
        function lo(e) {
          return typeof e == "string" ? la.includes(e) : e.kind === "value" ? typeof e.value == "number" : e.kind === "numeric";
        }
        function uo(e) {
          return lo(e) ? !0 : typeof e == "string" ? ca.includes(e) : e.kind === "value" ? ["string", "boolean", "number"].includes(typeof e.value) : !1;
        }
        function co(e) {
          return fo(e) ? !0 : typeof e == "string" ? ua.includes(e) : ["collection", "set", "record", "dictionary"].includes(e.kind);
        }
        function fo(e) {
          return typeof e == "string" ? !1 : ["indexed_collection", "list", "tuple"].includes(e.kind);
        }
        function po(e) {
          return uo(e) || co(e);
        }
        function ho(e) {
          return e === "function" || typeof e != "string" && e.kind === "signature";
        }
        function Ff(e) {
          return typeof e == "string" && ["expression", "symbol", "function"].includes(e) || po(e) || ho(e) || fa(e) ? !0 : typeof e == "string" ? !1 : e.kind === "expression";
        }
        function fa(e) {
          return e === "symbol" ? !0 : typeof e == "string" ? !1 : e.kind === "symbol" ? !0 : e.kind === "expression" ? e.operator === "Symbol" : !1;
        }
        var mo = 3, go = 1, yo = 2, Lf = 4, zf = 5, Of = 6, Rf = 7, Vf = 8, Bf = 9, Zf = 10, Gf = 11;
        function ue(e, t = 0) {
          if (typeof e == "string") return e;
          let i = "";
          switch (e.kind) {
            case "value":
              typeof e.value == "string" ? i = `"${e.value}"` : typeof e.value == "boolean" ? i = e.value ? "true" : "false" : i = e.value.toString();
              break;
            case "reference":
              i = e.name;
              break;
            case "negation":
              i = `!${ue(e.type, mo)}`;
              break;
            case "union":
              i = e.types.map((s) => ue(s, go)).join(" | ");
              break;
            case "intersection":
              i = e.types.map((s) => ue(s, yo)).join(" & ");
              break;
            case "expression":
              i = `expression<${bo(e.operator)}>`;
              break;
            case "symbol":
              i = `symbol<${bo(e.name)}>`;
              break;
            case "numeric":
              Number.isFinite(e.lower) && Number.isFinite(e.upper) ? i = `${e.type}<${e.lower}..${e.upper}>` : Number.isFinite(e.lower) ? i = `${e.type}<${e.lower}..>` : Number.isFinite(e.upper) ? i = `${e.type}<..${e.upper}>` : i = `${e.type}`;
              break;
            case "list":
              if (e.dimensions && I(e.elements, "number")) {
                if (e.dimensions === void 0) e.elements === "number" && (i = "tensor");
                else if (e.dimensions.length === 1) e.elements === "number" ? e.dimensions[0] < 0 ? i = "vector" : i = `vector<${e.dimensions[0]}>` : e.dimensions[0] < 0 ? i = `vector<${ue(e.elements)}>` : i = `vector<${ue(e.elements)}^${e.dimensions[0]}>`;
                else if (e.dimensions.length === 2) {
                  let s = e.dimensions;
                  e.elements === "number" ? s[0] < 0 && s[1] < 0 ? i = "matrix" : i = `matrix<${s[0]}x${s[1]}>` : s[0] < 0 && s[1] < 0 ? i = `matrix<${ue(e.elements)}>` : i = `matrix<${ue(e.elements)}^(${s[0]}x${s[1]})>`;
                }
              }
              if (!i) {
                let s = e.dimensions ? e.dimensions.length === 1 ? `^${e.dimensions[0].toString()}` : `^(${e.dimensions.join("x")})` : "";
                i = `list<${ue(e.elements)}${s}>`;
              }
              break;
            case "record":
              i = `record<${Object.entries(e.elements).map(([s, o]) => `${s}: ${ue(o)}`).join(", ")}>`;
              break;
            case "dictionary":
              i = `dictionary<${ue(e.values)}>`;
              break;
            case "set":
              i = `set<${ue(e.elements)}>`;
              break;
            case "collection":
              i = `collection<${ue(e.elements)}>`;
              break;
            case "indexed_collection":
              i = `indexed_collection<${ue(e.elements)}>`;
              break;
            case "tuple":
              if (e.elements.length === 0) i = "tuple";
              else if (e.elements.length === 1) {
                let [s] = e.elements;
                i = `tuple<${Di(s)}>`;
              } else i = "tuple<" + e.elements.map((s) => Di(s)).join(", ") + ">";
              break;
            case "signature":
              let r = e.args ? e.args.map((s) => Di(s)).join(", ") : "", n = e.optArgs ? e.optArgs.map((s) => Di(s) + "?").join(", ") : "", a = e.variadicArg ? e.variadicMin === 0 ? `${Di(e.variadicArg)}*` : `${Di(e.variadicArg)}+` : "";
              i = `(${[r, n, a].filter((s) => s).join(", ")}) -> ${ue(e.result)}`;
              break;
            default:
              i = "error";
          }
          return t > 0 && t > jf(e.kind) ? `(${i})` : i;
        }
        function Di(e) {
          return e.name ? `${e.name}: ${ue(e.type)}` : ue(e.type);
        }
        function bo(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) ? e : `\`${e}\``;
        }
        function jf(e) {
          switch (e) {
            case "negation":
              return mo;
            case "union":
              return go;
            case "intersection":
              return yo;
            case "list":
              return Lf;
            case "record":
              return zf;
            case "dictionary":
              return Of;
            case "set":
              return Rf;
            case "collection":
            case "indexed_collection":
              return Vf;
            case "tuple":
              return Bf;
            case "signature":
              return Zf;
            case "value":
              return Gf;
            default:
              return 0;
          }
        }
        function Uf(e, t) {
          if (e === t) return 0;
          if (e.length === 0) return t.length;
          if (t.length === 0) return e.length;
          let i = Array.from({ length: e.length + 1 }, (n, a) => a), r = new Array(e.length + 1);
          for (let n = 1; n <= t.length; n++) {
            r[0] = n;
            for (let a = 1; a <= e.length; a++) {
              let s = e[a - 1] === t[n - 1] ? 0 : 1;
              r[a] = Math.min(i[a] + 1, r[a - 1] + 1, i[a - 1] + s);
            }
            [i, r] = [r, i];
          }
          return i[e.length];
        }
        function pa(e, t) {
          let i = null, r = 1 / 0, n = e.length;
          for (let a of t) {
            if (Math.abs(n - a.length) > 7) continue;
            let s = Uf(e, a);
            if (s === 0) return a;
            s <= 7 && s < r && (r = s, i = a);
          }
          return i;
        }
        var Wf = class {
          constructor(e, t) {
            d(this, "buffer");
            d(this, "pos");
            d(this, "_valueParser");
            d(this, "_typeResolver");
            this.buffer = e, this.pos = 0, this._valueParser = (t == null ? void 0 : t.valueParser) ?? (() => null), this._typeResolver = (t == null ? void 0 : t.typeResolver) ?? { forward: () => {
            }, resolve: () => {
            }, get names() {
              return [];
            } };
          }
          error(...e) {
            throw new Error(`
Invalid type
|   ${this.buffer}
|   ${" ".repeat(this.pos)}^
|   
|   ${e.filter((t) => t !== void 0).join(`
|   `)}
`);
          }
          peek() {
            return this.buffer[this.pos];
          }
          consume() {
            return this.buffer[this.pos++];
          }
          match(e) {
            if (e.length === 1 && this.buffer[this.pos] === e) return this.pos++, !0;
            let t = this.pos;
            return this.buffer.slice(t, t + e.length) === e ? (this.pos += e.length, !0) : !1;
          }
          expectClosingBracket() {
            this.skipWhitespace(), this.match(">") || this.error('Expected ">".');
          }
          skipWhitespace() {
            for (; this.pos < this.buffer.length && /\s/.test(this.buffer[this.pos]); ) this.pos++;
          }
          isEOF() {
            return this.pos >= this.buffer.length;
          }
          parseValue() {
            let e = this.pos;
            this.skipWhitespace();
            let t = this._valueParser(this);
            return t !== null ? { kind: "value", value: t } : (this.pos = e, null);
          }
          parseTypeReference() {
            let e = this.pos;
            this.skipWhitespace();
            let t = this.match("type");
            this.skipWhitespace();
            let i = this.parseIdentifier();
            if (i !== null) {
              let r = this._typeResolver.resolve(i);
              if (r) return r;
              if (t) {
                let n = this._typeResolver.forward(i);
                if (n) return n;
              }
            }
            return this.pos = e, null;
          }
          parsePrimitiveType() {
            this.skipWhitespace(), this.isEOF() && this.error("Unexpected end of input");
            for (let e of Hr) if (this.match(e)) return e;
            return null;
          }
          parseArguments() {
            let e = [], t = [], i, r, n = this.pos;
            for (; ; ) {
              let s = this.parseNamedElement();
              if (s === null) {
                if (this.skipWhitespace(), this.peek() === ")") break;
                this.pos = n, this.skipWhitespace(), this.match(",") && this.error('Expected a valid argument after ","');
                break;
              }
              if (this.match("?") ? (i !== void 0 && this.error("Optional arguments cannot be used with variadic arguments"), t.push(s)) : this.match("*") ? (t.length > 0 && this.error("Variadic arguments cannot be used with optional arguments"), i !== void 0 && this.error("There can be only one variadic argument"), i = 0, r = s) : this.match("+") ? (t.length > 0 && this.error("Variadic arguments cannot be used with optional arguments"), i !== void 0 && this.error("There can be only one variadic argument"), i = 1, r = s) : (t.length > 0 && this.error("Optional arguments must come after required arguments"), i !== void 0 && this.error("Variadic arguments must come last"), e.push(s)), this.skipWhitespace(), n = this.pos, !this.match(",")) break;
            }
            let a = Hf([...e, ...t, ...r ? [r] : []]);
            return a && this.error(`Duplicate argument name "${a}"`), [e, t, r, i];
          }
          parseFunctionSignature() {
            let e = [], t = [], i, r;
            this.skipWhitespace();
            let n = this.pos;
            if (this.match("()") || this.match("(") && ([e, t, i, r] = this.parseArguments(), this.skipWhitespace(), this.match(")") || this.error("Expected a closing parenthesis `)` after arguments.")), this.skipWhitespace(), !this.match("->")) return this.pos = n, null;
            this.skipWhitespace(), this.isEOF() && this.error("Expected a return type after `->`.", "Use `any` for any type or `nothing` for no return value, or `never` for a function that never returns");
            let a = this.parseType();
            return a === null && this.error("Expected a return type after `->`.", "Use `any` for any type or `nothing` for no return value, or `never` for a function that never returns", this.parseUnexpectedToken()), e.length === 0 && (e = void 0), t.length === 0 && (t = void 0), !t && !i ? { kind: "signature", args: e, result: a } : !t && i ? { kind: "signature", args: e, variadicArg: i, variadicMin: r, result: a } : { kind: "signature", args: e, optArgs: t, variadicArg: i, variadicMin: r, result: a };
          }
          parsePositiveIntegerLiteral() {
            let e = 0;
            for (this.skipWhitespace(); /[0-9]/.test(this.peek()); ) e = e * 10 + parseInt(this.consume());
            return e === 0 ? null : e;
          }
          parseOptionalDimension() {
            let e = this.parsePositiveIntegerLiteral();
            return e === null && this.match("?") && (e = -1), e;
          }
          parseDimensions() {
            let e = this.pos, t = this.match("("), i = [], r = this.parseOptionalDimension();
            if (r === null) {
              this.pos = e;
              return;
            }
            do {
              if (i.push(r), this.skipWhitespace(), !this.match("x")) break;
              this.skipWhitespace(), r = this.parseOptionalDimension(), r === null && this.error("Expected a positive integer literal or `?`.", "For example : `matrix<integer^2x3>` or `matrix<integer^?x?>`");
            } while (!0);
            return this.skipWhitespace(), t && !this.match(")") && this.error('Expected ")".', "For example `matrix<integer^(2x3)>`"), i;
          }
          parseList() {
            if (this.skipWhitespace(), this.match("list<")) {
              let i = this.parseDimensions();
              if (i !== void 0) return this.expectClosingBracket(), { kind: "list", elements: "any", dimensions: i };
              let r = this.parseTypeMaybe();
              return r && this.match("^") && (i = this.parseDimensions(), i === void 0 && this.error("Expected dimensions after `^`.", "For example `list<number^2x3>`")), r || this.error("Expected a type after `list<`.", "Use `list<any>` for a list of any type", "For example `list<number>` or `list<string>`"), this.expectClosingBracket(), { kind: "list", elements: r ?? "any", dimensions: i };
            }
            if (this.match("list(") && this.error("Use `list<type>` instead of `list(type)`.", "For example `list<number>`"), this.match("vector<")) {
              let i = this.parseType(), r;
              if (i && this.match("^")) {
                let n = this.parsePositiveIntegerLiteral();
                n === null && this.error("Expected a positive integer literal.", "For example `vector<3>`", "Use `vector` for a vector of unknown size"), r = [n];
              } else i || (i = "number", r = this.parseDimensions());
              return this.expectClosingBracket(), { kind: "list", elements: i, dimensions: r };
            }
            if (this.match("vector(") && this.error("Use `vector<...>` instead of `vector(...)`.", "For example `vector<3>` or `vector<integer^3>`"), this.match("vector")) return { kind: "list", elements: "number" };
            if (this.match("matrix<")) {
              let i = this.parseType(), r;
              return i && this.match("^") ? (r = this.parseDimensions(), r === void 0 && this.error("Expected dimensions", "For example `matrix<number^2x3>`", "Use `matrix` for a matrix of unknown size")) : i || (i = "number", r = this.parseDimensions()), this.expectClosingBracket(), { kind: "list", elements: i, dimensions: r };
            }
            if (this.match("matrix(") && this.error("Use `matrix<...>` instead of `matrix(...)`.", "For example `matrix<3x2>` or `matrix<integer^3x2>`"), this.match("matrix")) return { kind: "list", elements: "number", dimensions: [-1, -1] };
            if (this.match("tensor<")) {
              let i = this.parseType() ?? "number";
              return this.expectClosingBracket(), { kind: "list", elements: i, dimensions: void 0 };
            }
            if (this.match("tensor")) return { kind: "list", elements: "number", dimensions: void 0 };
            if (!this.match("list<")) return null;
            let e = this.parseTypeMaybe();
            e === null && this.error('Expected a type. Use "[any]" for a collection of any type');
            let t = this.match("^") ? this.parseDimensions() : void 0;
            return this.expectClosingBracket(), { kind: "list", elements: e, dimensions: t };
          }
          parseName() {
            let e = this.pos;
            if (this.skipWhitespace(), this.isEOF()) return null;
            let t = this.parseVerbatimString();
            if (t === null) {
              if (!/[a-zA-Z_]/.test(this.peek())) return null;
              for (t = ""; !this.isEOF() && /[a-zA-Z0-9_]/.test(this.peek()); ) t += this.consume();
            }
            if (this.skipWhitespace(), !this.match(":")) {
              if (this.match("?:")) {
                let i = this.parseTypeMaybe();
                this.error("Optional qualifier must come after the type", `Use "${t}: ${i ? ue(i) : "number"}?"`);
              }
              return this.pos = e, null;
            }
            return t;
          }
          parseVerbatimString() {
            if (this.skipWhitespace(), this.isEOF()) return null;
            let e = "";
            if (this.match("`")) {
              for (; !this.match("`"); ) this.isEOF() && this.error("Expected closing backtick"), this.match("\\`") ? e += "`" : this.match("\\\\") ? e += "\\" : e += this.consume();
              return e;
            }
            return null;
          }
          parseIdentifier() {
            let e = this.parseVerbatimString();
            if (e !== null) return e;
            if (/[0-9_]/.test(this.peek())) return null;
            for (e = ""; !this.isEOF() && /[a-zA-Z0-9_]/.test(this.peek()); ) e += this.consume();
            return e.length === 0 ? null : e;
          }
          parseNamedElement() {
            let e = this.pos, t = this.parseName();
            if (t !== null) {
              let r = this.parseType();
              return r === null && this.error(`Expected a valid type after "${t}:"`, this.parseUnexpectedToken()), this.skipWhitespace(), { name: t, type: r };
            }
            let i = this.parseType();
            return i === null ? (this.pos = e, null) : { type: i };
          }
          parseTupleElements() {
            let e = [], t = this.pos, i = this.parseNamedElement();
            if (i === null) return [];
            let r = i.name !== void 0;
            for (; e.push(i), this.skipWhitespace(), !!this.match(","); ) t = this.pos, i = this.parseNamedElement(), i === null && (this.pos = t, this.error("Expected a type or unexpected comma")), r && !i.name && (this.pos = t, this.error("All tuple elements should be named, or none.", "Previous elements were named, but this one isn't.")), !r && i.name && (this.pos = t, this.error("All tuple elements should be named, or none.", "Previous elements were not named, but this one is."));
            return e;
          }
          parseTuple() {
            if (this.skipWhitespace(), !this.match("tuple<")) return this.match("tuple(") && this.error("Use `tuple<type>` instead of `tuple(type)`.", "For example `tuple<number, boolean>` or `tuple<x: integer, y: integer>`"), null;
            let e = this.parseTupleElements();
            return this.expectClosingBracket(), { kind: "tuple", elements: e };
          }
          parseGroup() {
            let e = this.pos;
            if (this.skipWhitespace(), !this.match("(")) return null;
            let t = this.parseType();
            return t === null ? (this.pos = e, null) : (this.skipWhitespace(), this.match(")") && (this.skipWhitespace(), !this.match("->")) ? t : (this.pos = e, null));
          }
          parseSet() {
            if (this.skipWhitespace(), !this.match("set<")) {
              if (this.match("set(")) {
                let t = this.parseTypeMaybe() ?? "number";
                this.error(`Use \`set<${t}>\` instead of \`set(${t})\`.`);
              }
              return this.match("set") ? "set" : null;
            }
            let e = this.parseTypeMaybe();
            return e === null && this.error("Expected a type.", "Use `set<number>` for a set of numbers"), this.expectClosingBracket(), { kind: "set", elements: e };
          }
          parseRecordKeyValue() {
            var t;
            let e = [];
            for (; ; ) {
              let i = this.parseIdentifier();
              i === null && this.error("Expected a name for the key.", "For example `record<key: string>`.", "Use backticks for special characters.", "For example `record<`duración`: number>`"), this.skipWhitespace(), this.match(":") || this.error("Expected a type separated by a `:` after the key.", `For example \`record<${Qr(i)}: string>\``, "Use backticks for special characters.", "For example `record<`duración`: string>`");
              let r = this.parseTypeMaybe();
              if (r === null && this.error("Expected a type for the value. Use `any` for any type.", `For example \`record<${Qr(i)}: any>.\``), e.push([i, r]), this.skipWhitespace(), !this.match(",")) break;
            }
            if (new Set(e.map(([i]) => i)).size !== e.length) {
              let i = (t = e.find(([r], n) => e.slice(n + 1).some(([a]) => a === r))) == null ? void 0 : t[0];
              this.error(`Duplicate record key "${i}"`, "Keys in a record must be unique.");
            }
            return e;
          }
          parseRecord() {
            if (this.skipWhitespace(), this.match("record<")) {
              let e = this.parseRecordKeyValue();
              if (this.skipWhitespace(), !this.match(">")) {
                let t = e[e.length - 1] ?? ["key", "number"];
                this.match("?") && this.error('Unexpected token "?".', `To indicate an optional key, use a specific type, for example \`record<${Qr(t[0])}: ${t[1]} | nothing>\``), this.error("Expected a closing `>`.", `For example \`record<${Qr(t[0])}: ${t[1]}>\``);
              }
              return { kind: "record", elements: Object.fromEntries(e) };
            }
            return this.match("record") ? "record" : null;
          }
          parseDictionary() {
            if (this.match("dictionary<")) {
              this.skipWhitespace();
              let e = this.parseType();
              return e === null && this.error("Expected a type."), this.skipWhitespace(), this.match(",") && this.error("Dictionary types cannot have keys, only values.", "For example `dictionary<string>`"), this.expectClosingBracket(), { kind: "dictionary", values: e };
            }
            return this.match("dictionary") ? "dictionary" : null;
          }
          parseCollection() {
            if (this.skipWhitespace(), this.match("indexed_collection<")) {
              let t = this.parseType();
              return t === null && this.error("Expected a type.", "Use `indexed_collection<number>` for an indexed collection of numbers"), this.expectClosingBracket(), { kind: "indexed_collection", elements: t };
            }
            if (this.match("indexed_collection")) return "indexed_collection";
            if (!this.match("collection<")) return this.match("collection(") && this.error("Use `collection<type>` instead of `collection(type)`.", "For example `collection<number>`"), this.match("collection") ? "collection" : null;
            let e = this.parseType();
            return e === null && this.error("Expected a type.", "Use `collection<number>` for a collection of numbers"), this.expectClosingBracket(), { kind: "collection", elements: e };
          }
          parseExpression() {
            if (!this.match("expression<")) return null;
            let e = this.parseIdentifier();
            return e === null && this.error("Expected the name of the operator for the expression.", "For example `expression<Multiply>`.", "Use backticks for special characters.", "For example `expression<`半径`>`"), this.expectClosingBracket(), { kind: "expression", operator: e };
          }
          parseSymbol() {
            if (!this.match("symbol<")) return null;
            let e = this.parseIdentifier();
            return e === null && this.error("Expected a name for the symbol.", "For example `symbol<True>`.", "Use backticks for special characters.", "For example `symbol<`半径`>`"), this.expectClosingBracket(), { kind: "symbol", name: e };
          }
          parseNumericType() {
            let e = (i) => {
              if (i.skipWhitespace(), i.match("..")) return -1 / 0;
              let r = Jr(i);
              if (typeof r != "number" && i.error("Expected a number"), i.skipWhitespace(), i.match("..")) return r;
              i.error('Expected ".." after lower bound', "For example `integer<-oo..10>` or `integer<0..10>`");
            }, t = (i) => {
              if (i.skipWhitespace(), i.match(">")) return;
              let r = Jr(i);
              return typeof r != "number" && i.error("Expected a number"), i.expectClosingBracket(), r;
            };
            for (let i of ["real", "finite_real", "rational", "finite_rational", "integer", "finite_integer"]) {
              if (!this.match(i + "<")) continue;
              let r = e(this) ?? -1 / 0, n = t(this) ?? 1 / 0;
              return (Number.isNaN(r) || Number.isNaN(n)) && this.error("Invalid numeric type", "Lower and upper bounds must be valid numbers"), r === -1 / 0 && n === 1 / 0 ? i : (r > n && this.error(`Invalid range: ${r}..${n}`, "The lower bound must be less than the upper bound"), { kind: "numeric", type: i, lower: r, upper: n });
            }
            return null;
          }
          parseStringType() {
            return this.match("string") ? "string" : null;
          }
          parsePrimary() {
            let e = this.parseMaybePrimary();
            if (e === null) {
              let t = this.pos;
              this.parseNamedElement() !== null && (this.match("?"), this.match("*"), this.match("+"), this.skipWhitespace(), (this.match("->") || this.match(",")) && this.error("Function arguments must be enclosed in parentheses", "For example `(x: number) -> number`"), this.match(")") && this.error("An opening parenthesis seems to be missing")), this.pos = t, Jr(this) !== null && this.error("Unexpected value"), this.pos = t, this.error('Unexpected token"', this.parseUnexpectedToken());
            }
            return e;
          }
          parseUnexpectedToken() {
            let e = this.pos, t, i = "";
            for (; !this.isEOF() && /[a-zA-Z0-9_]/.test(this.peek()); ) i += this.consume();
            if (!i) return;
            let r = null;
            return i === "map" && (r = "dictionary"), r ?? (r = pa(i, [...this._typeResolver.names, ...Hr, "vector", "matrix"])), r && (t = `Did you mean "${r}"?`), this.pos = e, t;
          }
          parseMaybePrimary() {
            return this.parseGroup() ?? this.parseNegationType() ?? this.parseCollection() ?? this.parseList() ?? this.parseSet() ?? this.parseDictionary() ?? this.parseRecord() ?? this.parseTuple() ?? this.parseExpression() ?? this.parseSymbol() ?? this.parseNumericType() ?? this.parseStringType() ?? this.parsePrimitiveType() ?? this.parseValue() ?? this.parseTypeReference();
          }
          parseNegationType() {
            return this.match("!") ? { kind: "negation", type: this.parsePrimary() } : null;
          }
          parseIntersectionType() {
            let e = this.parseFunctionSignature() ?? this.parseMaybePrimary();
            if (e === null) return null;
            let t = [e];
            for (this.skipWhitespace(); this.match("&"); ) this.skipWhitespace(), t.push(this.parsePrimary());
            return t.length === 1 ? t[0] : { kind: "intersection", types: t };
          }
          parseUnionType() {
            let e = this.parseIntersectionType();
            if (e === null) return null;
            let t = [e];
            for (this.skipWhitespace(); this.match("|"); ) e = this.parseIntersectionType(), e === null && this.error("Expected type"), t.push(e);
            return t.length === 1 ? t[0] : { kind: "union", types: t };
          }
          parseType() {
            if (this.skipWhitespace(), this.isEOF()) return null;
            if (this.peek() === "(") {
              let e = this.parseFunctionSignature();
              if (e) return e;
            }
            return this.parseUnionType();
          }
          parseTypeMaybe() {
            try {
              return this.parseType();
            } catch {
            }
            return null;
          }
          parse() {
            let e = this.parseType();
            return e === null && (this.parseIdentifier() !== null && (this.skipWhitespace(), this.match(":") && this.error("Function signatures must be enclosed in parentheses", "For example `(x: number) -> number`")), this.error("Syntax error. The type was not recognized.")), this.skipWhitespace(), (this.match("->") || this.match("?") || this.match("*") || this.match("+")) && this.error("Function signatures must be enclosed in parentheses", "For example `(x: number) -> number`"), this.isEOF() || this.error("Unexpected character. Could be some mismatched parentheses."), e;
          }
        };
        function Jr(e) {
          let t = e.pos;
          if (e.skipWhitespace(), /["]/.test(e.peek())) {
            let i = e.consume(), r = "";
            for (; e.peek() !== i; ) e.isEOF() && e.error("Expected closing quote"), e.match("\\" + i) ? r += i : r += e.consume();
            return e.consume(), r;
          }
          if (e.match("0x")) {
            let i = 0;
            for (; /[0-9a-fA-F]/.test(e.peek()); ) i = i * 16 + parseInt(e.consume(), 16);
            return i;
          }
          if (e.match("0b")) {
            let i = 0;
            for (; /[01]/.test(e.peek()); ) i = i * 2 + parseInt(e.consume());
            return i;
          }
          if (/[-0-9\.]/.test(e.peek())) {
            let i = 0, r = 1;
            if (e.match("-") && (r = -1), e.match("+") && (r = 1), !/[0-9]/.test(e.peek())) return e.pos = t, null;
            for (; /[0-9]/.test(e.peek()); ) i = i * 10 + parseInt(e.consume());
            if (e.peek() === ".") {
              let n = e.pos;
              if (e.consume(), !/[0-9]/.test(e.peek())) return e.pos = n, r * i;
              let a = 0, s = 1;
              for (; /[0-9]/.test(e.peek()); ) a = a * 10 + parseInt(e.consume()), s *= 10;
              i += a / s;
            }
            if (e.match("e") || e.match("E")) {
              let n = 0, a = 1;
              for (e.match("+") && (a = 1), e.match("-") && (a = -1); /[0-9]/.test(e.peek()); ) n = n * 10 + parseInt(e.consume());
              i *= Math.pow(10, a * n);
            }
            return r * i;
          }
          return e.match("true") ? !0 : e.match("false") ? !1 : e.match("nan") ? NaN : e.match("infinity") || e.match("+infinity") || e.match("oo") || e.match("∞") || e.match("+oo") || e.match("+∞") ? 1 / 0 : e.match("-infinity") || e.match("-oo") || e.match("-∞") ? -1 / 0 : e.match("nan") ? NaN : (e.pos = t, null);
        }
        function K(e, t) {
          return e === void 0 ? void 0 : Kr(e) ? e : typeof e != "string" ? void 0 : new Wf(e, { valueParser: Jr, typeResolver: t }).parse();
        }
        function Hf(e) {
          let t = /* @__PURE__ */ new Set();
          for (let { name: i } of e) if (i) {
            if (t.has(i)) return i;
            t.add(i);
          }
          return "";
        }
        function Qr(e) {
          return /[^a-zA-Z0-9_]/.test(e) ? "`" + e.replace(/`/g, "\\`") + "`" : e;
        }
        function Jf(e, t) {
          return e === t ? e : e === "nothing" || t === "nothing" ? "nothing" : e === "any" ? t : t === "any" ? e : e === "never" ? t : t === "never" ? e : e === "unknown" ? t : t === "unknown" || I(e, t) ? e : I(t, e) ? t : xo(e, t);
        }
        function Qf(e, t) {
          return e === t ? e : e === "any" || t === "any" ? "any" : e === "never" ? t : t === "never" ? e : e === "unknown" ? t : t === "unknown" ? e : e === "nothing" ? t : t === "nothing" ? e : I(e, t) ? t : I(t, e) ? e : xo(e, t);
        }
        function Yr(...e) {
          return e.length === 0 ? "nothing" : e.length === 1 ? e[0] : e.reduce((t, i) => Jf(t, i));
        }
        function Qe(...e) {
          return e.length === 0 ? "nothing" : e.length === 1 ? e[0] : e.reduce((t, i) => Qf(t, i));
        }
        function vo(e) {
          return e = typeof e == "string" ? K(e) : e, typeof e != "string" && e.kind === "signature";
        }
        function ai(e) {
          if (e) {
            if (e === "function") return "any";
            if (typeof e != "string" && e.kind === "signature") return e.result;
          }
        }
        function Ot(e) {
          if (e === "collection" || e === "indexed_collection" || e === "list" || e === "set" || e === "tuple" || e === "dictionary" || e === "record") return "any";
          if (typeof e != "string") {
            if (e.kind === "collection" || e.kind === "indexed_collection" || e.kind === "list" || e.kind === "set") return e.elements;
            if (e.kind === "tuple") return Qe(...e.elements.map((t) => t.type));
            if (e.kind === "dictionary") return K(`tuple<string, ${e.values}>`);
            if (e.kind === "record") return K(`tuple<string, ${ue(Qe(...Object.values(e.elements)))}>`);
          }
        }
        function Yf(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e);
        }
        function Kr(e) {
          return typeof e == "string" ? Hr.includes(e) : typeof e != "object" || !("kind" in e) ? !1 : e.kind === "signature" || e.kind === "union" || e.kind === "intersection" || e.kind === "negation" || e.kind === "tuple" || e.kind === "list" || e.kind === "record" || e.kind === "dictionary" || e.kind === "set" || e.kind === "function" || e.kind === "collection" || e.kind === "indexed_collection" || e.kind === "reference";
        }
        function xo(e, t) {
          return e === t ? e : e === "any" || t === "any" ? "any" : e === "never" ? t : t === "never" ? e : e === "unknown" ? t : t === "unknown" ? e : e === "nothing" ? t : t === "nothing" ? e : me(e, t, "non_finite_number") ? "non_finite_number" : me(e, t, "finite_integer") ? "finite_integer" : me(e, t, "integer") ? "integer" : me(e, t, "finite_rational") ? "finite_rational" : me(e, t, "rational") ? "rational" : me(e, t, "finite_real") ? "finite_real" : me(e, t, "real") ? "real" : me(e, t, "imaginary") ? "imaginary" : me(e, t, "finite_complex") ? "finite_complex" : me(e, t, "complex") ? "complex" : me(e, t, "finite_number") ? "finite_number" : me(e, t, "number") ? "number" : me(e, t, "list") ? "list" : me(e, t, "record") ? "record" : me(e, t, "dictionary") ? "dictionary" : me(e, t, "set") ? "set" : me(e, t, "tuple") ? "tuple" : me(e, t, "indexed_collection") ? "indexed_collection" : me(e, t, "collection") ? "collection" : me(e, t, "scalar") ? "scalar" : me(e, t, "value") ? "value" : me(e, t, "function") ? "function" : me(e, t, "expression") ? "expression" : "any";
        }
        function me(e, t, i) {
          return !!(I(e, i) && I(t, i));
        }
        var O = (U = class {
          constructor(t, i) {
            d(this, "type");
            typeof t == "string" ? this.type = K(t, i) : this.type = t;
          }
          static widen(...t) {
            return new U(Qe(...t.map((i) => i instanceof U ? i.type : i)));
          }
          static narrow(...t) {
            return new U(Yr(...t.map((i) => i instanceof U ? i.type : i)));
          }
          matches(t) {
            return t instanceof U ? I(this.type, t.type) : I(this.type, t);
          }
          is(t) {
            return I(this.type, t) && I(t, this.type);
          }
          get isUnknown() {
            return this.type === "unknown";
          }
          toString() {
            return ue(this.type);
          }
          toJSON() {
            return ue(this.type);
          }
          [Symbol.toPrimitive](t) {
            return t === "string" ? this.toString() : null;
          }
          valueOf() {
            return ue(this.type);
          }
        }, d(U, "unknown", new U("unknown")), d(U, "number", new U("number")), d(U, "non_finite_number", new U("non_finite_number")), d(U, "finite_number", new U("finite_number")), d(U, "finite_integer", new U("finite_integer")), d(U, "finite_real", new U("finite_real")), d(U, "string", new U("string")), d(U, "dictionary", new U("dictionary")), d(U, "setNumber", new U("set<number>")), d(U, "setComplex", new U("set<complex>")), d(U, "setImaginary", new U("set<imaginary>")), d(U, "setReal", new U("set<real>")), d(U, "setRational", new U("set<rational>")), d(U, "setFiniteInteger", new U("set<finite_integer>")), d(U, "setInteger", new U("set<integer>")), U);
        function Kf(e) {
          let t = [], i = (r, n = []) => {
            if (r.length === 0) t.push(n);
            else for (let a = 0; a < r.length; a++) {
              let s = r.slice(), o = s.splice(a, 1);
              i(s.slice(), n.concat(o));
            }
          };
          return i(e), t;
        }
        function Xf(e) {
          for (let t in e) t.startsWith("_") && e.hasOwnProperty(t) && Object.defineProperty(e, t, { enumerable: !1, configurable: !0, writable: !0, value: e[t] });
        }
        var ep = class {
          constructor() {
            d(this, "_listeners", new Array(300));
            d(this, "_pending", !1);
            d(this, "_version", 0);
          }
          listen(e) {
            for (let i of this._listeners) if (i.deref() === e) return () => this._unsubscribe(e);
            let t = new WeakRef(e);
            return this._listeners.push(t), () => this._unsubscribe(e);
          }
          _unsubscribe(e) {
            this._listeners = this._listeners.filter((t) => {
              let i = t.deref();
              return i !== void 0 && i !== e;
            });
          }
          notify() {
            if (this._pending) return;
            this._pending = !0;
            let e = this._version + 1;
            queueMicrotask(() => {
              if (e !== this._version + 1) {
                this._pending = !1;
                return;
              }
              this.notifyNow();
            });
          }
          notifyNow() {
            this._version++, this._listeners = this._listeners.filter((e) => {
              var i;
              let t = e.deref();
              try {
                (i = t == null ? void 0 : t.onConfigurationChange) == null || i.call(t);
              } catch (r) {
                console.error("Listener error:", r);
              }
              return t !== void 0;
            }), this._pending = !1;
          }
        };
        function No(e, t, i = {}) {
          let { contract: r = 0.125, step: n = 1, power: a = 2, atol: s = 1e-16, rtol: o = s > 0 ? 0 : Math.sqrt(Number.EPSILON), maxeval: l = 1e6, breaktol: u = 2 } = i;
          if (!isFinite(t)) return No((E) => e(1 / E), 1 / t, { rtol: o, atol: s, maxeval: l, contract: Math.abs(r) > 1 ? 1 / r : r, step: 1 / n, power: a });
          let c = n, f = Math.pow(1 / r, a), p = e(t + c), g = [p], x = 1 / 0, _ = 1;
          for (; _ < l; ) {
            _ += 1, c *= r, g.push(e(t + c));
            let E = f, q = 1 / 0;
            for (let R = g.length - 2; R >= 0; R--) {
              let F = g[R];
              g[R] = g[R + 1] + (g[R + 1] - g[R]) / (E - 1);
              let P = Math.abs(g[R] - F);
              q = Math.min(q, P), P < x && (p = g[R], x = P), E *= f;
            }
            if (q > u * x || !isFinite(q) || x <= Math.max(o * Math.abs(p), s)) break;
          }
          return [p, x];
        }
        function Pe(e) {
          if (typeof e == "bigint") return e;
          if (typeof e == "number") return Number.isInteger(e) ? e >= Number.MAX_SAFE_INTEGER && e <= Number.MAX_SAFE_INTEGER ? BigInt(e) : Pe(e.toString()) : null;
          if (e instanceof te) return e.isInteger() ? Pe(e.toString()) : null;
          let t = e.toLowerCase(), i = t.match(/([+-]?[0-9]*)(?:\.([0-9]+))?e([+-]?[0-9]+)$/);
          if (i) {
            let r = parseInt(i[3]) - (i[2] ? i[2].length : 0);
            if (r < 0) return null;
            t = (i[1] ?? "") + (i[2] ?? "") + "0".repeat(r);
          }
          if (t.indexOf(".") >= 0 || !/^[+-]?[0-9]+$/.test(t)) return null;
          try {
            return BigInt(t);
          } catch (r) {
            return console.error(r.message), null;
          }
        }
        var tp = 1125899906842597, ha = /* @__PURE__ */ new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997, 1009, 1013, 1019, 1021, 1031, 1033, 1039, 1049, 1051, 1061, 1063, 1069, 1087, 1091, 1093, 1097, 1103, 1109, 1117, 1123, 1129, 1151, 1153, 1163, 1171, 1181, 1187, 1193, 1201, 1213, 1217, 1223, 1229, 1231, 1237, 1249, 1259, 1277, 1279, 1283, 1289, 1291, 1297, 1301, 1303, 1307, 1319, 1321, 1327, 1361, 1367, 1373, 1381, 1399, 1409, 1423, 1427, 1429, 1433, 1439, 1447, 1451, 1453, 1459, 1471, 1481, 1483, 1487, 1489, 1493, 1499, 1511, 1523, 1531, 1543, 1549, 1553, 1559, 1567, 1571, 1579, 1583, 1597, 1601, 1607, 1609, 1613, 1619, 1621, 1627, 1637, 1657, 1663, 1667, 1669, 1693, 1697, 1699, 1709, 1721, 1723, 1733, 1741, 1747, 1753, 1759, 1777, 1783, 1787, 1789, 1801, 1811, 1823, 1831, 1847, 1861, 1867, 1871, 1873, 1877, 1879, 1889, 1901, 1907, 1913, 1931, 1933, 1949, 1951, 1973, 1979, 1987, 1993, 1997, 1999, 2003, 2011, 2017, 2027, 2029, 2039, 2053, 2063, 2069, 2081, 2083, 2087, 2089, 2099, 2111, 2113, 2129, 2131, 2137, 2141, 2143, 2153, 2161, 2179, 2203, 2207, 2213, 2221, 2237, 2239, 2243, 2251, 2267, 2269, 2273, 2281, 2287, 2293, 2297, 2309, 2311, 2333, 2339, 2341, 2347, 2351, 2357, 2371, 2377, 2381, 2383, 2389, 2393, 2399, 2411, 2417, 2423, 2437, 2441, 2447, 2459, 2467, 2473, 2477, 2503, 2521, 2531, 2539, 2543, 2549, 2551, 2557, 2579, 2591, 2593, 2609, 2617, 2621, 2633, 2647, 2657, 2659, 2663, 2671, 2677, 2683, 2687, 2689, 2693, 2699, 2707, 2711, 2713, 2719, 2729, 2731, 2741, 2749, 2753, 2767, 2777, 2789, 2791, 2797, 2801, 2803, 2819, 2833, 2837, 2843, 2851, 2857, 2861, 2879, 2887, 2897, 2903, 2909, 2917, 2927, 2939, 2953, 2957, 2963, 2969, 2971, 2999, 3001, 3011, 3019, 3023, 3037, 3041, 3049, 3061, 3067, 3079, 3083, 3089, 3109, 3119, 3121, 3137, 3163, 3167, 3169, 3181, 3187, 3191, 3203, 3209, 3217, 3221, 3229, 3251, 3253, 3257, 3259, 3271, 3299, 3301, 3307, 3313, 3319, 3323, 3329, 3331, 3343, 3347, 3359, 3361, 3371, 3373, 3389, 3391, 3407, 3413, 3433, 3449, 3457, 3461, 3463, 3467, 3469, 3491, 3499, 3511, 3517, 3527, 3529, 3533, 3539, 3541, 3547, 3557, 3559, 3571, 3581, 3583, 3593, 3607, 3613, 3617, 3623, 3631, 3637, 3643, 3659, 3671, 3673, 3677, 3691, 3697, 3701, 3709, 3719, 3727, 3733, 3739, 3761, 3767, 3769, 3779, 3793, 3797, 3803, 3821, 3823, 3833, 3847, 3851, 3853, 3863, 3877, 3881, 3889, 3907, 3911, 3917, 3919, 3923, 3929, 3931, 3943, 3947, 3967, 3989, 4001, 4003, 4007, 4013, 4019, 4021, 4027, 4049, 4051, 4057, 4073, 4079, 4091, 4093, 4099, 4111, 4127, 4129, 4133, 4139, 4153, 4157, 4159, 4177, 4201, 4211, 4217, 4219, 4229, 4231, 4241, 4243, 4253, 4259, 4261, 4271, 4273, 4283, 4289, 4297, 4327, 4337, 4339, 4349, 4357, 4363, 4373, 4391, 4397, 4409, 4421, 4423, 4441, 4447, 4451, 4457, 4463, 4481, 4483, 4493, 4507, 4513, 4517, 4519, 4523, 4547, 4549, 4561, 4567, 4583, 4591, 4597, 4603, 4621, 4637, 4639, 4643, 4649, 4651, 4657, 4663, 4673, 4679, 4691, 4703, 4721, 4723, 4729, 4733, 4751, 4759, 4783, 4787, 4789, 4793, 4799, 4801, 4813, 4817, 4831, 4861, 4871, 4877, 4889, 4903, 4909, 4919, 4931, 4933, 4937, 4943, 4951, 4957, 4967, 4969, 4973, 4987, 4993, 4999, 5003, 5009, 5011, 5021, 5023, 5039, 5051, 5059, 5077, 5081, 5087, 5099, 5101, 5107, 5113, 5119, 5147, 5153, 5167, 5171, 5179, 5189, 5197, 5209, 5227, 5231, 5233, 5237, 5261, 5273, 5279, 5281, 5297, 5303, 5309, 5323, 5333, 5347, 5351, 5381, 5387, 5393, 5399, 5407, 5413, 5417, 5419, 5431, 5437, 5441, 5443, 5449, 5471, 5477, 5479, 5483, 5501, 5503, 5507, 5519, 5521, 5527, 5531, 5557, 5563, 5569, 5573, 5581, 5591, 5623, 5639, 5641, 5647, 5651, 5653, 5657, 5659, 5669, 5683, 5689, 5693, 5701, 5711, 5717, 5737, 5741, 5743, 5749, 5779, 5783, 5791, 5801, 5807, 5813, 5821, 5827, 5839, 5843, 5849, 5851, 5857, 5861, 5867, 5869, 5879, 5881, 5897, 5903, 5923, 5927, 5939, 5953, 5981, 5987, 6007, 6011, 6029, 6037, 6043, 6047, 6053, 6067, 6073, 6079, 6089, 6091, 6101, 6113, 6121, 6131, 6133, 6143, 6151, 6163, 6173, 6197, 6199, 6203, 6211, 6217, 6221, 6229, 6247, 6257, 6263, 6269, 6271, 6277, 6287, 6299, 6301, 6311, 6317, 6323, 6329, 6337, 6343, 6353, 6359, 6361, 6367, 6373, 6379, 6389, 6397, 6421, 6427, 6449, 6451, 6469, 6473, 6481, 6491, 6521, 6529, 6547, 6551, 6553, 6563, 6569, 6571, 6577, 6581, 6599, 6607, 6619, 6637, 6653, 6659, 6661, 6673, 6679, 6689, 6691, 6701, 6703, 6709, 6719, 6733, 6737, 6761, 6763, 6779, 6781, 6791, 6793, 6803, 6823, 6827, 6829, 6833, 6841, 6857, 6863, 6869, 6871, 6883, 6899, 6907, 6911, 6917, 6947, 6949, 6959, 6961, 6967, 6971, 6977, 6983, 6991, 6997, 7001, 7013, 7019, 7027, 7039, 7043, 7057, 7069, 7079, 7103, 7109, 7121, 7127, 7129, 7151, 7159, 7177, 7187, 7193, 7207, 7211, 7213, 7219, 7229, 7237, 7243, 7247, 7253, 7283, 7297, 7307, 7309, 7321, 7331, 7333, 7349, 7351, 7369, 7393, 7411, 7417, 7433, 7451, 7457, 7459, 7477, 7481, 7487, 7489, 7499, 7507, 7517, 7523, 7529, 7537, 7541, 7547, 7549, 7559, 7561, 7573, 7577, 7583, 7589, 7591, 7603, 7607, 7621, 7639, 7643, 7649, 7669, 7673, 7681, 7687, 7691, 7699, 7703, 7717, 7723, 7727, 7741, 7753, 7757, 7759, 7789, 7793, 7817, 7823, 7829, 7841, 7853, 7867, 7873, 7877, 7879, 7883, 7901, 7907, 7919]), _o = 7919;
        function ip(e) {
          if (e <= 3) return { [e]: 1 };
          let t = {}, i = 0;
          for (; e % 2 === 0; ) i += 1, e /= 2;
          for (i > 0 && (t[2] = i), i = 0; e % 3 === 0; ) i += 1, e /= 3;
          i > 0 && (t[3] = i);
          let r = !1;
          for (; !r; ) {
            if (e === 1) return t;
            let n = Math.sqrt(e);
            r = !0;
            for (let a = 6; a <= n + 6; a += 6) {
              if (e % (a - 1) === 0) {
                t[a - 1] = (t[a - 1] ?? 0) + 1, e /= a - 1, r = !1;
                break;
              }
              if (e % (a + 1) === 0) {
                t[a + 1] = (t[a + 1] ?? 0) + 1, e /= a + 1, r = !1;
                break;
              }
            }
          }
          return t[e] !== void 0 ? t[e] += 1 : t[e] = 1, t;
        }
        function wo(e) {
          if (!Number.isInteger(e) || !Number.isFinite(e) || Number.isNaN(e) || e <= 1) return !1;
          if (e <= _o) return ha.has(e);
          for (let t of ha) if (e % t === 0) return !1;
          return ap(e, 30) ? void 0 : !1;
        }
        function rp(e) {
          if (e <= 1) return !1;
          if (e <= _o) return wo(Number(e));
          for (let t of ha) if (e % BigInt(t) === BigInt(0)) return !1;
          return e < tp && (e = np(e)), sp(e, 30) ? void 0 : !1;
        }
        function np(e) {
          if (e === BigInt(1)) return BigInt(1);
          if (e % BigInt(2) === BigInt(0)) return BigInt(2);
          if (e % BigInt(3) === BigInt(0)) return BigInt(3);
          if (e % BigInt(5) === BigInt(0)) return BigInt(5);
          let t = BigInt(Math.floor(Math.sqrt(Number(e)))), i = BigInt(7);
          for (; i <= t; ) {
            if (e % i === BigInt(0)) return i;
            if (e % (i + BigInt(4)) === BigInt(0)) return i + BigInt(4);
            if (e % (i + BigInt(6)) === BigInt(0)) return i + BigInt(6);
            if (e % (i + BigInt(10)) === BigInt(0)) return i + BigInt(10);
            if (e % (i + BigInt(12)) === BigInt(0)) return i + BigInt(12);
            if (e % (i + BigInt(16)) === BigInt(0)) return i + BigInt(16);
            if (e % (i + BigInt(22)) === BigInt(0)) return i + BigInt(22);
            if (e % (i + BigInt(24)) === BigInt(0)) return i + BigInt(24);
            i += BigInt(30);
          }
          return e;
        }
        function ap(e, t) {
          let i = 0, r = e - 1;
          for (; r % 2 === 0; ) r /= 2, ++i;
          e: do {
            let n = Math.pow(2 + Math.floor(Math.random() * (e - 3)), r) % e;
            if (!(n === 1 || n === e - 1)) {
              for (let a = i - 1; a--; ) {
                if (n = n * n % e, n === 1) return !1;
                if (n === e - 1) continue e;
              }
              return !1;
            }
          } while (--t);
          return !0;
        }
        function sp(e, t) {
          let i = 0, r = e - BigInt(1);
          for (; r % BigInt(2) === BigInt(0); ) r = r / BigInt(2), ++i;
          e: do {
            let n = BigInt(2 + Math.floor(Math.random() * (Number(e) - 3))) ** r % e;
            if (!(n === BigInt(1) || n === e - BigInt(1))) {
              for (let a = i - 1; a--; ) {
                if (n = n * n % e, n === BigInt(1)) return !1;
                if (n === e - BigInt(1)) continue e;
              }
              return !1;
            }
          } while (--t);
          return !0;
        }
        BigInt(4), BigInt(2), BigInt(4), BigInt(2), BigInt(4), BigInt(6), BigInt(2), BigInt(6);
        var ko = 21, op = 53, Ni = Math.floor(Math.log10(Math.pow(2, op))), So = 1e-10, ie = 1e6, lp = 1024, Xr = 1e6;
        function ma(e, t) {
          if (e >= Number.MAX_SAFE_INTEGER) return [1, e];
          if (e === 0) return [0, 0];
          if (e === 1) return [1, 1];
          if (t === 2) {
            let a = [[0, 0], [1, 1], [1, 2], [1, 3], [2, 1], [1, 5], [1, 6], [1, 7], [1, 8], [3, 1], [1, 10], [1, 11], [2, 3], [1, 13], [1, 14], [1, 15], [4, 1], [1, 17], [3, 2], [1, 19], [1, 20]][e];
            if (a) return a;
          }
          let i = ip(e), r = 1, n = 1;
          for (let a of Object.keys(i)) {
            let s = parseInt(a);
            r = r * Math.pow(s, Math.floor(i[a] / t)), n = n * Math.pow(s, i[a] % t);
          }
          return [r, n];
        }
        function dt(e, t) {
          if (e === 0) return t;
          if (t === 0 || e === t) return e;
          if (!Number.isInteger(e) || !Number.isInteger(t)) return NaN;
          for (; t !== 0; ) [e, t] = [t, e % t];
          return e < 0 ? -e : e;
        }
        function ga(e, t) {
          return e * t / dt(e, t);
        }
        function To(e) {
          if (!Number.isInteger(e) || e < 0) return NaN;
          if (e >= 170) return 1 / 0;
          let t = 1;
          for (let i = 2; i <= e; i++) t = t * i;
          return t;
        }
        function up(e) {
          if (!Number.isInteger(e) || e < 0) return NaN;
          if (e < 0) return NaN;
          if (e <= 1) return 1;
          let t = e;
          for (; e > 2; ) e -= 2, t *= e;
          return t;
        }
        function Eo(e, t = So) {
          return typeof e == "number" && Math.abs(e) <= t ? 0 : e;
        }
        function cp(e, t, i = 0.1) {
          return (e(t - 4 * i) / 280 - 4 * e(t - 3 * i) / 105 + e(t - 2 * i) / 5 - 4 * e(t - i) / 5 + 4 * e(t + i) / 5 - e(t + 2 * i) / 5 + 4 * e(t + 3 * i) / 105 - e(t + 4 * i) / 280) / i;
        }
        function Pi(e, t, i = 1) {
          if (i === 0) {
            let a = Pi(e, t, -1), s = Pi(e, t, 1);
            return a === void 0 || s === void 0 ? NaN : Math.abs(a - s) > 1e-5 ? NaN : (a + s) / 2;
          }
          let [r, n] = No(e, t, { step: i > 0 ? 1 : -1 });
          return r;
        }
        function* Ao() {
          yield [0, 1];
          for (let e = 1; ; e++) for (let t = 0; t <= e; t++) {
            let i = e - t;
            i !== 0 && dt(t, i) === 1 && (yield [t, i], yield [-t, i]);
          }
        }
        function* fp() {
          yield [0, 1];
          for (let e = 1; ; e++) for (let t = 0; t <= e; t++) {
            let i = e - t;
            i !== 0 && dt(t, i) === 1 && (yield [t, i]);
          }
        }
        function* pp() {
          yield [0, 0];
          for (let e = 1; ; e++) for (let t = 0; t <= e; t++) {
            let i = e - t;
            if (i === 0 || dt(t, i) !== 1) continue;
            let r = t / i;
            for (let n = 0; n <= e; n++) {
              let a = e - n;
              if (a === 0 || dt(n, a) !== 1) continue;
              let s = n / a;
              yield [r, s], yield [-r, s], yield [r, -s], yield [-r, -s];
            }
          }
        }
        function* hp() {
          yield 0;
          for (let e = 1; ; e++) yield e, yield -e;
        }
        var en = ["Error", "'missing'"];
        function Fi(e) {
          return !!(typeof e == "number" || tn(e) || typeof e == "string" && si(e));
        }
        function tn(e) {
          return e !== null && typeof e == "object" && "num" in e;
        }
        function Io(e) {
          return e !== null && typeof e == "object" && "sym" in e;
        }
        function mp(e) {
          return e !== null && typeof e == "object" && "str" in e;
        }
        function gp(e) {
          return e !== null && typeof e == "object" && "dict" in e && typeof e.dict == "object" && !Array.isArray(e.dict) && e.dict !== null;
        }
        function lr(e) {
          return e !== null && typeof e == "object" && "fn" in e && Array.isArray(e.fn) && e.fn.length > 0 && typeof e.fn[0] == "string";
        }
        function ae(e) {
          return e == null ? null : typeof e == "object" && "str" in e ? e.str : typeof e != "string" ? null : e.length >= 2 && e.at(0) === "'" && e.at(-1) === "'" ? e.substring(1, e.length - 1) : si(e) || Rt(e) ? null : e;
        }
        function Mo(e) {
          if (e == null || ae(e) !== null) return null;
          let t = T(e);
          return t ? [t, ...C(e).map((i) => Mo(i)).filter((i) => i !== null)] : e;
        }
        function T(e) {
          return Array.isArray(e) ? e[0] : e == null ? "" : lr(e) ? e.fn[0] : "";
        }
        function C(e) {
          return Array.isArray(e) ? e.slice(1) : e !== void 0 && lr(e) ? e.fn.slice(1) : [];
        }
        function y(e, t) {
          return Array.isArray(e) ? e[t] ?? null : e === null || !lr(e) ? null : e.fn[t] ?? null;
        }
        function ge(e) {
          return e == null ? 0 : Array.isArray(e) ? Math.max(0, e.length - 1) : lr(e) ? Math.max(0, e.fn.length - 1) : 0;
        }
        function $o(e) {
          return e == null ? null : T(e) === "Hold" ? y(e, 1) : e;
        }
        function V(e) {
          return typeof e == "string" && Rt(e) ? e.length >= 2 && e.at(0) === "`" && e.at(-1) === "`" ? e.slice(1, -1) : e : e == null ? null : Io(e) ? e.sym : null;
        }
        function Co(e) {
          let t = T(e);
          if (t === "KeyValuePair" || t === "Tuple" || t === "Pair") {
            let [i, r] = C(e), n = ae(i);
            return n ? [n, r ?? "Nothing"] : null;
          }
          return null;
        }
        function qo(e) {
          if (e === null) return null;
          if (gp(e)) return e;
          let t = Co(e);
          if (t) return { [t[0]]: t[1] };
          if (T(e) === "Dictionary") {
            let i = {}, r = C(e);
            for (let n = 1; n < ge(e); n++) {
              let a = Co(r[n]);
              a && (i[a[0]] = a[1]);
            }
            return i;
          }
          return null;
        }
        function Do(e) {
          return { dict: e };
        }
        function dp(e) {
          if (e = e.toLowerCase().replace(/[nd]$/, "").replace(/[\u0009-\u000d\u0020\u00a0]/g, ""), e === "nan") return NaN;
          if (/^(infinity|\+infinity|oo|\+oo)$/i.test(e)) return 1 / 0;
          if (/^(-infinity|-oo)$/.test(e)) return -1 / 0;
          if (/\([0-9]+\)/.test(e)) {
            let [t, i, r, n] = e.match(/(.+)\(([0-9]+)\)(.*)$/) ?? [];
            e = i + r.repeat(Math.ceil(16 / r.length)) + (n ?? "");
          }
          return parseFloat(e);
        }
        function J(e) {
          return typeof e == "number" ? e : typeof e == "string" && si(e) ? dp(e) : e !== void 0 && tn(e) ? J(e.num) : null;
        }
        function ur(e) {
          if (e == null) return null;
          if (V(e) === "Half") return [1, 2];
          let t = T(e);
          if (!t) return null;
          let i = null, r = null;
          if (t === "Negate") {
            let n = ur(C(e)[0]);
            if (n) return [-n[0], n[1]];
          }
          if (t === "Rational" || t === "Divide") {
            let [n, a] = C(e);
            i = J(n) ?? NaN, r = J(a) ?? NaN;
          }
          if (t === "Power") {
            let [n, a] = C(e), s = J(a);
            s === 1 ? (i = J(n), r = 1) : s === -1 && (i = 1, r = J(n));
          }
          if (t === "Multiply") {
            let [n, a] = C(e);
            if (T(a) === "Power") {
              let [s, o] = C(a);
              J(o) === -1 && (i = J(n), r = J(s));
            }
          }
          return i === null || r === null ? null : Number.isInteger(i) && Number.isInteger(r) ? [i, r] : null;
        }
        function da(e, t) {
          let i = null;
          if (Array.isArray(e) && (i = e), lr(e) && (i = e.fn), i === null) return [];
          let r = 1, n = [];
          for (; r < i.length; ) n.push(t(i[r])), r += 1;
          return n;
        }
        function rn(e, t, i) {
          let r = T(t), n = T(i);
          return r === e && n === e ? [e, ...C(t), ...C(i)] : r === e ? [e, ...C(t), i] : n === e ? [e, t, ...C(i)] : [e, t, i];
        }
        function cr(e) {
          if (e == null) return null;
          let t = T(e);
          if (t === "Delimiter") {
            if (e = y(e, 1), e === null) return [];
            if (t = T(e), t !== "Sequence") return [e];
          }
          return t !== "Sequence" ? null : C(e);
        }
        function xe(e) {
          return e == null || e === "Nothing" ? !0 : T(e) === "Sequence" && ge(e) === 0;
        }
        function re(e) {
          return xe(e) ? en : e;
        }
        function ya(e) {
          return e[0] === "Square" ? ya(e.slice(1)) + 2 : e.reduce((t, i) => t + nn(i), 0);
        }
        function nn(e) {
          if (e === null) return 0;
          if (typeof e == "number" || typeof e == "string" || Fi(e) || Io(e) || mp(e)) return 1;
          if (Array.isArray(e)) return ya(e);
          if ("fn" in e) return ya(e.fn);
          let t = qo(e);
          if (t) {
            let i = Object.keys(t);
            return 1 + i.length + i.reduce((r, n) => r + nn(t[n]), 0);
          }
          return 0;
        }
        function si(e) {
          return /^(nan|oo|\+oo|-oo|infinity|\+infinity|-infinity)$/i.test(e) || /^[+-]?(0|[1-9][0-9]*)(\.[0-9]+)?(\([0-9]+\))?([eE][+-]?[0-9]+)?$/.test(e);
        }
        function Rt(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || e.length >= 2 && e[0] === "`" && e[e.length - 1] === "`";
        }
        function Po(e) {
          return e.length >= 2 && e[0] === "'" && e[e.length - 1] === "'" ? !0 : !si(e) && !Rt(e);
        }
        function yp(e) {
          let t = [];
          for (let i = 0; i < e.length; i++) {
            let r = e.charCodeAt(i);
            if (r >= 55296 && r <= 56319) {
              let n = e.charCodeAt(i + 1);
              if (n >= 56320 && n <= 57343) {
                let a = r - 55296, s = n - 56320;
                r = 65536 + a * 1024 + s, i++;
              }
            }
            t.push(r);
          }
          return t;
        }
        var an = 8205, Fo = [127462, 127487];
        function Lo(e) {
          return e === an || e === 65038 || e === 65039 || e >= 127995 && e <= 128e3 || e >= 129456 && e <= 129460 || e >= 917536 && e <= 917632;
        }
        function bp(e) {
          return e >= Fo[0] && e <= Fo[1];
        }
        function vp(e) {
          if (/^[\u0020-\u00FF]*$/.test(e)) return e;
          let t = [], i = yp(e), r = 0;
          for (; r < i.length; ) {
            let n = i[r++], a = i[r];
            if (a === an) {
              let s = r - 1;
              for (r += 2; i[r] === an; ) r += 2;
              t.push(String.fromCodePoint(...i.slice(s, 2 * r - s + 1)));
            } else if (Lo(a)) {
              let s = r - 1;
              for (; Lo(i[r]); ) r += i[r] === an ? 2 : 1;
              t.push(String.fromCodePoint(...i.slice(s, 2 * r - s - 1)));
            } else bp(n) ? (r += 1, t.push(String.fromCodePoint(...i.slice(r - 2, 2)))) : t.push(String.fromCodePoint(n));
          }
          return t;
        }
        var xp = class {
          constructor(e) {
            d(this, "s");
            d(this, "pos");
            d(this, "obeyspaces", !1);
            e = e.replace(/[\u200E\u200F\u2066-\u2069\u202A-\u202E]/g, ""), e = e.replace(/\u2212/g, "-"), this.s = vp(e), this.pos = 0;
          }
          end() {
            return this.pos >= this.s.length;
          }
          get() {
            return this.pos < this.s.length ? this.s[this.pos++] : "";
          }
          peek() {
            return this.s[this.pos];
          }
          match(e) {
            let t;
            return typeof this.s == "string" ? t = e.exec(this.s.slice(this.pos)) : t = e.exec(this.s.slice(this.pos).join("")), t != null && t[0] ? (this.pos += t[0].length, t[0]) : null;
          }
          next() {
            if (this.end()) return null;
            if (!this.obeyspaces && this.match(/^[ \f\n\r\t\v\xA0\u2028\u2029]+/) || this.obeyspaces && this.match(/^[ \f\n\r\t\v\xA0\u2028\u2029]/)) return "<space>";
            let e = this.get();
            if (e === "\\") {
              if (!this.end()) {
                let t = this.match(/^[a-zA-Z]+/);
                if (t) this.match(/^[ \f\n\r\t\v\xA0\u2028\u2029]*/);
                else if (t = this.get(), t === " ") return "<space>";
                return "\\" + t;
              }
            } else {
              if (e === "{") return "<{>";
              if (e === "}") return "<}>";
              if (e === "^") {
                if (this.peek() === "^") {
                  this.get();
                  let t = this.match(/^(\^(\^(\^(\^[0-9a-f])?[0-9a-f])?[0-9a-f])?[0-9a-f])?[0-9a-f][0-9a-f]/);
                  if (t) return String.fromCodePoint(parseInt(t.slice(t.lastIndexOf("^") + 1), 16));
                }
                return e;
              } else if (e === "#") {
                if (!this.end()) {
                  let t = !1;
                  if (/[0-9?]/.test(this.peek()) && (t = !0, this.pos + 1 < this.s.length)) {
                    let i = this.s[this.pos + 1];
                    t = /[^0-9A-Za-z]/.test(i);
                  }
                  return t ? "#" + this.get() : "#";
                }
              } else if (e === "$") return this.peek() === "$" ? (this.get(), "<$$>") : "<$>";
            }
            return e;
          }
        };
        function Np(e, t) {
          let i = e.next();
          if (!i) return [];
          let r = [];
          if (i !== "\\relax") {
            if (i === "\\noexpand") i = e.next(), i && r.push(i);
            else if (i === "\\obeyspaces") e.obeyspaces = !0;
            else if (i === "\\space" || i === "~") r.push("<space>");
            else if (i === "\\bgroup") r.push("<{>");
            else if (i === "\\egroup") r.push("<}>");
            else if (i === "\\string") i = e.next(), i && (i[0] === "\\" ? Array.from(i).forEach((n) => r.push(n === "\\" ? "\\backslash" : n)) : i === "<{>" ? r.push("\\{") : i === "<space>" ? r.push("~") : i === "<}>" && r.push("\\}"));
            else if (i === "\\csname") {
              for (; e.peek() === "<space>"; ) e.next();
              let n = "", a = !1, s = [];
              do {
                if (s.length === 0) if (/^#[0-9?]$/.test(e.peek())) {
                  let o = e.get().slice(1);
                  s = Fe((t == null ? void 0 : t[o]) ?? (t == null ? void 0 : t["?"]) ?? "\\placeholder{}", t), i = s[0];
                } else i = e.next(), s = i ? [i] : [];
                a = s.length === 0, !a && i === "\\endcsname" && (a = !0, s.shift()), a || (a = i === "<$>" || i === "<$$>" || i === "<{>" || i === "<}>" || !!i && i.length > 1 && i[0] === "\\"), a || (n += s.shift());
              } while (!a);
              n && r.push("\\" + n), r = r.concat(s);
            } else if (i !== "\\endcsname") if (i.length > 1 && i[0] === "#") {
              let n = i.slice(1);
              r = r.concat(Fe((t == null ? void 0 : t[n]) ?? (t == null ? void 0 : t["?"]) ?? "\\placeholder{}", t));
            } else r.push(i);
          }
          return r;
        }
        function Fe(e, t = []) {
          let i = e.toString().split(/\r?\n/), r = "", n = "";
          for (let o of i) {
            r += n, n = " ";
            let l = o.match(/((?:\\%)|[^%])*/);
            l !== null && (r += l[0]);
          }
          let a = new xp(r), s = [];
          do
            s.push(...Np(a, t));
          while (!a.end());
          return s;
        }
        function zo(e) {
          return Fe(e).length;
        }
        function $(e) {
          let t = "", i = "";
          for (let r of e) r != null && (typeof r == "string" && (/[a-zA-Z]/.test(r[0]) && (i += t), /\\[a-zA-Z]+\*?$/.test(r) ? t = " " : t = ""), i += r.toString());
          return i;
        }
        function sn(e, t, i) {
          return t.includes(e) && (t = `{${t}}`), /^[0-9]$/.test(i) ? `${t}${e}${i}` : `${t}${e}{${i}}`;
        }
        function Vt(e) {
          let t = [];
          if (Array.isArray(e)) for (let i of e) Array.isArray(i) ? t = [...t, ...i] : t.push(i);
          else t = [e];
          return $(t.map((i) => ({ "<space>": " ", "<$$>": "$$", "<$>": "$", "<{>": "{", "<}>": "}" })[i] ?? i));
        }
        var X = 245, on = 260, _i = 270, Ie = 275, yt = 390, oi = 600, Oo = 650, Ro = 700, Vo = 810;
        function _p(e) {
          return !("kind" in e) || e.kind === "expression";
        }
        function wp(e) {
          return "kind" in e && e.kind === "symbol";
        }
        function ln(e) {
          return "kind" in e && e.kind === "matchfix";
        }
        function Bo(e) {
          return "kind" in e && e.kind === "infix";
        }
        function ba(e) {
          return "kind" in e && e.kind === "prefix";
        }
        function Zo(e) {
          return "kind" in e && e.kind === "postfix";
        }
        function kp(e) {
          return "kind" in e && e.kind === "environment";
        }
        var Sp = [{ name: "To", latexTrigger: ["\\to"], kind: "infix", precedence: 270 }, { latexTrigger: ["\\rightarrow"], kind: "infix", precedence: 270, parse: "To" }];
        function Tp(e, t) {
          return "normal";
        }
        function Ep(e, t) {
          return "normal";
        }
        function Ap(e, t) {
          return t > 2 ? "solidus" : "radical";
        }
        function Ip(e, t) {
          if (t > 3) return "inline-solidus";
          if (T(e) === "Divide") {
            let [i, r] = C(e), [n, a] = [nn(i), nn(r)];
            if (a <= 2 && n > 5) return "factor";
            if (n <= 2 && a > 5) return "reciprocal";
          }
          return "quotient";
        }
        function Mp(e, t) {
          return "boolean";
        }
        function $p(e, t) {
          return "solidus";
        }
        function Cp(e, t) {
          return "compact";
        }
        function fr(e, t, i) {
          e.indexOf("#1") < 0 && e.indexOf("#2") < 0 && (e = `#1 ${e} #2`);
          let r = e.split(/(#\d+)/).filter((n) => n.trim() !== "").map((n) => n.trim());
          return $(r.map((n) => {
            switch (n) {
              case "#1":
                return t;
              case "#2":
                return i;
              default:
                return n;
            }
          }));
        }
        function qp(e) {
          if (T(e) !== "Multiply") return [[], []];
          let t = [], i = [];
          for (let r of C(e)) if (T(r) === "Power") {
            let n = y(r, 1), a = y(r, 2);
            if (T(a) === "Negate") {
              let s = y(a, 1);
              n && s && i.push(["Power", n, s]);
            } else {
              let s = J(a) ?? NaN;
              s === -1 ? n && i.push(n) : s < 0 ? n && i.push(["Power", n, -s]) : t.push(r);
            }
          } else if (T(r) === "Rational" && ge(r) === 2 || T(r) === "Divide") {
            let n = y(r, 1), a = y(r, 2);
            J(n) !== 1 && t.push(n), J(a) !== 1 && i.push(a);
          } else {
            let n = ur(r);
            n !== null ? (n[0] !== 1 && t.push(n[0]), i.push(n[1])) : t.push(r);
          }
          return [t, i];
        }
        function Dp(e) {
          let t = e.parseOptionalGroup(), i = e.parseGroup() ?? e.parseToken();
          return xe(i) ? t !== null ? ["Root", en, re(t)] : ["Sqrt", en] : t !== null ? ["Root", i, t] : ["Sqrt", i];
        }
        function pr(e, t, i, r) {
          return i == null ? "\\sqrt{}" : (r = r ?? 2, t === "solidus" ? e.wrapShort(i) + "^{1/" + e.serialize(r) + "}" : t === "quotient" ? e.wrapShort(i) + "^{\\frac{1}{" + e.serialize(r) + "}}" : J(r) === 2 ? "\\sqrt{" + e.serialize(i) + "}" : "\\sqrt[" + e.serialize(r) + "]{" + e.serialize(i) + "}");
        }
        function Pp(e, t) {
          e.level -= 1;
          let i = T(t), r = "", n = y(t, 1);
          if (i === "Negate") r = "-" + e.wrap(n, Ie + 1);
          else if (i === "Subtract") {
            r = e.wrap(n, Ie);
            let a = y(t, 2);
            if (a !== null) {
              let s = e.wrap(a, Ie);
              s[0] === "-" ? r += "+" + s.slice(1) : s[0] === "+" ? r += "-" + s.slice(1) : r = r + "-" + s;
            }
          } else if (i === "Add") {
            if (e.options.prettify && ge(t) === 2 && e.options.invisiblePlus !== "+") {
              let [o, l] = [y(t, 1), y(t, 2)], [u, c] = [o, l], f = J(u), p = ur(c);
              if ((f === null || p === null) && ([u, c] = [l, o], f = J(u), p = ur(c)), f !== null && p !== null && isFinite(f) && Number.isInteger(f) && f >= 0 && f <= 1e3 && isFinite(p[0]) && isFinite(p[1]) && p[0] > 0 && p[0] <= 100 && p[1] <= 100) return r = fr(e.options.invisiblePlus, e.serialize(u), e.serialize(c)), e.level += 1, r;
            }
            if (e.options.prettify && ge(t) === 2) {
              let [o, l] = hr(n), [u, c] = hr(y(t, 2));
              if (l < 0 && c > 0) return r = e.wrap(u, Ie) + "-" + e.wrap(o, Ie), e.level += 1, r;
            }
            r = e.serialize(n);
            let a = ge(t) + 1, s = C(t);
            for (let o = 2; o < a; o++) if (n = s[o - 1], e.options.prettify) {
              let [l, u] = hr(n), c = e.wrap(l, Ie);
              u > 0 ? c.startsWith("+") || c.startsWith("-") ? r += c : r += "+" + c : c.startsWith("+") ? r += "-" + c.slice(1) : c.startsWith("-") ? r += "+" + c.slice(1) : r += "-" + c;
            } else {
              let l = e.wrap(n, Ie);
              l[0] === "-" || l[0] === "+" ? r += l : r += "+" + l;
            }
          }
          return e.level += 1, r;
        }
        function Go(e, t) {
          if (t === null) return "";
          e.level -= 1;
          let i = "";
          if (e.options.prettify === !0) {
            let [l, u] = qp(t);
            u.length > 0 && (u.length === 1 && u[0] === 1 ? l.length === 0 ? i = "1" : l.length === 1 ? i = e.serialize(l[0]) : i = Go(e, ["Multiply", ...l]) : i = e.serialize(["Divide", l.length === 1 ? l[0] : ["Multiply", ...l], u.length === 1 ? u[0] : ["Multiply", ...u]]));
          }
          if (i) return e.level += 1, i;
          let r = !1, n = null, a = ge(t) + 1, s = C(t);
          e.options.prettify === !0 && s.length === 2 && Fi(s[1]) && !Fi(s[0]) && (s = [s[1], s[0]]);
          let o = !1;
          for (let l = 1; l < a; l++) {
            if (n = s[l - 1], n === null) continue;
            let u;
            if (Fi(n)) {
              u = e.serialize(n), u === "-1" && !i ? (i = "", r = !r) : (u[0] === "-" && (u = u.slice(1), r = !r), i ? i = fr(e.options.multiply, i, u) : i = u), o = !0;
              continue;
            }
            if (T(n) === "Power") {
              let c = ur(y(n, 2));
              if (c != null) {
                let [f, p] = c;
                if (f === 1 && p !== null) {
                  i += pr(e, e.rootStyle(n, e.level), y(n, 1), p), o = !1;
                  continue;
                }
              }
            }
            if (T(n) === "Power" && !isNaN(J(y(n, 1)) ?? NaN)) {
              u = e.serialize(n), i ? i = fr(e.options.multiply, i, u) : i = u, o = !0;
              continue;
            }
            if (T(n) === "Negate" && (n = y(n, 1), r = !r), u = e.wrap(n, yt), !i) i = u;
            else {
              let c = T(n);
              o && (c === "Divide" || c === "Rational") ? i = fr(e.options.multiply, i, u) : e.options.invisibleMultiply ? i = fr(e.options.invisibleMultiply, i, u) : i = $([i, u]);
            }
            o = !1;
          }
          return e.level += 1, r ? "-" + i : i;
        }
        function Fp(e) {
          let t = e.parseGroup(), i = null;
          if (t === null ? (t = e.parseToken(), i = e.parseToken()) : i = e.parseGroup(), t = re(t), i = re(i), T(t) === "PartialDerivative" && (T(i) === "PartialDerivative" || T(i) === "Multiply" && T(y(i, 1)) === "PartialDerivative")) {
            let r = y(t, 3) ?? null, n = y(t, 1);
            n == null && (n = re(e.parseExpression()));
            let a = [];
            if (T(i) === "Multiply") {
              for (let s of C(i)) if (T(s) === "PartialDerivative") {
                let o = y(s, 2);
                o && a.push(o);
              }
            } else {
              let s = y(i, 2);
              s && a.push(s);
            }
            return a.length > 1 && (a = ["List", ...a]), ["PartialDerivative", n, ...a, r === null ? 1 : r];
          }
          return ["Divide", t, i];
        }
        function jo(e, t) {
          if (t === null) return "";
          let i = re(y(t, 1)), r = re(y(t, 2)), n = e.options.prettify ? e.fractionStyle(t, e.level) : "quotient";
          if (n === "inline-solidus" || n === "nice-solidus") {
            let l = e.wrapShort(i), u = e.wrapShort(r);
            return n === "inline-solidus" ? `${l}/${u}` : `{}^{${l}}\\!\\!/\\!{}_{${u}}`;
          } else {
            if (n === "reciprocal") return J(i) === 1 ? e.wrap(r) + "^{-1}" : e.wrap(i) + e.wrap(r) + "^{-1}";
            if (n === "factor") return J(r) === 1 ? e.wrap(i) : "\\frac{1}{" + e.serialize(r) + "}" + e.wrapString(e.serialize(i), e.groupStyle(t, 1));
          }
          let a = "\\frac";
          n === "block-quotient" ? a = "\\dfrac" : n === "inline-quotient" && (a = "\\tfrac");
          let s = e.serialize(i), o = e.serialize(r);
          return `${a}{${s}}{${o}}`;
        }
        function va(e, t) {
          if (!t) return "";
          let i = T(t), r = re(y(t, 1));
          if (i === "Sqrt") return pr(e, e.rootStyle(t, e.level - 1), r, 2);
          let n = re(y(t, 2));
          if (i === "Root") return pr(e, e.rootStyle(t, e.level - 1), r, n);
          if (e.options.prettify) {
            let a = J(n) ?? 1;
            if (a === -1) return e.serialize(["Divide", "1", r]);
            if (a < 0) return e.serialize(["Divide", "1", ["Power", r, -a]]);
            if (T(n) === "Divide" || T(n) === "Rational") {
              if (J(y(n, 1)) === 1) {
                let s = e.rootStyle(t, e.level);
                return pr(e, s, r, y(n, 2));
              }
              if (J(y(n, 2)) === 2) return `${e.serialize(["Sqrt", r])}^{${e.serialize(y(n, 1))}}`;
            } else if (T(n) === "Power" && J(y(n, 2)) === -1) {
              let s = e.rootStyle(t, e.level);
              return pr(e, s, r, y(n, 1));
            }
          }
          if (T(r) === "Power") {
            let a = y(r, 1), s = y(r, 2);
            return `
      ${e.wrapShort(a)}^{${sn("^", e.wrapShort(s), e.serialize(n))}}`;
          }
          return sn("^", e.wrapShort(r), e.serialize(n));
        }
        var Lp = [{ name: "CatalanConstant", symbolTrigger: "G" }, { name: "GoldenRatio", latexTrigger: "\\varphi" }, { name: "EulerGamma", latexTrigger: "\\gamma" }, { name: "Degrees", latexTrigger: ["\\degree"], kind: "postfix", precedence: 880, parse: (e, t) => ["Degrees", t], serialize: (e, t) => $([e.serialize(y(t, 1)), "\\degree"]) }, { latexTrigger: ["\\degree"], kind: "postfix", precedence: 880, parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["^", "<{>", "\\circ", "<}>"], kind: "postfix", parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["^", "\\circ"], kind: "postfix", parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["°"], kind: "postfix", precedence: 880, parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["\\ang"], parse: (e) => {
          let t = e.parseGroup();
          return t === null ? ["Degrees"] : ["Degrees", t];
        } }, { latexTrigger: ["\\infty"], parse: "PositiveInfinity" }, { name: "PositiveInfinity", serialize: (e) => e.options.positiveInfinity }, { name: "NegativeInfinity", serialize: (e) => e.options.negativeInfinity }, { name: "ComplexInfinity", latexTrigger: ["\\tilde", "\\infty"], serialize: "\\tilde\\infty" }, { latexTrigger: ["\\tilde", "<{>", "\\infty", "<}>"], parse: "ComplexInfinity" }, { name: "Pi", kind: "symbol", latexTrigger: ["\\pi"] }, { latexTrigger: ["π"], parse: "Pi" }, { name: "ExponentialE", latexTrigger: ["\\exponentialE"], parse: "ExponentialE", serialize: "\\exponentialE" }, { latexTrigger: "\\operatorname{e}", parse: "ExponentialE" }, { latexTrigger: "\\mathrm{e}", parse: "ExponentialE" }, { kind: "function", symbolTrigger: "exp", parse: "Exp" }, { latexTrigger: "\\exp", parse: "Exp" }, { name: "ImaginaryUnit", latexTrigger: ["\\imaginaryI"] }, { latexTrigger: "\\operatorname{i}", parse: "ImaginaryUnit" }, { latexTrigger: "\\mathrm{i}", parse: "ImaginaryUnit" }, { name: "Abs", kind: "matchfix", openTrigger: "|", closeTrigger: "|", parse: (e, t) => xe(t) ? null : ["Abs", t] }, { kind: "matchfix", openTrigger: ["\\vert"], closeTrigger: ["\\vert"], parse: (e, t) => xe(t) ? null : ["Abs", t] }, { symbolTrigger: "abs", kind: "function", parse: "Abs" }, { name: "Add", latexTrigger: ["+"], kind: "infix", associativity: "any", precedence: Ie, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: Ie });
          return r === null ? null : rn("Add", t, r);
        }, serialize: Pp }, { kind: "prefix", latexTrigger: ["+"], precedence: Ie, parse: (e, t) => e.parseExpression({ ...t, minPrec: 400 }) }, { name: "Ceil", kind: "matchfix", openTrigger: "\\lceil", closeTrigger: "\\rceil", parse: (e, t) => xe(t) ? null : ["Ceil", t] }, { kind: "matchfix", openTrigger: ["⌈"], closeTrigger: ["⌉"], parse: (e, t) => xe(t) ? null : ["Ceil", t] }, { symbolTrigger: "ceil", kind: "function", parse: "Ceil" }, { name: "Chop", symbolTrigger: "chop", kind: "function", parse: "Chop" }, { name: "Complex", precedence: Ie - 1, serialize: (e, t) => {
          let i = e.serialize(y(t, 1)), r = J(y(t, 2));
          if (r === 0) return i;
          let n = r === 1 ? "\\imaginaryI" : r === -1 ? "-\\imaginaryI" : $([e.serialize(y(t, 2)), "\\imaginaryI"]);
          return J(y(t, 1)) === 0 ? n : r !== null && r < 0 ? $([i, n]) : $([i, "+", n]);
        } }, { name: "Divide", latexTrigger: "\\frac", precedence: oi, parse: Fp, serialize: jo }, { kind: "infix", latexTrigger: "\\over", associativity: "none", precedence: oi, parse: "Divide" }, { latexTrigger: ["\\/"], kind: "infix", associativity: "left", precedence: oi, parse: "Divide" }, { latexTrigger: ["/"], kind: "infix", associativity: "left", precedence: oi, parse: "Divide" }, { latexTrigger: ["\\div"], kind: "infix", associativity: "left", precedence: oi, parse: "Divide" }, { name: "Exp", serialize: (e, t) => {
          let i = y(t, 1);
          return V(i) || J(i) !== null ? $(["\\exponentialE^{", e.serialize(i), "}"]) : $(["\\exp", e.wrap(re(i))]);
        } }, { name: "Factorial", latexTrigger: ["!"], kind: "postfix", precedence: Vo }, { name: "Factorial2", latexTrigger: ["!", "!"], kind: "postfix", precedence: Vo }, { name: "Floor", kind: "matchfix", openTrigger: "\\lfloor", closeTrigger: "\\rfloor", parse: (e, t) => xe(t) ? null : ["Floor", t] }, { kind: "matchfix", openTrigger: ["⌊"], closeTrigger: ["⌋"], parse: (e, t) => xe(t) ? null : ["Floor", t] }, { symbolTrigger: "floor", kind: "function", parse: "Floor" }, { latexTrigger: ["\\Gamma"], parse: "Gamma" }, { name: "GCD", latexTrigger: ["\\gcd"] }, { symbolTrigger: "gcd", kind: "function", parse: "GCD" }, { symbolTrigger: "GCD", kind: "function", parse: "GCD" }, { name: "Half", serialize: "\\frac12" }, { name: "Lg", latexTrigger: ["\\lg"], serialize: (e, t) => "\\log_{10}" + e.wrapArguments(t), parse: (e) => {
          let t = e.parseArguments("implicit");
          return t === null ? "Lg" : ["Log", ...t, 10];
        } }, { name: "Lb", latexTrigger: "\\lb", parse: (e) => {
          let t = e.parseArguments("implicit");
          return t === null ? "Log" : ["Log", t[0], 2];
        } }, { name: "Ln", latexTrigger: ["\\ln"], parse: (e) => Ho("Ln", e), serialize: (e, t) => "\\ln" + e.wrapArguments(t) }, { name: "Log", latexTrigger: ["\\log"], parse: (e) => Ho("Log", e), serialize: (e, t) => {
          let [i, r] = C(t);
          return r ? $(["\\log_{", e.serialize(r), "}", e.wrap(i)]) : "\\log" + e.wrapArguments(t);
        } }, { name: "LCM", symbolTrigger: "lcm", kind: "function" }, { symbolTrigger: "LCM", kind: "function", parse: "LCM" }, { symbolTrigger: "max", kind: "function", parse: "Max" }, { symbolTrigger: "min", kind: "function", parse: "Min" }, { name: "Max", latexTrigger: "\\max", kind: "function" }, { name: "Min", latexTrigger: "\\min", kind: "function" }, { name: "Supremum", latexTrigger: "\\sup", kind: "function" }, { name: "Infimum", latexTrigger: "\\inf", kind: "function" }, { name: "Limit", latexTrigger: "\\lim", kind: "expression", parse: (e) => {
          if (!e.match("_")) return null;
          let t = e.parseGroup();
          if (T(t) !== "To") return null;
          let i = e.parseArguments("implicit");
          return i ? ["Limit", ["Function", i[0], y(t, 1)], y(t, 2)] : null;
        }, serialize: (e, t) => {
          let i = y(t, 1), r = y(i, 2), n = y(t, 2);
          return $(["\\lim_{", e.serialize(r), "\\to", e.serialize(n), "}", e.serialize(y(i, 1))]);
        } }, { name: "MinusPlus", latexTrigger: ["\\mp"], kind: "infix", associativity: "any", precedence: _i }, { name: "Multiply", latexTrigger: ["\\times"], kind: "infix", associativity: "any", precedence: yt, serialize: Go }, { latexTrigger: ["\\cdot"], kind: "infix", associativity: "any", precedence: yt, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: yt + 2 });
          return r === null ? null : rn("Multiply", t, r);
        } }, { latexTrigger: ["*"], kind: "infix", associativity: "any", precedence: yt, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: yt + 2 });
          return r === null ? ["Multiply", t, en] : rn("Multiply", t, r);
        } }, { name: "Mod", latexTrigger: "\\bmod", kind: "infix", precedence: oi, serialize: (e, t) => {
          if (ge(t) !== 2) return "";
          let i = e.serialize(y(t, 1)), r = e.serialize(y(t, 2));
          return $([i, "\\bmod", r]);
        } }, { latexTrigger: "\\mod", kind: "infix", precedence: oi, parse: "Mod" }, { latexTrigger: "\\pmod", kind: "prefix", precedence: X, parse: (e) => {
          let t = e.parseGroup() ?? e.parseToken();
          return ["Mod", re(t)];
        } }, { name: "Congruent", serialize: (e, t) => {
          let i = e.serialize(y(t, 1)), r = e.serialize(y(t, 2));
          if (y(t, 3) === null) return $([i, "\\equiv", r]);
          let n = e.serialize(y(t, 3));
          return $([i, "\\equiv", r, "\\pmod{", n, "}"]);
        } }, { name: "Negate", latexTrigger: ["-"], kind: "prefix", precedence: Ro + 1, parse: (e, t) => {
          e.skipSpace();
          let i = e.parseExpression({ ...t, minPrec: Ro + 3 });
          return i === null ? null : ["Negate", i];
        } }, { kind: "matchfix", openTrigger: "||", closeTrigger: "||", parse: (e, t) => xe(t) ? null : ["Norm", t] }, { name: "Norm", kind: "matchfix", openTrigger: ["\\left", "\\Vert"], closeTrigger: ["\\right", "\\Vert"], parse: (e, t) => xe(t) ? null : ["Norm", t] }, { name: "PlusMinus", latexTrigger: ["\\pm"], kind: "infix", associativity: "any", precedence: _i, serialize: (e, t) => {
          let i = y(t, 1);
          if (i === null) return "\\pm";
          if (ge(t) === 1) return $(["\\pm", e.serialize(i)]);
          let r = y(t, 2);
          return $([e.serialize(i), "\\pm", e.serialize(r)]);
        } }, { latexTrigger: ["\\pm"], kind: "prefix", precedence: _i, parse: (e, t) => {
          let i = e.parseExpression({ ...t, minPrec: 400 });
          return ["PlusMinus", 0, re(i)];
        } }, { latexTrigger: ["\\plusmn"], kind: "infix", associativity: "any", precedence: _i, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: 400 });
          return ["PlusMinus", t, re(r)];
        } }, { latexTrigger: ["\\plusmn"], kind: "prefix", precedence: _i, parse: (e, t) => {
          let i = e.parseExpression({ ...t, minPrec: 400 });
          return ["PlusMinus", re(i)];
        } }, { name: "Power", latexTrigger: ["^"], kind: "infix", serialize: va }, { latexTrigger: "\\prod", precedence: yt, name: "Product", parse: Uo("Product", "Multiply", yt), serialize: Wo("\\prod") }, { name: "Rational", precedence: oi, serialize: (e, t) => t && ge(t) === 1 ? "\\operatorname{Rational}" + e.wrapArguments(t) : jo(e, t) }, { name: "Reduce", serialize: (e, t) => {
          let i = y(t, 1);
          if (!i) return "";
          let r = y(t, 2);
          return V(r) === "Add" ? `\\sum ${e.serialize(i)}` : V(r) === "Multiply" ? `\\prod ${e.serialize(i)}` : `\\operatorname{Reduce}\\left(${e.serialize(i)}, ${e.serialize(y(t, 2))}\\right)`;
        } }, { name: "Root", serialize: va }, { name: "Round", symbolTrigger: "round", kind: "function" }, { name: "Square", precedence: 720, serialize: (e, t) => e.wrapShort(y(t, 1)) + "^2" }, { latexTrigger: ["\\sum"], precedence: Ie, name: "Sum", parse: Uo("Sum", "Add", yt), serialize: Wo("\\sum") }, { name: "Sign", symbolTrigger: "sgn", kind: "function" }, { name: "Sqrt", latexTrigger: ["\\sqrt"], parse: Dp, serialize: va }, { name: "Subtract", latexTrigger: ["-"], kind: "infix", associativity: "left", precedence: Ie + 2, parse: (e, t, i) => {
          e.index -= 1;
          let r = e.parseExpression({ ...i, minPrec: Ie + 3 });
          return r === null ? null : ["Add", t, r];
        }, serialize: (e, t) => {
          let i = e.wrap(y(t, 1), Ie + 2), r = e.wrap(y(t, 2), Ie + 3);
          return $([i, "-", r]);
        } }];
        function zp(e, t) {
          if (e !== null) {
            if (V(e)) return { index: V(e) ?? "Nothing", upper: t };
            if (T(e) === "GreaterEqual") {
              let i = V(y(e, 1)) ?? "Nothing", r = y(e, 2) ?? 1;
              return { index: i, lower: r, upper: t };
            }
            if (T(e) === "Equal") {
              let i = V(y(e, 1)) ?? "Nothing", r = y(e, 2);
              if (T(r) === "Range") {
                let n = y(r, 1) ?? 1, a = y(r, 2) ?? void 0;
                return { index: i, lower: n, upper: a };
              }
              return { index: i, lower: r ?? 1, upper: t };
            }
          }
        }
        function Op(e, t) {
          xe(e) && (e = null), xe(t) && (t = null);
          let i = e === null ? [] : cr(e) ?? [e], r = t === null ? [] : cr(t) ?? [t];
          return i.map((n, a) => zp(n, r[a])).filter((n) => n !== void 0);
        }
        function Uo(e, t, i) {
          return (r) => {
            r.skipSpace();
            let n = null, a = null;
            for (; !(a && n) && (r.peek === "_" || r.peek === "^"); ) r.match("_") ? a = r.parseGroup() ?? r.parseToken() : r.match("^") && (n = r.parseGroup() ?? r.parseToken()), r.skipSpace();
            if (!n && !a) {
              let u = r.parseExpression({ minPrec: i });
              if (u) return ["Reduce", u, t];
            }
            let s = Op(a, n);
            r.pushSymbolTable();
            for (let u of s) r.addSymbol(u.index, "symbol");
            let o = r.parseExpression({ minPrec: i });
            if (r.popSymbolTable(), o === null) return [e];
            let l = [];
            for (let u of s) {
              let c = u.lower, f = u.upper, p = u.index ?? "Nothing";
              f != null ? l.push(["Tuple", p, c ?? 1, f]) : c != null ? l.push(["Tuple", p, c]) : l.push(["Tuple", p]);
            }
            return [e, o, ...l];
          };
        }
        function Wo(e) {
          return (t, i) => {
            if (!y(i, 1)) return e;
            let r = y(i, 2), n = T(r);
            n !== "Tuple" && n !== "Triple" && n !== "Pair" && n !== "Single" && (r = null);
            let a = y(r, 1);
            a !== null && T(a) === "Hold" && (a = y(a, 1));
            let s = y(i, 1);
            if (r != null) return y(i, 2) !== null ? $([e, t.serialize(s)]) : $([e, "_{", t.serialize(y(i, 2)), "}", t.serialize(s)]);
            let o = y(r, 2), l = [];
            a && V(a) !== "Nothing" && o ? l = [t.serialize(a), "=", t.serialize(o)] : a && V(a) !== "Nothing" ? l = [t.serialize(a)] : o !== null && (l = [t.serialize(o)]), l.length > 0 && (l = ["_{", ...l, "}"]);
            let u = [];
            return y(r, 3) !== null && (u = ["^{", t.serialize(y(r, 3)), "}"]), $([e, ...u, ...l, t.serialize(s)]);
          };
        }
        function Ho(e, t) {
          let i = null;
          t.match("_") && (i = t.parseGroup() ?? t.parseToken());
          let r = t.parseArguments("implicit");
          return r === null && i === null ? [e] : r === null ? [e, i] : i === null ? [e, ...r] : i === 10 ? ["Log", r[0]] : i === 2 ? ["Lb", ...r] : ["Log", r[0], i];
        }
        function hr(e) {
          let t = 1, i = e;
          do {
            e = i;
            let r = T(e);
            if (r === "Negate") t *= -1, i = y(e, 1);
            else if (r === "Multiply") {
              let [n, a] = hr(y(e, 1));
              a < 0 && (t *= -1, n === 1 ? i = ["Multiply", ...C(e).slice(1)] : i = ["Multiply", n, ...C(e).slice(1)]);
            } else if (r === "Divide" || r === "Rational") {
              let [n, a] = hr(y(e, 1));
              a < 0 && (t *= -1, i = [r, n, y(e, 2)]);
            } else {
              let n = J(e);
              n !== null && n < 0 && (t *= -1, i = -n);
            }
          } while (i !== e);
          return [e, t];
        }
        var un = [{ latexTrigger: ["\\not", "<"], kind: "infix", associativity: "any", precedence: 246, parse: "NotLess" }, { name: "NotLess", latexTrigger: ["\\nless"], kind: "infix", associativity: "any", precedence: 246 }, { latexTrigger: ["<"], kind: "infix", associativity: "any", precedence: 245, parse: "Less" }, { name: "Less", latexTrigger: ["\\lt"], kind: "infix", associativity: "any", precedence: 245 }, { latexTrigger: ["<", "="], kind: "infix", associativity: "any", precedence: 241, parse: "LessEqual" }, { name: "LessEqual", latexTrigger: ["\\le"], kind: "infix", associativity: "any", precedence: 241 }, { latexTrigger: ["\\leq"], kind: "infix", associativity: "any", precedence: 241, parse: "LessEqual" }, { latexTrigger: ["\\leqslant"], kind: "infix", associativity: "any", precedence: X + 5, parse: "LessEqual" }, { name: "LessNotEqual", latexTrigger: ["\\lneqq"], kind: "infix", associativity: "any", precedence: X }, { name: "NotLessNotEqual", latexTrigger: ["\\nleqq"], kind: "infix", associativity: "any", precedence: X }, { name: "LessOverEqual", latexTrigger: ["\\leqq"], kind: "infix", associativity: "any", precedence: X + 5 }, { name: "GreaterOverEqual", latexTrigger: ["\\geqq"], kind: "infix", associativity: "any", precedence: X + 5, parse: "GreaterEqual" }, { name: "Equal", latexTrigger: ["="], kind: "infix", associativity: "right", precedence: X }, { latexTrigger: ["*", "="], kind: "infix", associativity: "right", precedence: X, parse: "StarEqual" }, { name: "StarEqual", latexTrigger: ["\\star", "="], kind: "infix", associativity: "right", precedence: X }, { name: "PlusEqual", latexTrigger: ["+", "="], kind: "infix", associativity: "right", precedence: X }, { name: "MinusEqual", latexTrigger: ["-", "="], kind: "infix", associativity: "right", precedence: X }, { name: "SlashEqual", latexTrigger: ["/", "="], kind: "infix", associativity: "right", precedence: X }, { name: "EqualEqual", latexTrigger: ["=", "="], kind: "infix", associativity: "right", precedence: X }, { name: "EqualEqualEqual", latexTrigger: ["=", "=", "="], kind: "infix", associativity: "right", precedence: X + 5 }, { name: "TildeFullEqual", latexTrigger: ["\\cong"], kind: "infix", associativity: "right", precedence: X }, { name: "NotTildeFullEqual", latexTrigger: ["\\ncong"], kind: "infix", associativity: "right", precedence: X }, { name: "Approx", latexTrigger: ["\\approx"], kind: "infix", associativity: "right", precedence: 247 }, { name: "NotApprox", latexTrigger: ["\\not", "\\approx"], kind: "infix", associativity: "right", precedence: 247 }, { name: "ApproxEqual", latexTrigger: ["\\approxeq"], kind: "infix", associativity: "right", precedence: X }, { name: "NotApproxEqual", latexTrigger: ["\\not", "\\approxeq"], kind: "infix", associativity: "right", precedence: 250 }, { name: "NotEqual", latexTrigger: ["\\ne"], kind: "infix", associativity: "right", precedence: 255 }, { name: "Unequal", latexTrigger: ["!", "="], kind: "infix", associativity: "right", precedence: X }, { name: "GreaterEqual", latexTrigger: ["\\ge"], kind: "infix", associativity: "right", precedence: 242 }, { latexTrigger: ["\\geq"], kind: "infix", associativity: "right", precedence: 242, parse: "GreaterEqual" }, { latexTrigger: [">", "="], kind: "infix", associativity: "right", precedence: 243, parse: "GreaterEqual" }, { latexTrigger: ["\\geqslant"], kind: "infix", associativity: "right", precedence: X + 5, parse: "GreaterEqual" }, { name: "GreaterNotEqual", latexTrigger: ["\\gneqq"], kind: "infix", associativity: "right", precedence: X }, { name: "NotGreaterNotEqual", latexTrigger: ["\\ngeqq"], kind: "infix", associativity: "right", precedence: X }, { latexTrigger: [">"], kind: "infix", associativity: "right", precedence: 245, parse: "Greater" }, { name: "Greater", latexTrigger: ["\\gt"], kind: "infix", associativity: "right", precedence: 245 }, { name: "NotGreater", latexTrigger: ["\\ngtr"], kind: "infix", associativity: "right", precedence: 244 }, { latexTrigger: ["\\not", ">"], kind: "infix", associativity: "right", precedence: 244, parse: "NotGreater" }, { name: "RingEqual", latexTrigger: ["\\circeq"], kind: "infix", associativity: "right", precedence: X }, { name: "TriangleEqual", latexTrigger: ["\\triangleq"], kind: "infix", associativity: "right", precedence: X }, { name: "DotEqual", latexTrigger: ["\\doteq"], kind: "infix", associativity: "right", precedence: X + 5 }, { name: "DotEqualDot", latexTrigger: ["\\doteqdot"], kind: "infix", associativity: "right", precedence: X + 5 }, { name: "FallingDotEqual", latexTrigger: ["\\fallingdotseq"], kind: "infix", associativity: "right", precedence: X + 5 }, { name: "RisingDotEqual", latexTrigger: ["\\fallingdotseq"], kind: "infix", associativity: "right", precedence: X + 5 }, { name: "QuestionEqual", latexTrigger: ["\\questeq"], kind: "infix", associativity: "right", precedence: X }, { name: "MuchLess", latexTrigger: ["\\ll"], kind: "infix", associativity: "right", precedence: X }, { name: "MuchGreater", latexTrigger: ["\\gg"], kind: "infix", associativity: "right", precedence: X }, { name: "Precedes", latexTrigger: ["\\prec"], kind: "infix", associativity: "right", precedence: X }, { name: "Succeeds", latexTrigger: ["\\succ"], kind: "infix", associativity: "right", precedence: X }, { name: "PrecedesEqual", latexTrigger: ["\\preccurlyeq"], kind: "infix", associativity: "right", precedence: X }, { name: "SucceedsEqual", latexTrigger: ["\\curlyeqprec"], kind: "infix", associativity: "right", precedence: X }, { name: "NotPrecedes", latexTrigger: ["\\nprec"], kind: "infix", associativity: "right", precedence: X }, { name: "NotSucceeds", latexTrigger: ["\\nsucc"], kind: "infix", associativity: "right", precedence: X }, { name: "Between", latexTrigger: ["\\between"], kind: "infix", associativity: "right", precedence: X + 5 }];
        function xa(e) {
          return typeof e == "string" ? e.startsWith("$") && e.endsWith("$") : !1;
        }
        function mr(e) {
          if (typeof e == "number") return e.toString();
          if (typeof e == "string") {
            let t = e.trim();
            if (t.startsWith("$$") && t.endsWith("$$")) return t.slice(2, -2);
            if (t.startsWith("$") && t.endsWith("$")) return t.slice(1, -1);
          }
          return Array.isArray(e) ? mr($(e)) : null;
        }
        function wi(e) {
          return typeof e != "string" ? !1 : un.some((t) => t.name === e);
        }
        function Li(e) {
          return typeof e != "string" ? !1 : ["Less", "LessEqual", "Greater", "GreaterEqual"].includes(e);
        }
        function cn(e) {
          return typeof e != "string" ? !1 : ["Equal", "NotEqual"].includes(e);
        }
        function Na(e, t, i, r, n) {
          if (t && t.minPrec >= r) return null;
          let a = i ? [i] : ["Nothing"], s = !1;
          for (; !s; ) {
            for (s = !0, e.skipSpace(); e.match(n); ) a.push("Nothing"), e.skipSpace();
            if (e.atTerminator(t)) a.push("Nothing");
            else {
              let o = e.parseExpression({ ...t, minPrec: r });
              a.push(o ?? "Nothing"), s = o === null;
            }
            s || (e.skipSpace(), s = !e.match(n));
          }
          return a;
        }
        function $t(e = "") {
          return (t, i) => {
            if (!i) return "";
            let r = C(i);
            if (r.length === 0) return "";
            if (r.length === 1) return t.serialize(r[0]);
            e = { "&": "\\&", ":": "\\colon", "|": "\\mvert", "-": "-", "·": "\\cdot", "‒": "-", "–": "--", "—": "---", "―": "-", "•": "\\bullet", "…": "\\ldots" }[e] ?? e;
            let n = r.reduce((a, s) => (a.push(t.serialize(s), e), a), []);
            return n.pop(), $(n);
          };
        }
        var Rp = [{ latexTrigger: ["\\placeholder"], kind: "symbol", parse: (e) => {
          for (; e.match("<space>"); ) ;
          if (e.match("[")) for (; !e.match("]") && !e.atBoundary; ) e.nextToken();
          for (; e.match("<space>"); ) ;
          if (e.match("<{>")) for (; !e.match("<}>") && !e.atBoundary; ) e.nextToken();
          return "Nothing";
        } }, { name: "ContinuationPlaceholder", latexTrigger: ["\\dots"] }, { latexTrigger: ["\\ldots"], parse: "ContinuationPlaceholder" }, { latexTrigger: [".", ".", "."], parse: "ContinuationPlaceholder" }, { name: "Function", latexTrigger: ["\\mapsto"], kind: "infix", precedence: _i, parse: (e, t) => {
          let i = [];
          if (T(t) === "Delimiter" && (t = y(t, 1) ?? "Nothing"), T(t) === "Sequence") for (let n of C(t)) {
            if (!V(n)) return null;
            i.push(V(n));
          }
          else {
            if (!V(t)) return null;
            i = [V(t)];
          }
          let r = e.parseExpression({ minPrec: _i }) ?? "Nothing";
          return T(r) === "Delimiter" && (r = y(r, 1) ?? "Nothing"), T(r) === "Sequence" && (r = ["Block", ...C(r)]), ["Function", r, ...i];
        }, serialize: (e, t) => {
          var r;
          let i = C(t);
          return i.length < 1 ? "()\\mapsto()" : i.length === 1 ? $(["()", "\\mapsto", e.serialize(y(t, 1))]) : i.length === 2 ? $([e.serialize(y(t, 2)), "\\mapsto", e.serialize(y(t, 1))]) : $([e.wrapString((r = C(t)) == null ? void 0 : r.slice(1).map((n) => e.serialize(n)).join(", "), "normal"), "\\mapsto", e.serialize(y(t, 1))]);
        } }, { name: "Apply", kind: "function", symbolTrigger: "apply", serialize: (e, t) => {
          let i = y(t, 1), r = T(i);
          if (r === "InverseFunction" || r === "Derivative") {
            let s = e.options.applyFunctionStyle(t, e.level), o = C(t).slice(1);
            return e.serializeFunction(i, e.dictionary.ids.get(r)) + e.wrapString(o.map((l) => e.serialize(l)).join(", "), s);
          }
          let n = y(t, 2);
          if (typeof i == "string" || !n) {
            let s = C(t).slice(1);
            return e.serialize(s);
          }
          if (ge(t) === 2) return $([e.wrap(i, 20), "\\lhd", e.wrap(n, 20)]);
          let a = e.options.applyFunctionStyle(t, e.level);
          return $(["\\operatorname{apply}", e.wrapString(e.serialize(r) + ", " + e.serialize(["List", ...C(t)]), a)]);
        } }, { latexTrigger: "\\lhd", kind: "infix", precedence: 20, parse: "Apply" }, { latexTrigger: "\\rhd", kind: "infix", precedence: 20, parse: (e, t) => ["Apply", e.parseExpression({ minPrec: 21 }) ?? "Nothing", t] }, { name: "EvaluateAt", openTrigger: ".", closeTrigger: "|", kind: "matchfix", serialize: (e, t) => {
          let i = y(t, 1);
          if (!i) return "";
          let r = C(t).slice(1);
          if (T(i) === "Function") {
            let n = C(i).slice(1), a = y(i, 1);
            if (T(a) === "Block" && ge(a) === 1 && (a = y(a, 1)), n.length > 0) return `\\left.\\left(${e.serialize(a)}\\right)\\right|_{${n.map((s, o) => `${e.serialize(s)}=${e.serialize(r[o])}`).join(", ")}}`;
          }
          return `\\left.\\left(${e.serialize(i)}\\right)\\right|_{${r.map((n) => e.serialize(n)).join(", ")}}`;
        } }, { name: "Assign", latexTrigger: "\\coloneq", kind: "infix", associativity: "right", precedence: on, serialize: (e, t) => {
          let i = $o(y(t, 1));
          if (T(y(t, 2)) === "Function") {
            let r = y(t, 2), n = $o(y(r, 1)), a = C(r).slice(1);
            return $([e.serialize(i), e.wrapString(a.map((s) => e.serialize(s)).join(", "), e.options.applyFunctionStyle(t, e.level)), "\\coloneq", e.serialize(n)]);
          }
          return $([e.serialize(i), "\\coloneq", e.serialize(y(t, 2))]);
        }, parse: pn }, { latexTrigger: "\\coloneqq", kind: "infix", associativity: "right", precedence: on, parse: pn }, { latexTrigger: "\\colonequals", kind: "infix", associativity: "right", precedence: on, parse: pn }, { latexTrigger: [":", "="], kind: "infix", associativity: "right", precedence: on, parse: pn }, { name: "BaseForm", serialize: (e, t) => {
          let i = J(y(t, 2)) ?? NaN;
          if (isFinite(i) && i >= 2 && i <= 36) {
            let r = J(y(t, 1)) ?? NaN;
            if (isFinite(r) && Number.isInteger(r)) {
              let n = Number(r).toString(i), a = 0;
              if (i === 2 || i === 10 ? a = 4 : i === 16 ? a = 2 : i > 16 && (a = 4), a > 0) {
                let s = n;
                n = "";
                for (let o = 0; o < s.length; o++) o > 0 && o % a === 0 && (n = "\\, " + n), n = s[s.length - o - 1] + n;
              }
              return `(\\text{${n}}_{${i}}`;
            }
          }
          return "\\operatorname{BaseForm}(" + e.serialize(y(t, 1)) + ", " + e.serialize(y(t, 2)) + ")";
        } }, { name: "Sequence", serialize: $t(" ") }, { name: "InvisibleOperator", serialize: $t("") }, { name: "Delimiter", serialize: (e, t) => {
          let i = e.options.groupStyle(t, e.level + 1), r = y(t, 1), n = { Set: "{,}", List: "[,]", Tuple: "(,)", Single: "(,)", Pair: "(,)", Triple: "(,)", Sequence: "(,)", String: '""' }[T(r)], a = n ? r : ["Sequence", r];
          if (n ?? (n = "(,)"), ge(t) > 1) {
            let c = ae(y(t, 2));
            typeof c == "string" && c.length <= 3 && (n = c);
          }
          let [s, o, l] = ["", "", ""];
          n.length === 3 ? [s, o, l] = n : n.length === 2 ? [s, l] = n : n.length === 1 && (o = n);
          let u = r ? a ? $t(o)(e, a) : e.serialize(r) : "";
          return e.wrapString(u, i, s + l);
        } }, { name: "Tuple", serialize: (e, t) => $(["(", $t(",")(e, t), ")"]) }, { name: "Pair", serialize: (e, t) => $(["(", $t(",")(e, t), ")"]) }, { name: "Triple", serialize: (e, t) => $(["(", $t(",")(e, t), ")"]) }, { name: "Single", serialize: (e, t) => $(["(", $t(",")(e, t), ")"]) }, { name: "Domain", serialize: (e, t) => T(t) === "Error" ? e.serialize(t) : `\\mathbf{${e.serialize(y(t, 1))}}` }, { latexTrigger: ["\\mathtip"], parse: (e) => {
          let t = e.parseGroup();
          return e.parseGroup(), t;
        } }, { latexTrigger: ["\\texttip"], parse: (e) => {
          let t = e.parseGroup();
          return e.parseGroup(), t;
        } }, { latexTrigger: ["\\error"], parse: (e) => ["Error", e.parseGroup()] }, { name: "Error", serialize: (e, t) => {
          let i = y(t, 1);
          if (ae(i) === "missing") return `\\error{${e.options.missingSymbol ?? "\\placeholder{}"}}`;
          let r = Zp(e, t) || "\\blacksquare", n = T(i) === "ErrorCode" ? ae(y(i, 1)) : ae(i);
          return n === "incompatible-type" ? V(y(i, 3)) === "Undefined" ? `\\mathtip{\\error{${r}}}{\\notin ${e.serialize(y(i, 2))}}` : `\\mathtip{\\error{${r}}}{\\in ${e.serialize(y(i, 3))}\\notin ${e.serialize(y(i, 2))}}` : typeof n == "string" ? `\\error{${r}}` : `\\error{${r}}`;
        } }, { name: "ErrorCode", serialize: (e, t) => {
          let i = ae(y(t, 1));
          return i === "missing" ? e.options.missingSymbol ?? "\\placeholder{}" : i === "unexpected-command" || i === "unexpected-operator" || i === "unexpected-token" || i === "invalid-symbol" || i === "unknown-environment" || i === "unexpected-base" || i === "incompatible-type" ? "" : `\\texttip{\\error{\\blacksquare}}{\\mathtt{${i}}}`;
        } }, { name: "FromLatex", serialize: (e, t) => `\\texttt{${Bp(ae(y(t, 1)))}}` }, { name: "Latex", serialize: (e, t) => t === null ? "" : $(da(t, (i) => ae(i) ?? e.serialize(i))) }, { name: "LatexString", serialize: (e, t) => t === null ? "" : $(da(t, (i) => e.serialize(i))) }, { name: "LatexTokens", serialize: Vp }, { name: "At", kind: "postfix", precedence: 810, latexTrigger: ["["], parse: wa("]"), serialize: (e, t) => $(["\\lbrack", $t(", ")(e, t), "\\rbrack"]) }, { kind: "postfix", precedence: 810, latexTrigger: ["\\lbrack"], parse: wa("\\rbrack") }, { kind: "postfix", precedence: 810, latexTrigger: ["\\left", "\\lbrack"], parse: wa("\\right", "\\rbrack") }, { kind: "postfix", latexTrigger: ["_"], parse: (e, t, i) => {
          let r = e.parseGroup() ?? e.parseToken();
          return ["Subscript", t, r];
        } }, { name: "List", kind: "matchfix", openTrigger: "[", closeTrigger: "]", parse: Jo, serialize: jp }, { kind: "matchfix", openTrigger: "(", closeTrigger: ")", parse: Gp }, { latexTrigger: [","], kind: "infix", precedence: 20, parse: (e, t, i) => {
          let r = Na(e, i, t, 20, ",");
          return r === null ? null : ["Delimiter", ["Sequence", ...r], { str: "," }];
        } }, { latexTrigger: [","], kind: "prefix", precedence: 20, parse: (e, t) => {
          let i = Na(e, t, null, 20, ",");
          return i === null ? null : ["Delimiter", ["Sequence", ...i], { str: "," }];
        } }, { name: "Range", latexTrigger: [".", "."], kind: "infix", precedence: 800, parse: Up, serialize: (e, t) => {
          let i = C(t);
          if (i.length === 0) return "";
          if (i.length === 1) return "1.." + e.serialize(y(t, 1));
          if (i.length === 2) return e.wrap(y(t, 1), 10) + ".." + e.wrap(y(t, 2), 10);
          if (i.length === 3) {
            let r = J(y(t, 3)), n = J(y(t, 1));
            return r !== null && n !== null ? e.wrap(y(t, 1), 10) + ".." + e.wrap(n + r, 10) + ".." + e.wrap(y(t, 2), 10) : e.wrap(y(t, 1), 10) + "..(" + (e.wrap(y(t, 1), Ie) + "+" + e.wrap(y(t, 3), Ie)) + ").." + e.wrap(y(t, 2), 10);
          }
          return "";
        } }, { latexTrigger: [";"], kind: "infix", precedence: 19, parse: (e, t, i) => {
          let r = Na(e, i, t, 19, ";");
          return r === null ? null : ["Delimiter", ["Sequence", ...r], "';'"];
        } }, { name: "String", latexTrigger: ["\\text"], parse: (e) => Bt(e), serialize: (e, t) => {
          let i = C(t);
          return i.length === 0 ? "\\text{}" : $(["\\text{", i.map((r) => e.serialize(r)).join(""), "}"]);
        } }, { name: "Subscript", latexTrigger: ["_"], kind: "infix", serialize: (e, t) => ge(t) === 2 ? e.serialize(y(t, 1)) + "_{" + e.serialize(y(t, 2)) + "}" : "_{" + e.serialize(y(t, 1)) + "}" }, { name: "Superplus", latexTrigger: ["^", "+"], kind: "postfix" }, { name: "Subplus", latexTrigger: ["_", "+"], kind: "postfix" }, { name: "Superminus", latexTrigger: ["^", "-"], kind: "postfix" }, { name: "Subminus", latexTrigger: ["_", "-"], kind: "postfix" }, { latexTrigger: ["^", "*"], kind: "postfix", parse: (e, t) => ["Superstar", t] }, { latexTrigger: ["_", "*"], kind: "postfix", parse: (e, t) => ["Substar", t] }, { name: "Substar", latexTrigger: ["_", "\\star"], kind: "postfix" }, { name: "Superdagger", latexTrigger: ["^", "\\dagger"], kind: "postfix" }, { latexTrigger: ["^", "\\dag"], kind: "postfix", parse: (e, t) => ["Superdagger", t] }, { name: "Prime", latexTrigger: ["^", "\\prime"], kind: "postfix", parse: (e, t) => Zt(e, t, 1), serialize: (e, t) => {
          let i = J(y(t, 2)) ?? 1, r = e.serialize(y(t, 1));
          return i === 1 ? r + "^\\prime" : i === 2 ? r + "^\\doubleprime" : i === 3 ? r + "^\\tripleprime" : r + "^{(" + e.serialize(y(t, 2)) + ")}";
        } }, { latexTrigger: "^{\\prime\\prime}", kind: "postfix", parse: (e, t) => Zt(e, t, 2) }, { latexTrigger: "^{\\prime\\prime\\prime}", kind: "postfix", parse: (e, t) => Zt(e, t, 3) }, { latexTrigger: ["^", "\\doubleprime"], kind: "postfix", parse: (e, t) => Zt(e, t, 2) }, { latexTrigger: ["^", "\\tripleprime"], kind: "postfix", parse: (e, t) => Zt(e, t, 3) }, { latexTrigger: "'", kind: "postfix", precedence: 810, parse: (e, t) => Zt(e, t, 1) }, { latexTrigger: "\\prime", kind: "postfix", precedence: 810, parse: (e, t) => Zt(e, t, 1) }, { latexTrigger: "\\doubleprime", kind: "postfix", precedence: 810, parse: (e, t) => Zt(e, t, 2) }, { latexTrigger: "\\tripleprime", kind: "postfix", precedence: 810, parse: (e, t) => Zt(e, t, 3) }, { latexTrigger: ["^", "<{>", "("], kind: "postfix", parse: (e, t, i) => {
          let r = V(t);
          if (!r || !e.getSymbolType(r).matches("function")) return null;
          e.addBoundary([")"]);
          let n = e.parseExpression(i);
          return !e.matchBoundary() || !e.match("<}>") ? null : ["Derivative", t, n];
        } }, { name: "InverseFunction", latexTrigger: "^{-1", kind: "postfix", parse: (e, t) => {
          let i = V(t);
          if (!i || !e.getSymbolType(i).matches("function")) return null;
          let r = 0;
          for (; !e.atEnd && !e.match("<}>"); ) if (e.match("'")) r++;
          else if (e.match("\\prime")) r++;
          else if (e.match("\\doubleprime")) r += 2;
          else if (e.match("\\tripleprime")) r += 3;
          else return null;
          return r === 1 ? ["Derivative", ["InverseFunction", t]] : r > 0 ? ["Derivative", ["InverseFunction", t], r] : ["InverseFunction", t];
        }, serialize: (e, t) => e.serialize(y(t, 1)) + "^{-1}" }, { name: "Derivative", serialize: (e, t) => {
          let i = J(y(t, 2)) ?? 1, r = e.serialize(y(t, 1));
          return i === 1 ? r + "^{\\prime}" : i === 2 ? r + "^{\\doubleprime}" : i === 3 ? r + "^{\\tripleprime}" : r + "^{(" + e.serialize(y(t, 2)) + ")}";
        } }, { kind: "environment", name: "Which", symbolTrigger: "cases", parse: _a, serialize: (e, t) => {
          let i = [], r = C(t);
          if (r.length > 0) for (let n = 0; n <= r.length - 2; n += 2) {
            let a = [];
            a.push(e.serialize(r[n + 1])), a.push(e.serialize(r[n])), i.push(a.join("&"));
          }
          return $(["\\begin{cases}", i.join("\\\\"), "\\end{cases}"]);
        } }, { kind: "environment", symbolTrigger: "dcases", parse: _a }, { kind: "environment", symbolTrigger: "rcases", parse: _a }];
        function Bt(e, t) {
          if (!e.match("<{>")) return "''";
          let i = [], r = "", n = null, a = () => {
            n !== null && r ? i.push(["Annotated", `'${r}'`, Do(n)]) : r && i.push(`'${r}'`), r = "", n = null;
          };
          for (; !e.atEnd && !e.match("<}>"); ) if (e.peek === "<{>") a(), i.push(Bt(e));
          else if (e.match("\\textbf")) a(), i.push(Bt(e, { fontWeight: "bold" }));
          else if (e.match("\\textmd")) a(), i.push(Bt(e, { fontStyle: "normal" }));
          else if (e.match("\\textup")) a(), i.push(Bt(e, { fontStyle: "normal" }));
          else if (e.match("\\textsl")) a(), i.push(Bt(e, { fontStyle: "italic" }));
          else if (e.match("\\textit")) a(), i.push(Bt(e, { fontStyle: "italic" }));
          else if (e.match("\\texttt")) a(), i.push(Bt(e, { fontFamily: "monospace" }));
          else if (e.match("\\textsf")) a(), i.push(Bt(e, { fontFamily: "sans-serif" }));
          else if (e.match("\\textcolor")) {
            let o = e.index, l = e.parseStringGroup(), u = e.parseExpression();
            l !== null && u !== null ? i.push(["Annotated", u, { dict: { color: l } }]) : (e.index = o, r += "\\textcolor");
          } else if (e.match("\\color")) {
            let o = e.parseStringGroup();
            o !== null && (a(), n = { color: o });
          } else if (e.match("<space>")) r += " ";
          else if (e.match("<$>")) {
            let o = e.index, l = e.parseExpression() ?? "Nothing";
            e.skipSpace(), e.match("<$>") ? i.push(l) : (r += "$", e.index = o);
          } else if (e.match("<$$>")) {
            let o = e.index, l = e.parseExpression() ?? "Nothing";
            e.skipSpace(), e.match("<$$>") ? i.push(l) : (r += "$$", e.index = o);
          } else {
            let o = e.parseChar() ?? e.nextToken();
            r += { "\\enskip": " ", "\\enspace": " ", "\\quad": " ", "\\qquad": "  ", "\\space": " ", "\\ ": " ", "\\;": " ", "\\,": " ", "\\:": " ", "\\!": "", "\\{": "{", "\\}": "}", "\\$": "$", "\\&": "&", "\\#": "#", "\\%": "%", "\\_": "_", "\\textbackslash": "\\", "\\textasciitilde": "~", "\\textasciicircum": "^", "\\textless": "<", "\\textgreater": ">", "\\textbar": "|", "\\textunderscore": "_", "\\textbraceleft": "{", "\\textbraceright": "}", "\\textasciigrave": "`", "\\textquotesingle": "'", "\\textquotedblleft": "“", "\\textquotedblright": "”", "\\textquotedbl": '"', "\\textquoteleft": "‘", "\\textquoteright": "’", "\\textbullet": "•", "\\textdagger": "†", "\\textdaggerdbl": "‡", "\\textsection": "§", "\\textparagraph": "¶", "\\textperiodcentered": "·", "\\textellipsis": "…", "\\textemdash": "—", "\\textendash": "–", "\\textregistered": "®", "\\texttrademark": "™", "\\textdegree": "°" }[o] ?? o;
          }
          a();
          let s;
          return i.length === 1 ? s = i[0] : i.every((o) => ae(o) !== null) ? s = "'" + i.map((o) => ae(o)).join() + "'" : s = ["Text", ...i], t ? ["Annotated", s, Do(t)] : s;
        }
        function Vp(e, t) {
          return t === null ? "" : $(da(t, (i) => {
            let r = ae(i);
            return r === null ? e.serialize(i) : r === "<{>" ? "{" : r === "<}>" ? "}" : r === "<$>" ? "$" : r === "<$$>" ? "$$" : r === "<space>" ? " " : r;
          }));
        }
        function Bp(e) {
          return e === null ? "" : e.replace(/[{}\[\]\\:\-\$%]/g, (t) => ({ "{": "\\lbrace ", "}": "\\rbrace ", "[": "\\lbrack ", "]": "\\rbrack ", ":": "\\colon ", "\\": "\\backslash " })[t] ?? "\\" + t);
        }
        function Zp(e, t) {
          let i = y(t, 2);
          return i ? T(i) === "LatexString" ? ae(y(i, 1)) ?? "" : T(i) === "Hold" ? e.serialize(y(i, 1)) : e.serialize(i) : "";
        }
        function Zt(e, t, i) {
          let r = T(t);
          if (r === "Derivative" || r === "Prime") {
            let a = J(y(t, 2)) ?? 1;
            return [r, re(y(t, 1)), a + i];
          }
          let n = V(t);
          return n && e.getSymbolType(n).matches("function") || T(t) ? i === 1 ? ["Derivative", t] : ["Derivative", t, i] : i === 1 ? ["Prime", re(t)] : ["Prime", re(t), i];
        }
        function Gp(e, t) {
          if (xe(t)) return ["Delimiter"];
          let i = T(t);
          if (i === "Delimiter" && y(t, 2) !== null) {
            let r = ae(y(t, 2));
            if ((r == null ? void 0 : r.length) === 1) return ["Delimiter", y(t, 1) ?? "Nothing", { str: `(${r})` }];
          }
          return i === "Matrix" && (ae(y(t, 2)) ?? "..") === ".." ? ["Matrix", y(t, 1)] : ["Delimiter", t];
        }
        function Jo(e, t) {
          if (xe(t)) return ["List"];
          let i = T(t);
          if (i === "Range" || i === "Linspace") return t;
          if (i === "Sequence") return ["List", ...C(t)];
          if (i === "Delimiter") {
            let r = ae(y(t, 2)) ?? "...";
            if (r === ";" || r === ".;.") return ["List", ...(C(y(t, 1)) ?? []).map((n) => Jo(e, n))];
            if (r === "," || r === ".,.") return t = y(t, 1), T(t) === "Sequence" ? ["List", ...C(t)] : ["List", t ?? "Nothing"];
          }
          return ["List", t];
        }
        function jp(e, t) {
          return ge(t) > 1 && C(t).every((i) => {
            let r = T(i);
            return cn(r) || Li(r);
          }) ? $(["\\begin{cases}", $t("\\\\")(e, t), "\\end{cases}"]) : $(["\\bigl\\lbrack", $t(", ")(e, t), "\\bigr\\rbrack"]);
        }
        function Up(e, t) {
          if (t === null) return null;
          let i = e.parseExpression({ minPrec: 270 });
          if (i === null) return null;
          if (T(i) === "Range") {
            let r = y(i, 1), n = y(i, 2);
            return r && n ? ["Range", t, n, ["Subtract", r, t]] : null;
          }
          return ["Range", t, i];
        }
        var fn = { "(": "(", ")": ")", "[": "\\lbrack", "]": "\\rbrack", "⟦": "\\llbrack", "⟧": "\\rrbrack", "{": "\\lbrace", "}": "\\rbrace", "<": "\\langle", ">": "\\rangle", "‖": "\\Vert", "\\": "\\backslash", "⌈": "\\lceil", "⌉": "\\rceil", "⌊": "\\lfloor", "⌋": "\\rfloor", "⌜": "\\ulcorner", "⌝": "\\urcorner", "⌞": "\\llcorner", "⌟": "\\lrcorner", "⎰": "\\lmoustache", "⎱": "\\rmoustache" };
        function pn(e, t) {
          if (T(t) === "InvisibleOperator" && ge(t) === 2 && T(y(t, 2)) === "Delimiter") {
            let n = V(y(t, 1));
            if (!n) return null;
            let a = e.parseExpression({ minPrec: 0 });
            if (a === null) return null;
            let s = y(y(t, 2), 1), o = [];
            return T(s) === "Sequence" ? o = [...C(s)] : s && (o = [s]), ["Assign", n, ["Function", a, ...o ?? []]];
          }
          if (T(t) === "Subscript" && V(y(t, 1))) {
            let n = V(y(t, 1));
            if (!n) return null;
            let a = e.parseExpression({ minPrec: 0 });
            if (a === null) return null;
            let s = y(t, 2);
            return ae(s) !== null ? ["Assign", t, a] : V(s) ? ["Assign", n, ["Function", a, s]] : ["Assign", t, a];
          }
          let i = T(t);
          if (i) {
            let n = C(t), a = e.parseExpression({ minPrec: 0 });
            return a === null ? null : ["Assign", i, ["Function", a, ...n]];
          }
          if (!V(t)) return null;
          let r = e.parseExpression({ minPrec: 0 });
          return r === null ? null : ["Assign", t, r];
        }
        function _a(e) {
          let t = e.parseTabular();
          if (!t) return ["List"];
          if (t.every((r) => {
            if (r.length !== 1) return !1;
            let n = T(r[0]);
            return Li(n) || cn(n);
          })) return ["List", ...t.map((r) => r[0])];
          let i = [];
          for (let r of t) if (r.length === 1) i.push("True"), i.push(r[0]);
          else if (r.length === 2) {
            let n = ae(r[1]);
            i.push(n ? "True" : Mo(r[1]) ?? "True"), i.push(r[0]);
          }
          return ["Which", ...i];
        }
        function wa(...e) {
          return (t, i) => {
            if (!V(i) && T(i) !== "List") return null;
            let r = null;
            return e.length === 0 && (r = t.parseGroup()), r ?? (r = t.parseExpression({ minPrec: 0 })), r === null || e.length > 0 && !t.matchAll(e) || ae(r) !== null ? null : (T(r) === "Delimiter" && (r = y(r, 1) ?? "Nothing"), T(r) === "Sequence" ? ["At", i, ...C(r)] : ["At", i, r]);
          };
        }
        var Wp = [{ name: "Matrix", serialize: (e, t) => {
          let i = C(y(t, 1));
          return Qo(e, i, ae(y(t, 2)), ae(y(t, 3)));
        } }, { name: "Vector", serialize: (e, t) => {
          let i = C(t);
          return Qo(e, i.map((r) => ["List", r]), ae(y(t, 2)), ae(y(t, 3)));
        } }, { kind: "environment", symbolTrigger: "pmatrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: "()" }, { str: t }] : [i, r];
        } }, { kind: "environment", symbolTrigger: "bmatrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: "[]" }, { str: t }] : [i, r, { str: "[]" }];
        } }, { kind: "environment", symbolTrigger: "Bmatrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: "{}" }, { str: t }] : [i, r, { str: "{}" }];
        } }, { kind: "environment", symbolTrigger: "vmatrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: "||" }, { str: t }] : [i, r, { str: "||" }];
        } }, { kind: "environment", symbolTrigger: "Vmatrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: "‖‖" }, { str: t }] : [i, r, { str: "‖‖" }];
        } }, { kind: "environment", symbolTrigger: "smallmatrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: "()" }, { str: t }] : [i, r];
        } }, { kind: "environment", symbolTrigger: "array", parse: (e) => {
          let t = jt(e, !1), [i, r] = Gt(e);
          return t ? [i, r, { str: ".." }, { str: t }] : [i, r, { str: ".." }];
        } }, { kind: "environment", symbolTrigger: "matrix", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: ".." }, { str: t }] : [i, r, { str: ".." }];
        } }, { kind: "environment", symbolTrigger: "matrix*", parse: (e) => {
          let t = jt(e), [i, r] = Gt(e);
          return t ? [i, r, { str: ".." }, { str: t }] : [i, r, { str: ".." }];
        } }, { name: "ConjugateTranspose", kind: "postfix", latexTrigger: ["^", "\\star"] }, { kind: "postfix", latexTrigger: ["^", "\\H"], parse: "ConjugateTranspose" }, { kind: "postfix", latexTrigger: ["^", "\\dagger"], parse: (e, t) => ["ConjugateTranspose", t] }, { kind: "postfix", latexTrigger: ["^", "\\ast"], parse: (e, t) => ["ConjugateTranspose", t] }, { kind: "postfix", latexTrigger: ["^", "\\top"], parse: (e, t) => ["Transpose", t] }, { kind: "postfix", latexTrigger: ["^", "\\intercal"], parse: (e, t) => ["Transpose", t] }, { name: "Transpose", kind: "postfix", latexTrigger: ["^", "T"] }, { name: "PseudoInverse", kind: "postfix", latexTrigger: ["^", "+"] }, { name: "Trace", kind: "function", symbolTrigger: "tr" }, { name: "Determinant", kind: "function", symbolTrigger: "det" }];
        function Gt(e) {
          let t = e.parseTabular();
          return t ? ["Matrix", ["List", ...t.map((i) => ["List", ...i])]] : ["", null];
        }
        function jt(e, t = !0) {
          var n;
          let i = (n = e.parseStringGroup(t)) == null ? void 0 : n.trim();
          if (!i) return "";
          let r = "";
          for (let a of i) a === "c" && (r += "="), a === "l" && (r += "<"), a === "r" && (r += ">"), a === "|" && (r += "|"), a === ":" && (r += ":");
          return r;
        }
        function Qo(e, t, i, r) {
          i ?? (i = "()");
          let [n, a] = ["", ""];
          typeof i == "string" && i.length === 2 && ([n, a] = i);
          let s = "";
          if (r) for (let c of r) c === "<" ? s += "l" : c === ">" ? s += "r" : c === "=" ? s += "c" : c === "|" ? s += "|" : c === ":" && (s += ":");
          let o = [];
          for (let c of t ?? []) {
            let f = [];
            for (let p of C(c)) f.push(e.serialize(p));
            o.push(f.join(" & "));
          }
          let l = o.join(`\\\\
`), u = s.length > 0 ? `[${s}]` : "";
          return $(n === "(" && a === ")" ? ["\\begin{pmatrix}", u, l, "\\end{pmatrix}"] : n === "[" && a === "]" ? ["\\begin{bmatrix}", u, l, "\\end{bmatrix}"] : n === "{" && a === "}" ? ["\\begin{Bmatrix}", u, l, "\\end{Bmatrix}"] : n === "|" && a === "|" ? ["\\begin{vmatrix}", u, l, "\\end{vmatrix}"] : n === "‖" && a === "‖" ? ["\\begin{Vmatrix}", u, l, "\\end{Vmatrix}"] : n === "{" && a === "." ? ["\\begin{dcases}", u, l, "\\end{dcases}"] : n === "." && a === "}" ? ["\\begin{rcases}", u, l, "\\end{rcases}"] : s || n !== "." || a !== "." ? ["\\left", fn[n] ?? n, "\\begin{array}", `{${s}}`, l, "\\end{array}", "\\right", fn[a] ?? a] : ["\\begin{matrix}", l, "\\end{matrix}"]);
        }
        var Hp = [{ name: "True", kind: "symbol", latexTrigger: ["\\top"] }, { kind: "symbol", latexTrigger: "\\mathrm{True}", parse: "True" }, { kind: "symbol", latexTrigger: "\\operatorname{True}", parse: "True" }, { kind: "symbol", latexTrigger: "\\mathsf{T}", parse: "True" }, { name: "False", kind: "symbol", latexTrigger: ["\\bot"] }, { kind: "symbol", latexTrigger: "\\operatorname{False}", parse: "False" }, { kind: "symbol", latexTrigger: "\\mathsf{F}", parse: "False" }, { name: "And", kind: "infix", latexTrigger: ["\\land"], precedence: 317 }, { kind: "infix", latexTrigger: ["\\wedge"], parse: "And", precedence: 317 }, { kind: "infix", latexTrigger: "\\&", parse: "And", precedence: 317 }, { kind: "infix", latexTrigger: "\\operatorname{and}", parse: "And", precedence: 317 }, { name: "Or", kind: "infix", latexTrigger: ["\\lor"], precedence: 310 }, { kind: "infix", latexTrigger: ["\\vee"], parse: "Or", precedence: 310 }, { kind: "infix", latexTrigger: "\\parallel", parse: "Or", precedence: 310 }, { kind: "infix", latexTrigger: "\\operatorname{or}", parse: "Or", precedence: 310 }, { name: "Xor", kind: "infix", latexTrigger: ["\\veebar"], precedence: 315 }, { name: "Not", kind: "prefix", latexTrigger: ["\\lnot"], precedence: 880 }, { kind: "prefix", latexTrigger: ["\\neg"], parse: "Not", precedence: 880 }, { name: "Nand", kind: "infix", latexTrigger: ["\\barwedge"], precedence: 315 }, { name: "Nor", kind: "infix", latexTrigger: ["⊽"], precedence: 315 }, { kind: "function", symbolTrigger: "and", parse: "And" }, { kind: "function", symbolTrigger: "or", parse: "Or" }, { kind: "function", symbolTrigger: "not", parse: "Not" }, { name: "Implies", kind: "infix", precedence: 220, associativity: "right", latexTrigger: ["\\implies"], serialize: "\\implies" }, { latexTrigger: ["\\Rightarrow"], kind: "infix", precedence: 220, associativity: "right", parse: "Implies" }, { name: "Equivalent", latexTrigger: ["\\iff"], kind: "infix", associativity: "right", precedence: 219 }, { latexTrigger: ["\\Leftrightarrow"], kind: "infix", associativity: "right", precedence: 219, parse: "Equivalent" }, { latexTrigger: ["\\equiv"], kind: "infix", associativity: "right", precedence: 219, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: 219 }), n = e.index, a = e.parseExpression({ ...i, minPrec: 219 });
          return a !== null && T(a) === "Mod" ? ["Congruent", t, r, re(y(a, 1))] : (e.index = n, ["Equivalent", t, re(r)]);
        } }, { name: "Proves", kind: "infix", latexTrigger: ["\\vdash"], precedence: 220, associativity: "right", serialize: "\\vdash" }, { name: "Entails", kind: "infix", latexTrigger: ["\\vDash"], precedence: 220, associativity: "right", serialize: "\\vDash" }, { name: "Satisfies", kind: "infix", latexTrigger: ["\\models"], precedence: 220, associativity: "right", serialize: "\\models" }, { name: "ForAll", kind: "prefix", latexTrigger: ["\\forall"], precedence: 200, serialize: "\\forall", parse: gr("ForAll") }, { name: "Exists", kind: "prefix", latexTrigger: ["\\exists"], precedence: 200, serialize: "\\exists", parse: gr("Exists") }, { name: "ExistsUnique", kind: "prefix", latexTrigger: ["\\exists", "!"], precedence: 200, serialize: "\\exists!", parse: gr("ExistsUnique") }, { name: "NotForAll", kind: "prefix", latexTrigger: ["\\lnot", "\\forall"], precedence: 200, serialize: "\\lnot\\forall", parse: gr("NotForAll") }, { name: "NotExists", kind: "prefix", latexTrigger: ["\\lnot", "\\exists"], precedence: 200, serialize: "\\lnot\\exists", parse: gr("NotExists") }, { name: "KroneckerDelta", kind: "prefix", latexTrigger: ["\\delta", "_"], precedence: 200, serialize: (e, t) => {
          let i = C(t);
          return i.length === 0 ? "\\delta" : i.every((r) => V(r)) ? `\\delta_{${i.map((r) => e.serialize(r)).join("")}}` : `\\delta_{${i.map((r) => e.serialize(r)).join(", ")}}`;
        }, parse: (e) => {
          let t = e.parseGroup();
          if (t === null) {
            let r = e.parseToken();
            return r ? ["KroneckerDelta", r] : null;
          }
          let i = cr(t);
          return i && i.length <= 2 ? ["KroneckerDelta", ...i] : T(t) === "InvisibleOperator" ? ["KroneckerDelta", ...C(t)] : t !== null ? ["KroneckerDelta", t] : null;
        } }, { name: "Boole", kind: "matchfix", openTrigger: "[", closeTrigger: "]", parse: (e, t) => {
          let i = T(t);
          return !i || !un.some((r) => r.name === i) ? null : ["Boole", t];
        } }, { kind: "matchfix", openTrigger: "\\llbracket", closeTrigger: "\\rrbracket", parse: (e, t) => {
          let i = T(t);
          return !i || !un.some((r) => r.name === i) ? null : ["Boole", t];
        } }];
        function gr(e) {
          return (t, i) => {
            let r = t.index, n = t.parseSymbol(i);
            if (n) {
              if (t.skipSpace(), t.match(",") || t.match("\\mid") || t.match(".") || t.match(":") || t.match("\\colon")) {
                let o = t.parseExpression(i);
                return [e, n, re(o)];
              }
              let s = t.parseEnclosure();
              if (s) return [e, n, re(s)];
            }
            t.index = r;
            let a = t.parseExpression(i);
            if (a === null) return null;
            if (t.skipSpace(), t.matchAny([",", "\\mid", ":", "\\colon"])) {
              let s = t.parseExpression(i);
              return [e, a, re(s)];
            }
            if (t.match("(")) {
              let s = t.parseExpression(i);
              return t.match(")") ? [e, a, re(s)] : null;
            }
            return null;
          };
        }
        function it(e) {
          return (t) => {
            let i = t.parseGroup();
            return i === null ? [e] : [e, i];
          };
        }
        var Jp = [{ name: "Overscript", latexTrigger: ["\\overset"], kind: "infix", precedence: 700 }, { name: "Underscript", latexTrigger: ["\\underset"], kind: "infix", precedence: 700 }, { name: "Increment", latexTrigger: ["+", "+"], kind: "postfix", precedence: 880, parse: (e, t) => V(t) === null ? null : ["Decrement", t] }, { name: "Decrement", latexTrigger: ["-", "-"], kind: "postfix", precedence: 880, parse: (e, t) => V(t) === null ? null : ["Decrement", t] }, { name: "PreIncrement", latexTrigger: ["+", "+"], kind: "prefix", precedence: 880, parse: (e, t) => {
          let i = e.parseExpression(t);
          return V(i) === null ? null : ["PreIncrement", i];
        } }, { name: "PreDecrement", latexTrigger: ["-", "-"], kind: "prefix", precedence: 880, parse: (e, t) => {
          let i = e.parseExpression(t);
          return V(i) === null ? null : ["PreDecrement", i];
        } }, { name: "Ring", latexTrigger: ["\\circ"], kind: "infix", precedence: 265 }, { name: "StringJoin", latexTrigger: ["\\lt", "\\gt"], kind: "infix", precedence: 780 }, { name: "Starstar", latexTrigger: ["\\star", "\\star"], kind: "infix", precedence: 780 }, { name: "PartialDerivative", latexTrigger: ["\\partial"], kind: "prefix", parse: (e) => {
          let t = !1, i = "Nothing", r = "Nothing";
          for (; !t; ) e.skipSpace(), e.match("_") ? r = e.parseGroup() ?? e.parseToken() : e.match("^") ? i = e.parseGroup() ?? e.parseToken() : t = !0;
          let n = cr(r);
          if (n && (r = ["List", ...n]), r === null || i === null) return null;
          let a = e.parseGroup() ?? "Nothing";
          if (!xe(a)) {
            let s = e.parseArguments() ?? ["Nothing"];
            a = [a, ...s];
          }
          return ["PartialDerivative", a, r, i];
        }, serialize: (e, t) => {
          let i = "\\partial", r = y(t, 1), n = y(t, 2), a = y(t, 3);
          return n !== null && n !== "Nothing" && (T(n) === "List" ? i += "_{" + e.serialize(["Sequence", ...C(n)]) + "}" : i += "_{" + e.serialize(n) + "}"), a !== null && a !== "Nothing" && (i += "^{" + e.serialize(a) + "}"), r !== null && r !== "Nothing" && (i += e.serialize(r)), i;
        }, precedence: 740 }, { name: "OverBar", latexTrigger: ["\\overline"], parse: it("OverBar") }, { name: "UnderBar", latexTrigger: ["\\underline"], parse: it("UnderBar") }, { name: "OverVector", latexTrigger: ["\\vec"], parse: it("OverVector") }, { name: "OverTilde", latexTrigger: ["\\tilde"], parse: it("OverTilde") }, { name: "OverHat", latexTrigger: ["\\hat"], parse: it("OverHat") }, { name: "OverRightArrow", latexTrigger: ["\\overrightarrow"], parse: it("OverRightArrow") }, { name: "OverLeftArrow", latexTrigger: ["\\overleftarrow"], parse: it("OverLeftArrow") }, { name: "OverRightDoubleArrow", latexTrigger: ["\\Overrightarrow"], parse: it("OverRightDoubleArrow") }, { name: "OverLeftHarpoon", latexTrigger: ["\\overleftharpoon"], parse: it("OverLeftHarpoon") }, { name: "OverRightHarpoon", latexTrigger: ["\\overrightharpoon"], parse: it("OverRightHarpoon") }, { name: "OverLeftRightArrow", latexTrigger: ["\\overleftrightarrow"], parse: it("OverLeftRightArrow") }, { name: "OverBrace", latexTrigger: ["\\overbrace"], parse: it("OverBrace") }, { name: "OverLineSegment", latexTrigger: ["\\overlinesegment"], parse: it("OverLineSegment") }, { name: "OverGroup", latexTrigger: ["\\overgroup"], parse: it("OverGroup") }, { latexTrigger: ["\\textcolor"], parse: (e) => {
          let t = e.index, i = e.parseStringGroup(), r = e.parseGroup();
          return i !== null ? r !== null ? ["Annotated", r, { dict: { color: i } }] : "Nothing" : (e.index = t, "Nothing");
        } }, { latexTrigger: ["\\displaystyle"], parse: () => "Nothing" }, { latexTrigger: ["\\textstyle"], parse: () => "Nothing" }, { latexTrigger: ["\\scriptstyle"], parse: () => "Nothing" }, { latexTrigger: ["\\scriptscriptstyle"], parse: () => "Nothing" }, { latexTrigger: ["\\tiny"], parse: () => "Nothing" }, { latexTrigger: ["\\scriptsize"], parse: () => "Nothing" }, { latexTrigger: ["\\footnotesize"], parse: () => "Nothing" }, { latexTrigger: ["\\small"], parse: () => "Nothing" }, { latexTrigger: ["\\normalsize"], parse: () => "Nothing" }, { latexTrigger: ["\\large"], parse: () => "Nothing" }, { latexTrigger: ["\\Large"], parse: () => "Nothing" }, { latexTrigger: ["\\LARGE"], parse: () => "Nothing" }, { latexTrigger: ["\\huge"], parse: () => "Nothing" }, { latexTrigger: ["\\Huge"], parse: () => "Nothing" }, { name: "Annotated", serialize: (e, t) => {
          let i = e.serialize(y(t, 1)), r = qo(y(t, 2));
          if (r === null) return i;
          ae(r.dict.mathStyle) === "normal" ? i = $(["{\\displaystyle", i, "}"]) : ae(r.dict.mathStyle) === "compact" && (i = $(["{\\textstyle", i, "}"]));
          let n = J(r.dict.size);
          return n !== null && n >= 1 && n <= 10 && (i = $(["{", { 1: "\\tiny", 2: "\\scriptsize", 3: "\\footnotesize", 4: "\\small", 5: "\\normalsize", 6: "\\large", 7: "\\Large", 8: "\\LARGE", 9: "\\huge", 10: "\\Huge" }[n], i, "}"])), i;
        } }, { latexTrigger: ["\\!"], parse: () => ["HorizontalSpacing", -3] }, { latexTrigger: ["\\ "], parse: () => ["HorizontalSpacing", 6] }, { latexTrigger: ["\\:"], parse: () => ["HorizontalSpacing", 4] }, { latexTrigger: ["\\enskip"], parse: () => ["HorizontalSpacing", 9] }, { latexTrigger: ["\\quad"], parse: () => ["HorizontalSpacing", 18] }, { latexTrigger: ["\\qquad"], parse: () => ["HorizontalSpacing", 36] }, { latexTrigger: ["\\,"], parse: () => ["HorizontalSpacing", 3] }, { latexTrigger: ["\\;"], parse: () => ["HorizontalSpacing", 5] }, { latexTrigger: ["\\enspace"], parse: () => ["HorizontalSpacing", 9] }, { latexTrigger: ["\\phantom"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\vphantom"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\hphantom"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\placeholder"], parse: (e) => (e.parseOptionalGroup(), e.parseGroup() ?? "Nothing") }, { latexTrigger: ["\\smash"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\strut"], parse: (e) => "Nothing" }, { latexTrigger: ["\\mathstrut"], parse: (e) => "Nothing" }, { name: "HorizontalSpacing", serialize: (e, t) => {
          if (y(t, 2) !== null) return e.serialize(y(t, 1));
          let i = J(y(t, 1));
          return i === null ? "" : { "-3": "\\!", 6: "\\ ", 3: "\\,", 4: "\\:", 5: "\\;", 9: "\\enspace", 18: "\\quad", 36: "\\qquad" }[i] ?? "";
        } }];
        function L(e) {
          return (t, i) => {
            let r = { "\\arcsin": "Arcsin", "\\arccos": "Arccos", "\\arctan": "Arctan", "\\arctg": "Arctan", "\\arcctg": "Arccot", "\\arcsec": "Arcsec", "\\arccsc": "Arccsc", "\\arsinh": "Arsinh", "\\arcosh": "Arccosh", "\\arccosh": "Arccosh", "\\artanh": "Arctanh", "\\arctanh": "Arctanh", "\\arsech": "Arcsech", "\\arcsech": "Arcsech", "\\arcsch": "Arccsch", "\\arccsch": "Arccsch", "\\ch": "Cosh", "\\cos": "Cos", "\\cosh": "Csch", "\\cosec": "Csc", "\\cot": "Cot", "\\cotg": "Cot", "\\ctg": "Cot", "\\csc": "Csc", "\\csch": "Csch", "\\coth": "Coth", "\\cth": "Coth", "\\sec": "Sec", "\\sech": "Sech", "\\sin": "Sin", "\\sinh": "Sinh", "\\sh": "Sinh", "\\tan": "Tan", "\\tg": "Tan", "\\tanh": "Tanh", "\\th": "Tanh" }, n = r[e ?? ""] ?? e ?? "";
            if (t.atTerminator(i)) return n;
            let a = n;
            do {
              let u = t.parsePostfixOperator(a, i);
              if (u === null) break;
              a = u;
            } while (!0);
            t.skipSpace();
            let s = null;
            t.match("^") && (s = t.parseGroup() ?? t.parseToken()), t.skipSpace();
            let o = t.parseArguments("implicit", { minPrec: yt, condition: (u) => {
              var c;
              return r[u.peek] || (((c = i == null ? void 0 : i.condition) == null ? void 0 : c.call(i, u)) ?? !1);
            } }), l = o === null ? a : typeof a == "string" ? [a, ...o] : ["Apply", a, ...o];
            return s === null ? l : ["Power", l, s];
          };
        }
        var Qp = [{ name: "Arcsin", latexTrigger: ["\\arcsin"], parse: L("Arcsin") }, { name: "Arccos", latexTrigger: ["\\arccos"], parse: L("Arccos") }, { name: "Arctan", latexTrigger: ["\\arctan"], parse: L("Arctan") }, { latexTrigger: ["\\arctg"], parse: L("Arctan") }, { symbolTrigger: "arctg", parse: L("Arctan") }, { name: "Arccot", symbolTrigger: "arcctg", parse: L("Arccot") }, { latexTrigger: ["\\arcctg"], parse: L("Arccot") }, { name: "Arccoth", symbolTrigger: "arccoth", parse: L("Arccoth") }, { symbolTrigger: "arcoth", parse: L("Arccoth") }, { symbolTrigger: "arccoth", parse: L("Arccoth") }, { latexTrigger: ["\\arccoth"], parse: L("Arccoth") }, { name: "Arcsec", symbolTrigger: "arcsec", parse: L("Arcsec") }, { latexTrigger: ["\\arcsec"], parse: L("Arcsec") }, { name: "Arccsc", symbolTrigger: "arccsc", parse: L("Arccsc") }, { latexTrigger: ["\\arccsc"], parse: L("Arccsc") }, { name: "Arcsinh", symbolTrigger: "arcsinh", parse: L("Arcsinh") }, { latexTrigger: ["\\arsinh"], parse: L("Arcsinh") }, { latexTrigger: ["\\arcsinh"], parse: L("Arcsinh") }, { name: "Arccosh", symbolTrigger: "arccosh", parse: L("Arccosh") }, { latexTrigger: "\\arccosh", parse: L("Arccosh") }, { latexTrigger: "\\arcosh", parse: L("Arccosh") }, { symbolTrigger: "arcosh", parse: L("Arccosh") }, { name: "Arctanh", symbolTrigger: "arctanh", parse: L("Arctanh") }, { symbolTrigger: "artanh", parse: L("Arctanh") }, { latexTrigger: "\\artanh", parse: L("Arctanh") }, { latexTrigger: ["\\arctanh"], parse: L("Arctanh") }, { symbolTrigger: "artanh", parse: L("Arctanh") }, { name: "Arcsech", symbolTrigger: "arcsech", parse: L("Arcsech") }, { latexTrigger: ["\\arcsech"], parse: L("Arcsech") }, { latexTrigger: ["\\arsech"], parse: L("Arcsech") }, { name: "Arccsch", symbolTrigger: "arccsch", parse: L("Arccsch") }, { latexTrigger: ["\\arccsch"], parse: L("Arccsch") }, { latexTrigger: ["\\arcsch"], parse: L("Arccsch") }, { name: "Cosec", symbolTrigger: "cosec", parse: L("Cosec") }, { latexTrigger: ["\\cosec"], parse: L("Cosec") }, { name: "Cosh", latexTrigger: ["\\cosh"], parse: L("Cosh") }, { latexTrigger: ["\\ch"], parse: L("Cosh") }, { name: "Cot", latexTrigger: ["\\cot"], parse: L("Cot") }, { latexTrigger: ["\\cotg"], parse: L("Cot") }, { latexTrigger: ["\\ctg"], parse: L("Cot") }, { name: "Csc", latexTrigger: ["\\csc"], parse: L("Csc") }, { name: "Csch", latexTrigger: ["\\csch"], parse: L("Csch") }, { name: "Coth", latexTrigger: ["\\coth"], parse: L("Coth") }, { latexTrigger: ["\\cth"], parse: L("Coth") }, { symbolTrigger: "cth", parse: L("Coth") }, { latexTrigger: ["\\coth"], parse: L("Coth") }, { name: "Sec", latexTrigger: ["\\sec"], parse: L("Sec") }, { name: "Sech", symbolTrigger: "sech", parse: L("Sech") }, { latexTrigger: ["\\sech"], parse: L("Sech") }, { name: "Sinh", latexTrigger: ["\\sinh"], parse: L("Sinh") }, { latexTrigger: ["\\sh"], parse: L("Sinh") }, { name: "Tan", latexTrigger: ["\\tan"], parse: L("Tan") }, { latexTrigger: ["\\tg"], parse: L("Tan") }, { name: "Tanh", latexTrigger: ["\\tanh"], parse: L("Tanh") }, { latexTrigger: ["\\th"], parse: L("Tanh") }, { name: "Cos", latexTrigger: ["\\cos"], parse: L("Cos") }, { name: "Sin", latexTrigger: ["\\sin"], parse: L("Sin") }], Yp = [{ name: "AlgebraicNumbers", latexTrigger: "\\overline\\Q" }, { latexTrigger: "\\bar\\Q", parse: "AlgebraicNumbers" }, { name: "ComplexNumbers", latexTrigger: ["\\C"] }, { latexTrigger: "\\mathbb{C}", parse: "ComplexNumbers" }, { name: "ImaginaryNumbers", latexTrigger: ["\\imaginaryI", "\\R"] }, { name: "EmptySet", latexTrigger: ["\\emptyset"] }, { latexTrigger: ["\\varnothing"], parse: "EmptySet" }, { name: "Integers", latexTrigger: ["\\Z"] }, { latexTrigger: "\\mathbb{Z}", parse: "Integers" }, { name: "RationalNumbers", latexTrigger: ["\\Q"] }, { latexTrigger: "\\mathbb{Q}", parse: "RationalNumbers" }, { name: "RealNumbers", latexTrigger: ["\\R"] }, { latexTrigger: "\\mathbb{R}", parse: "RealNumbers" }, { name: "TranscendentalNumbers", latexTrigger: "\\R-\\bar\\Q" }, { latexTrigger: "\\R\\backslash\\bar\\Q", parse: "TranscendentalNumbers" }, { name: "NegativeNumbers", latexTrigger: "\\R_{<0}" }, { latexTrigger: "\\R^-", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{-}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^-", parse: "NegativeNumbers" }, { latexTrigger: "\\R_-", parse: "NegativeNumbers" }, { latexTrigger: "\\R_{-}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{\\lt}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{<}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{\\lt0}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{<0}", parse: "NegativeNumbers" }, { name: "NonPositiveNumbers", latexTrigger: "\\R_{\\le0}" }, { latexTrigger: "\\R^{\\leq0}", parse: "NonPositiveNumbers" }, { latexTrigger: "\\R^{-0}", parse: "NonPositiveNumbers" }, { latexTrigger: "\\R^{\\leq}", parse: "NonPositiveNumbers" }, { latexTrigger: "\\R^{0-}", parse: "NonPositiveNumbers" }, { name: "PositiveNumbers", latexTrigger: "\\R_{>0}" }, { latexTrigger: "\\R^+", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{+}", parse: "PositiveNumbers" }, { latexTrigger: "\\R_+", parse: "PositiveNumbers" }, { latexTrigger: "\\R_{+}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{\\gt}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{\\gt 0}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{>}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{>0}", parse: "PositiveNumbers" }, { name: "NonNegativeNumbers", latexTrigger: "\\R_{\\geq0}" }, { latexTrigger: "\\R^{0+}", parse: "NonNegativeNumbers" }, { latexTrigger: "\\R^{\\geq}", parse: "NonNegativeNumbers" }, { name: "ExtendedRealNumbers", latexTrigger: "\\overline\\R" }, { latexTrigger: "\\bar\\R", parse: "ExtendedRealNumbers" }, { name: "NegativeIntegers", latexTrigger: "\\Z_{<0}" }, { latexTrigger: "\\Z_{\\lt0}", parse: "NegativeIntegers" }, { latexTrigger: "\\Z^-", parse: "NegativeIntegers" }, { latexTrigger: "\\Z^{-}", parse: "NegativeIntegers" }, { latexTrigger: "\\Z_-", parse: "NegativeIntegers" }, { latexTrigger: "\\Z_{-}", parse: "NegativeIntegers" }, { latexTrigger: "\\Z^{\\lt}", parse: "NegativeIntegers" }, { name: "NonPositiveIntegers", latexTrigger: "\\Z_{\\le0}" }, { latexTrigger: "\\Z_{\\leq0}", parse: "NonPositiveIntegers" }, { latexTrigger: "\\Z_{<0}", parse: "NonPositiveIntegers" }, { name: "PositiveIntegers", latexTrigger: "\\N^*" }, { latexTrigger: "\\Z_{>0}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z_{\\gt0}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z^{+}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z_+", parse: "PositiveIntegers" }, { latexTrigger: "\\Z_{+}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z^{\\gt}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z^{\\gt0}", parse: "PositiveIntegers" }, { latexTrigger: "\\N^+", parse: "PositiveIntegers" }, { latexTrigger: "\\N^{+}", parse: "PositiveIntegers" }, { latexTrigger: "\\N^*", parse: "PositiveIntegers" }, { latexTrigger: "\\N^{*}", parse: "PositiveIntegers" }, { latexTrigger: "\\N^\\star", parse: "PositiveIntegers" }, { latexTrigger: "\\N^{\\star}", parse: "PositiveIntegers" }, { latexTrigger: "\\N_1", parse: "PositiveIntegers" }, { latexTrigger: "\\N_{1}", parse: "PositiveIntegers" }, { name: "NonNegativeIntegers", latexTrigger: ["\\N"] }, { latexTrigger: "\\Z^{+0}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\Z^{\\geq}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\Z^{\\geq0}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\Z^{0+}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\mathbb{N}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\N_0", parse: "NonNegativeIntegers" }, { latexTrigger: "\\N_{0}", parse: "NonNegativeIntegers" }, { name: "ExtendedIntegers", latexTrigger: "\\overline\\Z" }, { latexTrigger: "\\bar\\Z", parse: "ExtendedIntegers" }, { name: "ExtendedRationalNumbers", latexTrigger: "\\overline\\Q" }, { latexTrigger: "\\bar\\Q", parse: "ExtendedRationalNumbers" }, { name: "ExtendedComplexNumbers", latexTrigger: "\\overline\\C" }, { latexTrigger: "\\bar\\C", parse: "ExtendedComplexNumbers" }, { latexTrigger: ["^", "\\complement"], kind: "postfix", parse: (e, t) => ["Complement", t] }, { name: "Complement", latexTrigger: ["^", "<{>", "\\complement", "<}>"], kind: "postfix" }, { name: "Intersection", latexTrigger: ["\\cap"], kind: "infix", precedence: 350 }, { name: "Interval", serialize: Yo }, { name: "Multiple", serialize: Yo }, { name: "Union", latexTrigger: ["\\cup"], kind: "infix", precedence: 350 }, { name: "Set", kind: "matchfix", openTrigger: "{", closeTrigger: "}", parse: (e, t) => xe(t) ? "EmptySet" : (T(t) == "Delimiter" && ae(y(t, 2)) === "," && (t = y(t, 1)), T(t) !== "Sequence" ? ["Set", t] : ["Set", ...C(t)]), serialize: (e, t) => $(["\\lbrace", C(t).map((i) => e.serialize(i)).join(", "), "\\rbrace"]) }, { name: "SetMinus", latexTrigger: ["\\setminus"], kind: "infix", precedence: 650 }, { name: "SymmetricDifference", latexTrigger: ["\\triangle"], kind: "infix", precedence: X }, { latexTrigger: ["\\ni"], kind: "infix", associativity: "none", precedence: 160, parse: (e, t, i) => {
          let r = e.parseExpression(i);
          return r === null ? null : ["Element", r, t];
        } }, { name: "Element", latexTrigger: ["\\in"], kind: "infix", precedence: 240 }, { name: "NotElement", latexTrigger: ["\\notin"], kind: "infix", precedence: 240 }, { name: "NotSubset", latexTrigger: ["\\nsubset"], kind: "infix", associativity: "none", precedence: 240 }, { name: "NotSuperset", latexTrigger: ["\\nsupset"], kind: "infix", associativity: "none", precedence: 240 }, { name: "NotSubsetNotEqual", latexTrigger: ["\\nsubseteq"], kind: "infix", associativity: "none", precedence: 240 }, { name: "NotSupersetNotEqual", latexTrigger: ["\\nsupseteq"], kind: "infix", associativity: "none", precedence: 240 }, { name: "SquareSubset", latexTrigger: ["\\sqsubset"], kind: "infix", associativity: "none", precedence: 265 }, { name: "SquareSubsetEqual", latexTrigger: ["\\sqsubseteq"], kind: "infix", associativity: "none", precedence: 265 }, { name: "SquareSuperset", latexTrigger: ["\\sqsupset"], kind: "infix", associativity: "none", precedence: 265 }, { name: "SquareSupersetEqual", latexTrigger: ["\\sqsupseteq"], kind: "infix", associativity: "none", precedence: 265 }, { name: "Subset", latexTrigger: ["\\subset"], kind: "infix", associativity: "none", precedence: 240 }, { latexTrigger: ["\\subsetneq"], kind: "infix", associativity: "none", precedence: 240, parse: "Subset" }, { latexTrigger: ["\\varsubsetneqq"], kind: "infix", associativity: "none", precedence: 240, parse: "Subset" }, { name: "SubsetEqual", latexTrigger: ["\\subseteq"], kind: "infix", associativity: "none", precedence: 240 }, { name: "Superset", latexTrigger: ["\\supset"], kind: "infix", associativity: "none", precedence: 240 }, { latexTrigger: ["\\supsetneq"], kind: "infix", associativity: "none", precedence: 240, parse: "Superset" }, { latexTrigger: ["\\varsupsetneq"], kind: "infix", associativity: "none", precedence: 240, parse: "Superset" }, { name: "SupersetEqual", latexTrigger: ["\\supseteq"], kind: "infix", associativity: "none", precedence: 240 }];
        function Yo(e, t) {
          if (t === null) return "";
          let i = T(t);
          if (!i) return "";
          if (i === "Set") return ge(t) === 0 ? "\\emptyset" : ge(t) === 2 && T(y(t, 2)) === "Condition" ? $(["\\left\\lbrace", e.serialize(y(t, 1)), "\\middle\\mid", e.serialize(y(t, 2)), "\\right\\rbrace"]) : $(["\\left\\lbrace", ...C(t).map((r) => e.serialize(r) + " ,"), "\\right\\rbrace"]);
          if (i === "Range") return $(["\\mathopen\\lbrack", e.serialize(y(t, 1)), ", ", e.serialize(y(t, 2)), "\\mathclose\\rbrack"]);
          if (i === "Interval") {
            let r = y(t, 1), n = y(t, 2), a = !1, s = !1;
            return T(r) === "Open" && (r = y(r, 1), a = !0), T(n) === "Open" && (n = y(n, 1), s = !0), $([`\\mathopen${a ? "\\rbrack" : "\\lbrack"}`, e.serialize(r), ", ", e.serialize(n), `\\mathclose${s ? "\\lbrack" : "\\rbrack"}`]);
          }
          return e.numericSetStyle(t, e.level), "";
        }
        function zi(e) {
          return (t) => {
            let i = !1, r = [], n = [];
            for (; !i; ) {
              t.skipVisualSpace(), t.match("\\limits"), t.skipSpace();
              let o = null, l = null;
              for (; !(l !== null && o !== null) && (t.peek === "_" || t.peek === "^"); ) t.match("_") ? l = t.parseGroup() ?? t.parseToken() : t.match("^") && (o = t.parseGroup() ?? t.parseToken()), t.skipSpace();
              xe(l) && (l = null), xe(o) && (o = null), r.push(l ?? "Nothing"), n.push(o ?? "Nothing"), t.skipVisualSpace(), i = !t.match(e);
            }
            let [a, s] = Kp(t);
            if (a && s.length === 0) {
              if (T(a) === "Add" || T(a) === "Subtract") {
                let o = [], l = [];
                for (let u of C(a)) if (s) l.push(u);
                else {
                  let c;
                  [c, s] = Ut(u), o.push(c ?? u);
                }
                if (s !== null && l.length > 0) return ["Add", Ko(e, ["Add", ...o], { indexes: s, subs: r, sups: n }) ?? "Nothing", ...l];
              } else if (T(a) === "Divide") {
                let o;
                [o, s] = Ut(y(a, 1)), o !== null && s !== null && (a = ["Divide", o, y(a, 2)]);
              }
            }
            return Ko(e, a, { indexes: s, subs: r, sups: n });
          };
        }
        function Ko(e, t, i) {
          if (!t) return null;
          if (i.sups.length === 0 && i.subs.length === 0) return [e, t, ...i.indexes];
          let r = i.indexes.length === 0 ? T(t) === "Function" ? C(t).slice(1) : [] : i.indexes, n = Math.max(i.sups.length, i.subs.length, r.length);
          if (r.length === 0) for (let s = 0; s < n; s++) r.push("Nothing");
          else if (r.length !== n) for (let s = r.length; s < n; s++) r.push(["Error", "'missing'"]);
          if (i.subs.length !== n) for (let s = i.subs.length; s < n; s++) i.subs.push("Nothing");
          if (i.sups.length !== n) for (let s = i.sups.length; s < n; s++) i.sups.push("Nothing");
          let a = r.map((s, o) => {
            let l = i.sups[o], u = i.subs[o];
            return u === "Nothing" && l === "Nothing" ? s : ["Tuple", s, u, l];
          });
          return [e, t, ...a];
        }
        function Kp(e) {
          let t = !1, i = e.parseExpression({ minPrec: 266, condition: () => {
            let r = e.index;
            return t = el(e), e.index = r, t;
          } });
          return i !== null && !t ? Ut(i) : [i, Xp(e)];
        }
        function Xp(e) {
          let t = [];
          for (; el(e); ) {
            e.skipVisualSpace();
            let i = V(e.parseSymbol());
            if (i === null) return t;
            t.push(i);
          }
          return t;
        }
        function Ut(e) {
          let t = T(e), i = y(e, 1);
          if (!i) return [e, []];
          if (t === "Sequence" && ge(e) === 1) return Ut(i);
          if (t === "Multiply" || t === "InvisibleOperator") {
            let r = C(e);
            if (r) {
              let [n, a] = th(r);
              return n.length > 0 ? [[t, ...n], a] : [null, a];
            }
          } else if (t === "Delimiter") {
            let [r, n] = Ut(i);
            if (n) return r ? [["Delimiter", ["Sequence", r], ...C(e).slice(1)], n] : [null, n];
          } else if (t === "Add") {
            let r = C(e);
            if (r.length > 0) {
              let [n, a] = Ut(r[r.length - 1]);
              if (a.length > 0) {
                if (n) return [["Add", ...r.slice(0, -1), n], a];
                if (r.length > 2) return [["Add", ...r.slice(0, -1)], a];
                if (r.length > 2) return [r[0], a];
              }
            }
          } else if (t === "Negate") {
            let [r, n] = Ut(i);
            if (n.length > 0) return [r ? ["Negate", r] : null, n];
          } else if (t === "Divide") {
            let [r, n] = Ut(i);
            if (n.length > 0) return [["Divide", r ?? 1, y(e, 2)], n];
          } else {
            let r = C(e);
            if (r.length === 1) {
              let [n, a] = Ut(r[0]);
              if (a.length > 0) return [[T(e), n], a];
            }
          }
          return [e, []];
        }
        function Xo(e) {
          return (t, i) => {
            if (!y(i, 1)) return e;
            let r = y(i, 1), n = [];
            T(r) === "BuiltInFunction" ? (n = ["x"], r = [y(r, 1), "x"]) : T(r) === "Function" ? (n = C(r).slice(1), r = y(r, 1)) : V(r) ? n = [] : n = [];
            let a = C(i).slice(1), s = [], o = a.map((u, c) => {
              if (V(u) === "Nothing") return s.push(V(n[c]) ?? "Nothing"), "";
              if (V(u)) return s.push(V(u) ?? "Nothing"), "";
              let f = T(u);
              if (f === "Tuple" || f === "Pair" || f === "Limits" || f === "Range") {
                if (ge(u) === 3) {
                  let p = y(u, 1);
                  s.push(V(p) ?? "Nothing");
                  let g = y(u, 2), x = y(u, 3);
                  return V(g) === "Nothing" && (g = null), V(x) === "Nothing" && (x = null), g !== null && x !== null ? `_{${t.serialize(g)}}^{${t.serialize(x)}}` : g !== null ? `_{${t.serialize(g)}}` : x !== null ? `^{${t.serialize(x)}}` : "";
                }
                return `_{${t.serialize(u)}}`;
              }
              if (ge(u) === 2) {
                if (V(y(u, 1))) {
                  s.push(V(y(u, 1)) ?? "Nothing");
                  let x = y(u, 2);
                  return V(x) === "Nothing" ? "" : `_{${t.serialize(x)}}`;
                }
                s.push(V(n[c]) ?? "Nothing");
                let p = y(u, 1), g = y(u, 2);
                if (V(p) === "Nothing" && (p = null), V(g) === "Nothing" && (g = null), p !== null && g !== null) return `_{${t.serialize(p)}}^{${t.serialize(g)}}`;
                if (p !== null) return `_{${t.serialize(p)}}`;
                if (g !== null) return `^{${t.serialize(g)}}`;
              } else s.push(V(n[c]) ?? "Nothing");
            }), l = s.filter((u) => V(u) !== "Nothing").map((u) => `\\mathrm{d}${t.serialize(V(u) ?? "x")}`);
            return l.length > 0 && (l = ["\\,", ...l]), o.length === 0 ? `${e}\\,${t.serialize(r)}\\!${l.join(" ")}` : o.reverse().map((u) => `${e}${u}`).join("") + "\\!" + t.serialize(r) + l.join(" ");
          };
        }
        var eh = [{ kind: "expression", name: "Integrate", latexTrigger: ["\\int"], parse: zi("Integrate"), serialize: Xo("\\int") }, { kind: "expression", latexTrigger: ["\\iint"], parse: zi("Integrate") }, { kind: "expression", latexTrigger: ["\\iiint"], parse: zi("Integrate") }, { kind: "expression", name: "CircularIntegrate", latexTrigger: ["\\oint"], parse: zi("CircularIntegrate"), serialize: Xo("\\oint") }, { kind: "expression", latexTrigger: ["\\oiint"], parse: zi("CircularIntegrate") }, { kind: "expression", latexTrigger: ["\\oiiint"], parse: zi("CircularIntegrate") }];
        function el(e) {
          let t = e.index;
          for (; e.match("\\cdot") || e.skipVisualSpace(); ) ;
          return e.matchAll(["\\mathrm", "<{>", "d", "<}>"]) || e.matchAll(["\\operatorname", "<{>", "d", "<}>"]) || e.match("d") || e.match("\\differentialD") ? !0 : (e.index = t, !1);
        }
        function th(e) {
          let t = [...e], i = [];
          for (; t.length > 0; ) {
            let r;
            if ([t, r] = ih(t), !r) break;
            i.push(r);
          }
          return [t, i];
        }
        function ih(e) {
          if (e.length < 2) return [e, ""];
          let t = e[e.length - 2];
          if (t === "d" || t === "d_upright") {
            let i = V(e[e.length - 1]);
            if (i) return [e.slice(0, -2), i];
          }
          return [e, ""];
        }
        var Wt = [["alpha", "\\alpha", 945], ["beta", "\\beta", 946], ["gamma", "\\gamma", 947], ["delta", "\\delta", 948], ["epsilon", "\\epsilon", 949], ["epsilonSymbol", "\\varepsilon", 1013], ["zeta", "\\zeta", 950], ["eta", "\\eta", 951], ["theta", "\\theta", 952], ["thetaSymbol", "\\vartheta", 977], ["iota", "\\iota", 953], ["kappa", "\\kappa", 954], ["kappaSymbol", "\\varkappa", 1008], ["lambda", "\\lambda", 955], ["mu", "\\mu", 956], ["nu", "\\nu", 957], ["xi", "\\xi", 958], ["omicron", "\\omicron", 959], ["pi", "\\pi", 960], ["piSymbol", "\\varpi", 982], ["rho", "\\rho", 961], ["rhoSymbol", "\\varrho", 1009], ["sigma", "\\sigma", 963], ["finalSigma", "\\varsigma", 962], ["tau", "\\tau", 964], ["phi", "\\phi", 981], ["phiLetter", "\\varphi", 966], ["upsilon", "\\upsilon", 965], ["chi", "\\chi", 967], ["psi", "\\psi", 968], ["omega", "\\omega", 969], ["Alpha", "\\Alpha", 913], ["Beta", "\\Beta", 914], ["Gamma", "\\Gamma", 915], ["Delta", "\\Delta", 916], ["Epsilon", "\\Epsilon", 917], ["Zeta", "\\Zeta", 918], ["Eta", "\\Eta", 919], ["Theta", "\\Theta", 920], ["Iota", "\\Iota", 921], ["Kappa", "\\Kappa", 922], ["Lambda", "\\Lambda", 923], ["Mu", "\\Mu", 924], ["Nu", "\\Nu", 925], ["Xi", "\\Xi", 926], ["Omicron", "\\Omicron", 927], ["Rho", "\\Rho", 929], ["Sigma", "\\Sigma", 931], ["Tau", "\\Tau", 932], ["Phi", "\\Phi", 934], ["Upsilon", "\\Upsilon", 933], ["Chi", "\\Chi", 935], ["Psi", "\\Psi", 936], ["Omega", "\\Omega", 937], ["digamma", "\\digamma", 989], ["aleph", "\\aleph", 8501], ["bet", "\\beth", 8502], ["gimel", "\\gimel", 8503], ["dalet", "\\daleth", 8504], ["ell", "\\ell", 8499], ["turnedCapitalF", "\\Finv", 8498], ["turnedCapitalG", "\\Game", 8513], ["weierstrass", "\\wp", 8472], ["eth", "\\eth", 240], ["invertedOhm", "\\mho", 8487], ["hBar", "\\hbar", 295], ["hSlash", "\\hslash", 8463], ["blackClubSuit", "\\clubsuit", 9827], ["whiteHeartSuit", "\\heartsuit", 9825], ["blackSpadeSuit", "\\spadesuit", 9824], ["whiteDiamondSuit", "\\diamondsuit", 9826], ["sharp", "\\sharp", 9839], ["flat", "\\flat", 9837], ["natural", "\\natural", 9838]], rh = [...Wt.map(([e, t, i]) => ({ kind: "symbol", name: e, latexTrigger: [t], parse: e })), ...Wt.map(([e, t, i]) => ({ kind: "symbol", latexTrigger: [String.fromCodePoint(i)], parse: e }))], nh = [{ name: "Real", kind: "function", latexTrigger: ["\\Re"] }, { name: "Imaginary", kind: "function", latexTrigger: ["\\Im"] }, { name: "Argument", kind: "function", latexTrigger: ["\\arg"] }, { name: "Conjugate", latexTrigger: ["^", "\\star"], kind: "postfix" }], ah = [{ name: "Mean", kind: "function", symbolTrigger: "mean" }, { name: "Median", kind: "function", symbolTrigger: "median" }, { name: "StandarDeviation", kind: "function", symbolTrigger: "stddev" }, { latexTrigger: ["\\bar"], kind: "expression", parse: (e, t) => {
          let i = e.parseGroup() ?? e.parseToken();
          return !i || !V(i) ? null : ["Mean", i];
        } }], tl = { "(": "(", ")": ")", "[": "\\lbrack", "]": "\\rbrack", "{": "\\lbrace", "}": "\\rbrace", "<": "\\langle", ">": "\\rangle", "|": "\\vert", "||": "\\Vert", "\\lceil": "\\lceil", "\\lfloor": "\\lfloor", "\\rceil": "\\rceil", "\\rfloor": "\\rfloor" };
        function il(e, t, i) {
          let r = sh(t, i);
          if (r === null) return;
          let n = "kind" in t ? t.kind : "expression", a = r.latexTrigger;
          typeof a == "string" && (e.lookahead = Math.max(e.lookahead, zo(a)));
          let s = Fe(a ?? "");
          if (s.length === 2 && /[_^]/.test(s[0]) && s[1] !== "<{>" && n !== "function" && n !== "environment" && n !== "matchfix") {
            let o = t.parse;
            !o && t.name && (n === "postfix" || n === "prefix" ? o = (l, u) => [t.name, u] : o = t.name), il(e, { ...t, kind: n, name: void 0, serialize: void 0, parse: o, latexTrigger: [s[0], "<{>", s[1], "<}>"] }, i);
          }
          e.defs.push(r), r.name !== void 0 && (e.ids.has(r.name) && i({ severity: "warning", message: ["invalid-dictionary-entry", r.name, "Duplicate definition. The name (MathJSON symbol) must be unique, but triggers can be shared by multiple definitions."] }), e.ids.set(r.name, r));
        }
        function rl(e, t) {
          let i = { lookahead: 1, ids: /* @__PURE__ */ new Map(), defs: [] };
          for (let r of e) il(i, r, t);
          return i;
        }
        function sh(e, t) {
          if (!uh(e, t)) return null;
          let i = { kind: "kind" in e ? e.kind : "expression" }, r = null;
          "latexTrigger" in e && (typeof e.latexTrigger == "string" ? r = Fe(e.latexTrigger) : r = e.latexTrigger);
          let n = null;
          "symbolTrigger" in e && (n = e.symbolTrigger), r !== null && (i.latexTrigger = Vt(r)), n !== null && (i.symbolTrigger = n), e.name && (i.name = e.name, i.serialize = oh(e, r, n)), i.kind === "matchfix" && ln(e) && (i.openTrigger = e.openTrigger, i.closeTrigger = e.closeTrigger), i.kind === "symbol" && wp(e) && (i.precedence = e.precedence ?? 1e4), i.kind === "expression" && _p(e) && (i.precedence = e.precedence ?? 1e4), (i.kind === "prefix" || i.kind === "postfix") && (ba(e) || Zo(e)) && (r && (r[0] === "^" || r[0] === "_") ? (i.precedence = 720, e.precedence) : i.precedence = e.precedence ?? 1e4), i.kind === "infix" && Bo(e) && (!r || r[0] !== "^" && r[0] !== "_" || !e.associativity || e.associativity, i.associativity = e.associativity ?? "none", i.precedence = e.precedence ?? 1e4);
          let a = lh(e, r, n);
          return a && (i.parse = a), i;
        }
        function oh(e, t, i) {
          if (typeof e.serialize == "function") return e.serialize;
          let r = e.kind ?? "expression";
          if (r === "environment") {
            let s = e.symbolTrigger ?? e.name ?? "unknown";
            return (o, l) => $([`\\begin{${s}}`, o.serialize(y(l, 1)), `\\end{${s}}`]);
          }
          if (ln(e)) {
            let s = typeof e.openTrigger == "string" ? tl[e.openTrigger] : Vt(e.openTrigger), o = typeof e.closeTrigger == "string" ? tl[e.closeTrigger] : Vt(e.closeTrigger);
            return (l, u) => $([s, l.serialize(y(u, 1)), o]);
          }
          let n = e.serialize;
          if (n === void 0 && t && (n = Vt(t)), n) return r === "postfix" ? (s, o) => $([s.serialize(y(o, 1)), n]) : r === "prefix" ? (s, o) => $([n, s.serialize(y(o, 1))]) : r === "infix" ? (s, o) => {
            let l = ge(o);
            if (l === 0) return "";
            let u = e.precedence ?? 1e4;
            return $(C(o).flatMap((c, f) => {
              let p = s.wrap(c, u + 1);
              return f < l - 1 ? [p, n] : [p];
            }));
          } : (s, o) => T(o) ? $([n, s.wrapArguments(o)]) : n;
          let a = i ?? e.name ?? "unknown";
          return r === "postfix" ? (s, o) => $([s.serialize(y(o, 1)), s.serializeSymbol(a)]) : r === "prefix" ? (s, o) => $([s.serializeSymbol(a), s.serialize(y(o, 1))]) : r === "infix" ? (s, o) => $([s.serialize(y(o, 1)), s.serializeSymbol(a), s.serialize(y(o, 2))]) : (s, o) => T(o) ? $([s.serializeSymbol(a), s.wrapArguments(o)]) : s.serializeSymbol(a);
        }
        function lh(e, t, i) {
          if ("parse" in e && typeof e.parse == "function") return e.parse;
          let r = ("kind" in e ? e.kind : "expression") ?? "expression";
          if (r === "environment") {
            let n = e.parse ?? e.name ?? i;
            if (n) return (a, s) => {
              let o = a.parseTabular();
              return o === null ? null : [n, ["List", o.map((l) => ["List", ...l])]];
            };
          }
          if (r === "function") {
            let n = e.parse ?? e.name ?? i;
            if (n) return (a, s) => {
              let o = a.parseArguments("enclosure", s);
              return o === null ? n : [n, ...o];
            };
          }
          if (r === "symbol") {
            let n = e.parse ?? e.name ?? i;
            if (n) return (a, s) => n;
          }
          if (r === "prefix") {
            let n = e.parse ?? e.name ?? i;
            if (n) {
              let a = e.precedence ?? 1e4;
              return (s, o) => {
                let l = s.parseExpression({ ...o ?? [], minPrec: a });
                return l === null ? null : [n, l];
              };
            }
          }
          if (r === "postfix") {
            let n = e.parse ?? e.name;
            if (n) return (a, s) => s === null ? null : [n, s];
          }
          if (r === "infix") {
            if (/[_^]/.test((t == null ? void 0 : t[0]) ?? "")) {
              let a = e.name ?? e.parse;
              return (s, o) => [a, re(y(o, 1)), re(y(o, 2))];
            }
            let n = e.parse ?? e.name ?? i;
            if (n) {
              let a = e.precedence ?? 1e4, s = e.associativity ?? "none";
              return s === "none" ? (o, l, u) => {
                if (l === null) return null;
                let c = re(o.parseExpression({ ...u, minPrec: a }));
                return [n, l, c];
              } : s === "left" ? (o, l, u) => {
                if (l === null) return null;
                let c = re(o.parseExpression({ ...u, minPrec: a + 1 }));
                return typeof n != "string" ? [n, l, c] : [n, l, c];
              } : s === "right" ? (o, l, u) => {
                if (l === null) return null;
                let c = re(o.parseExpression({ ...u, minPrec: a }));
                return typeof n != "string" ? [n, l, c] : [n, l, c];
              } : (o, l, u) => {
                if (l === null) return null;
                let c = re(o.parseExpression({ ...u, minPrec: a }));
                return typeof n != "string" ? [n, l, c] : rn(n, l, c);
              };
            }
          }
          if (r === "matchfix") {
            let n = e.parse ?? e.name;
            if (n) return (a, s) => xe(s) ? null : [n, s];
          }
          if (r === "expression") {
            let n = e.parse ?? e.name ?? i;
            if (n) return () => n;
          }
          if ("parse" in e) {
            let n = e.parse;
            return () => n;
          }
        }
        function uh(e, t) {
          let i = e.name ?? e.latexTrigger ?? e.symbolTrigger ?? e.openTrigger;
          if (!i) try {
            i = JSON.stringify(e);
          } catch {
            i = "???";
          }
          if (Array.isArray(i) && (i = Vt(i)), "trigger" in e && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'trigger' property is deprecated. Use 'latexTrigger' or 'symbolTrigger' instead"] }), "kind" in e && !["expression", "symbol", "function", "infix", "postfix", "prefix", "matchfix", "environment"].includes(e.kind) && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'kind' property must be one of 'expression', 'symbol', 'function', 'infix', 'postfix', 'prefix', 'matchfix', 'environment'"] }), e.serialize !== void 0 && !e.name) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "A 'name' property must be provided if a 'serialize' handler is provided"] }), !1;
          if ("symbolTrigger" in e && (!("kind" in e) || e.kind !== "environment") && (typeof e.symbolTrigger != "string" || !nt(e.symbolTrigger)) && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'symbolTrigger' property must be a valid symbol"] }), "name" in e && (typeof e.name != "string" ? e.name !== void 0 && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'name' property must be a string"] }) : nt(e.name) || t({ severity: "warning", message: ["invalid-dictionary-entry", e.name, "The 'name' property must be a valid symbol"] })), ln(e)) {
            if ("latexTrigger" in e || "symbolTrigger" in ba) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "'matchfix' operators use a 'openTrigger' and 'closeTrigger' instead of a 'latexTrigger' or 'symbolTrigger'. "] }), !1;
            if (!e.openTrigger || !e.closeTrigger) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected `openTrigger` and a `closeTrigger` for matchfix operator"] }), !1;
            if (typeof e.openTrigger != typeof e.closeTrigger) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected `openTrigger` and `closeTrigger` to both be strings or array of LatexToken"] }), !1;
          }
          if (Bo(e) || Zo(e) || ba(e)) {
            if (Array.isArray(e.latexTrigger) && (e.latexTrigger[0] === "_" || e.latexTrigger[0] === "^") || typeof e.latexTrigger == "string" && (e.latexTrigger.startsWith("^") || e.latexTrigger.startsWith("_"))) {
              if (e.precedence !== void 0 || e.associativity !== void 0) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, 'Unexpected "precedence" or "associativity" for superscript/subscript operator'] }), !1;
            } else if (e.precedence === void 0) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, `Expected a "precedence" for ${e.kind} operator`] }), !1;
          } else if (e.associativity !== void 0) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, 'Unexpected "associativity" operator'] }), !1;
          return !ln(e) && !kp(e) && !e.latexTrigger && !e.symbolTrigger && !e.name ? (t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected a 'name', a 'latexTrigger' or a 'symbolTrigger'"] }), !1) : e.parse === void 0 && e.name === void 0 ? (t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected a 'parse' or 'name'"] }), !1) : !0;
        }
        var dr = { symbols: rh, algebra: Sp, arithmetic: Lp, calculus: eh, complex: nh, core: Rp, "linear-algebra": Wp, logic: Hp, relop: un, other: Jp, physics: [{ name: "mu0", kind: "symbol", latexTrigger: "\\mu_0" }], sets: Yp, statistics: ah, trigonometry: Qp };
        function ch(e = "all") {
          if (e === "all") {
            let t = [];
            for (let i of Object.keys(dr)) dr[i] && t.push(...dr[i]);
            return t;
          }
          return dr[e] ? Object.freeze([...dr[e]]) : [];
        }
        var fh = { "\\mathord": "", "\\mathop": "", "\\mathbin": "", "\\mathrel": "", "\\mathopen": "", "\\mathclose": "", "\\mathpunct": "", "\\mathinner": "", "\\operatorname": "", "\\mathrm": "_upright", "\\mathit": "_italic", "\\mathbf": "_bold", "\\mathscr": "_script", "\\mathcal": "_calligraphic", "\\mathfrak": "_fraktur", "\\mathsf": "_sansserif", "\\mathtt": "_monospace", "\\mathbb": "_doublestruck" }, ph = { "\\mathring": "_ring", "\\hat": "_hat", "\\tilde": "_tilde", "\\vec": "_vec", "\\overline": "_bar", "\\underline": "_underbar", "\\dot": "_dot", "\\ddot": "_ddot", "\\dddot": "_dddot", "\\ddddot": "_ddddot", "\\acute": "_acute", "\\grave": "_grave", "\\breve": "_breve", "\\check": "_check" };
        function nl(e, t) {
          if (e.atEnd) return null;
          let i = e.peek, r = { "\\_": "_", "\\#": "hash" }[i];
          if (!r && !t.toplevel && (r = { "+": "plus", "-": "minus", "\\plusmn": "pm", "\\pm": "pm", "\\ast": "ast", "\\dag": "dag", "\\ddag": "ddag", "\\bot": "bottom", "\\top": "top", "\\bullet": "bullet", "\\cir": "circle", "\\diamond": "diamond", "\\times": "times", "\\square": "square", "\\star": "star" }[i]), r) return e.nextToken(), r;
          let n = Wt.findIndex((a) => a[1] === i);
          return n >= 0 ? (e.nextToken(), Wt[n][0]) : e.parseChar() ?? e.nextToken();
        }
        function hn(e) {
          let t = ka(e), i = ph[e.peek] ?? null;
          if (i) {
            if (e.nextToken(), !e.match("<{>")) return null;
            let a = hn(e);
            if (a === null || !e.match("<}>")) return null;
            t = `${a}${i}`;
          }
          if (t === null) {
            for (t = ""; !e.atEnd; ) {
              let a = e.peek;
              if (a === "<}>" || a === "_" || a === "^") break;
              let s = nl(e, { toplevel: !1 });
              if (s === null) return null;
              t += s;
            }
            for (; !e.atEnd && /\d/.test(e.peek); ) t += e.nextToken();
          }
          for (; !e.atEnd; ) if (e.match("\\degree")) t += "_deg";
          else if (e.matchAll(["^", "\\circ"])) t += "_deg";
          else if (e.matchAll(["^", "\\prime"])) t += "_prime";
          else if (e.matchAll(["^", "<{>", "\\prime", "<}>"])) t += "_prime";
          else if (e.matchAll(["^", "<{>", "\\doubleprime", "<}>"])) t += "_dprime";
          else if (e.matchAll(["^", "<{>", "\\prime", "\\prime", "<}>"])) t += "_dprime";
          else break;
          let r = [], n = [];
          for (; !e.atEnd; ) if (e.match("_")) {
            let a = e.match("<{>"), s = hn(e);
            if (a && !e.match("<}>") || s === null) return null;
            n.push(s);
          } else if (e.match("^")) {
            let a = e.match("<{>"), s = hn(e);
            if (a && !e.match("<}>") || s === null) return null;
            r.push(s);
          } else break;
          return r.length > 0 && (t += "__" + r.join("")), n.length > 0 && (t += "_" + n.join("")), t;
        }
        function ka(e) {
          let t = fh[e.peek] ?? null;
          if (t === null) return null;
          if (e.nextToken(), e.match("<{>")) {
            let i = "", r = { 0: "zero", 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine" }[e.peek] ?? "";
            return r && (i = r, e.nextToken()), i += hn(e), i === null || !e.match("<}>") ? null : t === "_upright" && i.length > 1 ? i : i + t;
          }
          return null;
        }
        function al(e) {
          let t = e.index, i = ka(e);
          return i === null || nt(i) ? null : e.error(["invalid-symbol", { str: xi(i) }], t);
        }
        function mn(e) {
          if (/^[a-zA-Z]$/.test(e.peek) || new RegExp("^\\p{XIDS}$", "u").test(e.peek)) return e.nextToken();
          let t = ka(e);
          if (!t) {
            for (t = ""; !e.atEnd && Wr.test(t + e.peek); ) t += e.nextToken();
            t || (t = null);
          }
          let i = e.index;
          return t ?? (t = nl(e, { toplevel: !0 })), t && (t = t.normalize(), nt(t)) ? t : (e.index = i, null);
        }
        var hh = { "(": ["\\lparen", "("], ")": ["\\rparen", ")"], "[": ["\\lbrack", "\\[", "["], "]": ["\\rbrack", "\\]", "]"], "<": ["<", "\\langle"], ">": [">", "\\rangle"], "{": ["\\{", "\\lbrace"], "}": ["\\}", "\\rbrace"], ":": [":", "\\colon"], "|": ["|", "\\|", "\\lvert", "\\rvert"], "||": ["||", "\\Vert", "\\lVert", "\\rVert"] }, Sa = { "\\left": "\\right", "\\bigl": "\\bigr", "\\Bigl": "\\Bigr", "\\biggl": "\\biggr", "\\Biggl": "\\Biggr", "\\big": "\\big", "\\Big": "\\Big", "\\bigg": "\\bigg", "\\Bigg": "\\Bigg" }, Ta = { "(": ")", "[": "]", "|": "|", "\\{": "\\}", "\\[": "\\]", "\\lbrace": "\\rbrace", "\\lparen": "\\rparen", "\\langle": "\\rangle", "\\lfloor": "\\rfloor", "\\lceil": "\\rceil", "\\vert": "\\vert", "\\lvert": "\\rvert", "\\Vert": "\\Vert", "\\lVert": "\\rVert", "\\lbrack": "\\rbrack", "\\ulcorner": "\\urcorner", "\\llcorner": "\\lrcorner", "\\lgroup": "\\rgroup", "\\lmoustache": "\\rmoustache", "\\llbracket": "\\rrbracket" }, mh = class {
          constructor(e, t, i) {
            d(this, "options");
            d(this, "_index", 0);
            d(this, "symbolTable", { parent: null, ids: {} });
            d(this, "_tokens");
            d(this, "_positiveInfinityTokens");
            d(this, "_negativeInfinityTokens");
            d(this, "_notANumberTokens");
            d(this, "_decimalSeparatorTokens");
            d(this, "_wholeDigitGroupSeparatorTokens");
            d(this, "_fractionalDigitGroupSeparatorTokens");
            d(this, "_exponentProductTokens");
            d(this, "_beginExponentMarkerTokens");
            d(this, "_endExponentMarkerTokens");
            d(this, "_truncationMarkerTokens");
            d(this, "_imaginaryUnitTokens");
            d(this, "_dictionary");
            d(this, "_boundaries", []);
            d(this, "_lastPeek", "");
            d(this, "_peekCounter", 0);
            this._tokens = e, this.options = i, this._dictionary = t, this._positiveInfinityTokens = Fe(this.options.positiveInfinity), this._negativeInfinityTokens = Fe(this.options.negativeInfinity), this._notANumberTokens = Fe(this.options.notANumber), this._decimalSeparatorTokens = Fe(this.options.decimalSeparator), this._wholeDigitGroupSeparatorTokens = [], this._fractionalDigitGroupSeparatorTokens = [], this.options.digitGroupSeparator && (typeof this.options.digitGroupSeparator == "string" ? (this._wholeDigitGroupSeparatorTokens = Fe(this.options.digitGroupSeparator), this._fractionalDigitGroupSeparatorTokens = this._wholeDigitGroupSeparatorTokens) : Array.isArray(this.options.digitGroupSeparator) && (this._wholeDigitGroupSeparatorTokens = Fe(this.options.digitGroupSeparator[0]), this._fractionalDigitGroupSeparatorTokens = Fe(this.options.digitGroupSeparator[1]))), this._exponentProductTokens = Fe(this.options.exponentProduct), this._beginExponentMarkerTokens = Fe(this.options.beginExponentMarker), this._endExponentMarkerTokens = Fe(this.options.endExponentMarker), this._truncationMarkerTokens = Fe(this.options.truncationMarker), this._imaginaryUnitTokens = Fe(this.options.imaginaryUnit);
          }
          pushSymbolTable() {
            this.symbolTable = { parent: this.symbolTable, ids: {} };
          }
          popSymbolTable() {
            this.symbolTable = this.symbolTable.parent ?? this.symbolTable;
          }
          addSymbol(e, t) {
            if (typeof t == "string" && (t = new O(t)), e in this.symbolTable.ids && this.symbolTable.ids[e].is(t.type)) throw new Error(`Symbol ${e} already declared as a different type`);
            this.symbolTable.ids[e] = t;
          }
          get index() {
            return this._index;
          }
          set index(e) {
            this._index = e, this._lastPeek = "", this._peekCounter = 0;
          }
          getSymbolType(e) {
            let t = this.symbolTable;
            for (; t; ) {
              if (e in t.ids) return t.ids[e];
              t = t.parent;
            }
            return this.options.getSymbolType ? this.options.getSymbolType(e) : O.unknown;
          }
          get peek() {
            let e = this._tokens[this.index];
            if (e === this._lastPeek ? this._peekCounter += 1 : this._peekCounter = 0, this._peekCounter >= 1024) {
              let t = `Infinite loop detected while parsing "${this.latex(0)}" at "${this._lastPeek}" (index ${this.index})`;
              throw console.error(t), new Error(t);
            }
            return this._lastPeek = e, e;
          }
          nextToken() {
            return this._tokens[this.index++];
          }
          get atEnd() {
            return this.index >= this._tokens.length;
          }
          atTerminator(e) {
            return this.atBoundary || (((e == null ? void 0 : e.condition) && e.condition(this)) ?? !1);
          }
          get atBoundary() {
            if (this.atEnd) return !0;
            let e = this.index;
            for (let t of this._boundaries) if (this.matchAll(t.tokens)) return this.index = e, !0;
            return !1;
          }
          addBoundary(e) {
            this._boundaries.push({ index: this.index, tokens: e });
          }
          removeBoundary() {
            this._boundaries.pop();
          }
          matchBoundary() {
            let e = this._boundaries[this._boundaries.length - 1], t = e && this.matchAll(e.tokens);
            return t && this._boundaries.pop(), t;
          }
          boundaryError(e) {
            let t = this._boundaries[this._boundaries.length - 1];
            return this._boundaries.pop(), this.error(e, t.index);
          }
          latex(e, t) {
            return Vt(this._tokens.slice(e, t));
          }
          latexAhead(e) {
            return this.latex(this.index, this.index + e);
          }
          lookAhead() {
            let e = Math.min(this._dictionary.lookahead, this._tokens.length - this.index);
            if (e <= 0) return [];
            let t = [];
            for (; e > 0; ) t.push([e, this.latexAhead(e--)]);
            return t;
          }
          peekDefinitions(e) {
            if (this.atEnd) return [];
            let t = [], i = [...this.getDefs(e)];
            for (let r of i) r.latexTrigger === "" && t.push([r, 0]);
            for (let [r, n] of this.lookAhead()) for (let a of i) a.latexTrigger === n && t.push([a, r]);
            for (let r of i) if (r.symbolTrigger) {
              let n = gh(this, r.symbolTrigger);
              n > 0 && t.push([r, n]);
            }
            return t;
          }
          skipSpaceTokens() {
            for (; this.match("<space>"); ) ;
          }
          skipSpace() {
            if (!this.atEnd && this.peek === "<{>") {
              let t = this.index;
              for (this.nextToken(); this.match("<space>"); ) ;
              if (this.nextToken() === "<}>") return this.skipSpace(), !0;
              this.index = t;
            }
            if (!this.options.skipSpace) return !1;
            let e = !1;
            for (; this.match("<space>"); ) e = !0;
            return e && this.skipSpace(), e;
          }
          skipVisualSpace() {
            this.options.skipSpace && (this.skipSpace(), ["\\!", "\\,", "\\:", "\\;", "\\enskip", "\\enspace", "\\space", "\\quad", "\\qquad"].includes(this.peek) && (this.nextToken(), this.skipVisualSpace()), this.skipSpace());
          }
          match(e) {
            return this._tokens[this.index] !== e ? !1 : (this.index++, !0);
          }
          matchAll(e) {
            if (e.length === 0) return !1;
            let t, i = 0;
            do
              t = this._tokens[this.index + i] === e[i++];
            while (t && i < e.length);
            return t && (this.index += i), t;
          }
          matchAny(e) {
            return e.includes(this._tokens[this.index]) ? this._tokens[this.index++] : "";
          }
          parseLatexNumber(e = !0) {
            let t = !1, i = this.peek;
            for (; i === "<space>" || i === "+" || i === "-"; ) i === "-" && (t = !t), this.nextToken(), i = this.peek;
            let r = 10, n = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
            if (this.match("'")) r = 8, n = ["0", "1", "2", "3", "4", "5", "6", "7"], e = !0;
            else if (this.match('"') || this.match("x")) r = 16, n = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"], e = !0;
            else if (this.match("`")) return i = this.nextToken(), i ? i.startsWith("\\") && i.length === 2 ? (t ? -1 : 1) * (i.codePointAt(1) ?? 0) : (t ? -1 : 1) * (i.codePointAt(0) ?? 0) : null;
            let a = "";
            for (; n.includes(this.peek); ) a += this.nextToken();
            if (!e && this.match(".")) for (a += "."; n.includes(this.peek); ) a += this.nextToken();
            let s = e ? Number.parseInt(a, r) : Number.parseFloat(a);
            return Number.isNaN(s) ? null : t ? -s : s;
          }
          parseChar() {
            let e = this.index, t = 0;
            for (; this.match("^"); ) t += 1;
            if (t < 2 && (this.index = e), t >= 2) {
              let i = "", r = 0;
              for (; r != t; ) {
                let n = this.matchAny(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"]);
                if (!n) break;
                i += n, r += 1;
              }
              if (i.length === t) return String.fromCodePoint(Number.parseInt(i, 16));
            } else if (this.match("\\char")) {
              let i = Math.floor(this.parseLatexNumber() ?? Number.NaN);
              return (!Number.isFinite(i) || i < 0 || i > 1114111) && (i = 10067), String.fromCodePoint(i);
            } else if (this.match("\\unicode")) if (this.skipSpaceTokens(), this.match("<{>")) {
              let i = this.parseLatexNumber();
              if (this.match("<}>") && i !== null && i >= 0 && i <= 1114111) return String.fromCodePoint(i);
            } else {
              let i = this.parseLatexNumber();
              if (i !== null && i >= 0 && i <= 1114111) return String.fromCodePoint(i);
            }
            return this.index = e, null;
          }
          matchDelimiter(e, t) {
            if (Array.isArray(e)) return this.matchAll(e) ? (this.addBoundary(t), !0) : !1;
            let i = this.index, r = Sa[this.peek];
            return r && this.nextToken(), e === "||" && this.matchAll(["|", "|"]) ? (this.addBoundary(["|", "|"]), !0) : (hh[e] ?? [e]).includes(this.peek) ? (e = this.nextToken(), t = Ta[e] ?? t, this.addBoundary(r ? [r, t] : [t]), !0) : (this.index = i, !1);
          }
          parseGroup() {
            let e = this.index;
            if (this.skipSpaceTokens(), this.match("<{>")) {
              this.addBoundary(["<}>"]);
              let t = this.parseExpression();
              if (this.skipSpace(), this.matchBoundary()) return t ?? "Nothing";
              for (; !this.matchBoundary() && !this.atEnd; ) this.nextToken();
              if (T(t) === "Error") return t;
              let i = this.error("expected-closing-delimiter", e);
              return t !== null ? ["InvisibleOperator", t, i] : i;
            }
            return this.index = e, null;
          }
          parseOptionalGroup() {
            let e = this.index;
            if (this.skipSpaceTokens(), this.match("[")) {
              this.addBoundary(["]"]);
              let t = this.parseExpression();
              return this.skipSpace(), this.matchBoundary() ? t : this.boundaryError("expected-closing-delimiter");
            }
            return this.index = e, null;
          }
          parseToken() {
            return this.skipSpace(), [...'!"#$%&(),/;:?@[]\\`|~'.split(""), "\\left", "\\bigl"].includes(this.peek) ? null : /^[0-9]$/.test(this.peek) ? parseInt(this.nextToken(), 10) : this.parseGenericExpression() ?? this.parseSymbol();
          }
          parseTabular() {
            let e = [], t = [], i = null;
            for (; !this.atBoundary; ) if (this.skipSpace(), this.match("&")) t.push(i ?? "Nothing"), i = null;
            else if (this.match("\\\\") || this.match("\\cr")) this.skipSpace(), this.parseOptionalGroup(), i !== null && t.push(i), e.push(t), t = [], i = null;
            else {
              let r = [], n = this.peek;
              for (; n !== "&" && n !== "\\\\" && n !== "\\cr" && !this.atBoundary; ) i = this.parseExpression({ minPrec: 0, condition: (a) => {
                let s = a.peek;
                return s === "&" || s === "\\\\" || s === "\\cr";
              } }), i !== null ? r.push(i) : (r.push(["Error", "'unexpected-token'", { str: Vt(n) }]), this.nextToken()), this.skipSpace(), n = this.peek;
              r.length > 1 ? i = ["Sequence", ...r] : i = r[0] ?? "Nothing";
            }
            return i !== null && t.push(i), t.length > 0 && e.push(t), e;
          }
          parseStringGroupContent() {
            let e = this.index, t = "", i = 0;
            for (; !this.atBoundary || i > 0; ) {
              let r = this.nextToken();
              if (r === "<$>" || r === "<$$>") return this.index = e, "";
              r === "<{>" ? (i += 1, t += "\\{") : r === "<}>" ? (i -= 1, t += "\\}") : r === "<space>" ? t += " " : (r[0], t += r);
            }
            return t;
          }
          parseStringGroup(e) {
            e === void 0 && (e = !1);
            let t = this.index;
            for (; this.match("<space>"); ) ;
            if (this.match(e ? "[" : "<{>")) {
              this.addBoundary([e ? "]" : "<}>"]);
              let i = this.parseStringGroupContent();
              if (this.matchBoundary()) return i;
              this.removeBoundary();
            }
            return this.index = t, null;
          }
          parseEnvironment(e) {
            var r;
            let t = this.index;
            if (!this.match("\\begin")) return null;
            let i = (r = this.parseStringGroup()) == null ? void 0 : r.trim();
            if (!i) return this.error("expected-environment-name", t);
            this.addBoundary(["\\end", "<{>", ...i.split(""), "<}>"]);
            for (let n of this.getDefs("environment")) if (n.symbolTrigger === i) {
              let a = n.parse(this, e);
              return this.skipSpace(), this.matchBoundary() ? a !== null ? this.decorate(a, t) : (this.index = t, null) : this.boundaryError("unbalanced-environment");
            }
            return this.parseTabular(), this.skipSpace(), this.matchBoundary() ? this.error(["unknown-environment", { str: i }], t) : this.boundaryError("unbalanced-environment");
          }
          parseOptionalSign() {
            let e = !!this.matchAny(["-", "−"]);
            for (; this.matchAny(["+", "﹢"]) || this.skipSpace(); ) this.matchAny(["-", "−"]) && (e = !e);
            return e ? "-" : "+";
          }
          parseDecimalDigits(e = "whole") {
            let t = [], i = !1;
            for (; !i; ) {
              for (; /^[0-9]$/.test(this.peek); ) t.push(this.nextToken()), this.skipVisualSpace();
              i = !0;
              let r = e === "whole" ? this._wholeDigitGroupSeparatorTokens : this._fractionalDigitGroupSeparatorTokens;
              if (e !== "none" && r.length > 0) {
                let n = this.index;
                this.skipVisualSpace(), this.matchAll(r) && (this.skipVisualSpace(), /^[0-9]$/.test(this.peek) ? i = !1 : this.index = n);
              }
            }
            return t.join("");
          }
          parseSignedInteger(e) {
            let t = this.index, i = this.parseOptionalSign(), r = this.parseDecimalDigits(e);
            return r ? i === "-" ? "-" + r : r : (this.index = t, "");
          }
          parseExponent() {
            let e = this.index;
            if (this.skipVisualSpace(), this.matchAny(["e", "E"])) {
              let t = this.parseSignedInteger("none");
              if (t) return t;
            }
            if (this.index = e, this.match("\\times") && (this.skipVisualSpace(), this.matchAll(["1", "0"]) && (this.skipVisualSpace(), this.match("^")))) {
              if (this.skipVisualSpace(), /^[0-9]$/.test(this.peek)) return this.nextToken();
              if (this.match("<{>")) {
                this.skipVisualSpace();
                let t = this.parseSignedInteger("whole");
                if (this.skipVisualSpace(), t && this.match("<}>")) return t;
              }
            }
            if (this.index = e, this.skipVisualSpace(), this.match("\\%")) return "-2";
            if (this.index = e, this.matchAll(this._exponentProductTokens) && (this.skipVisualSpace(), this.matchAll(this._beginExponentMarkerTokens))) {
              this.skipVisualSpace();
              let t = this.parseSignedInteger("none");
              if (this.skipVisualSpace(), t && this.matchAll(this._endExponentMarkerTokens)) return t;
            }
            return this.index = e, "";
          }
          parseRepeatingDecimal() {
            let e = this.index, t = this.options.repeatingDecimal, i = "";
            if ((t === "auto" || t === "parentheses") && this.match("(")) return i = this.parseDecimalDigits("fraction"), i && this.match(")") ? `(${i})` : (this.index = e, "");
            if (this.index = e, (t === "auto" || t === "parentheses") && this.matchAll(["\\left", "("])) return i = this.parseDecimalDigits("fraction"), i && this.matchAll(["\\right", ")"]) ? `(${i})` : (this.index = e, "");
            if (this.index = e, (t === "auto" || t === "vinculum") && this.matchAll(["\\overline", "<{>"])) return i = this.parseDecimalDigits("fraction"), i && this.match("<}>") ? `(${i})` : (this.index = e, "");
            if (this.index = e, (t === "auto" || t === "arc") && (this.matchAll(["\\wideparen", "<{>"]) || this.matchAll(["\\overarc", "<{>"]))) return i = this.parseDecimalDigits("fraction"), i && this.match("<}>") ? `(${i})` : (this.index = e, "");
            if (this.index = e, t === "auto" || t === "dots") {
              let r = sl(this);
              if (r !== null) {
                if (i = this.parseDecimalDigits("fraction"), !i) return `(${r})`;
                let n = sl(this);
                if (n !== null) return `(${r}${i}${n})`;
              }
            }
            return this.index = e, "";
          }
          parseNumber() {
            if (this.options.parseNumbers === !1 || this.options.parseNumbers === "never") return null;
            let e = this.index;
            this.skipVisualSpace();
            let t = 1;
            for (; this.peek === "-" || this.peek === "+"; ) this.match("-") ? t = -t : this.match("+"), this.skipVisualSpace();
            let i = "", r = "", n = !1;
            if (this.match(".") || this.matchAll(this._decimalSeparatorTokens)) {
              let u = this.peek;
              (/^[\d]$/.test(u) || yh(this)) && (n = !0, i = "0");
            } else i = this.parseDecimalDigits("whole");
            if (!i) return this.index = e, null;
            let a = this.index, s = !1;
            (n || this.match(".") || this.matchAll(this._decimalSeparatorTokens)) && (r = this.parseDecimalDigits("fraction"), s = !0);
            let o = !1;
            if (s) {
              let u = this.parseRepeatingDecimal();
              u && (r += u, o = !0), this.match("\\ldots") || this.matchAll(this._truncationMarkerTokens);
            }
            if (s && !r) return this.index = a, i.length < 10 ? Ea(t * parseInt(i, 10)) : { num: t < 0 ? "-" + i : i };
            let l = this.parseExponent();
            if (!s && !l && i.length < 10) return Ea(t * parseInt(i, 10));
            if (!o && this.options.parseNumbers === "rational") {
              let u = parseInt(i, 10);
              if (!r) return l ? ["Multiply", t * u, ["Power", 10, l]] : Ea(t * u);
              let c = parseInt(r, 10), f = r.length, p = u * 10 ** f + c, g = 10 ** f;
              return l ? ["Multiply", ["Rational", t * p, g], ["Power", 10, l]] : ["Rational", t * p, g];
            }
            return { num: (t < 0 ? "-" : "") + i + (s ? "." + r : "") + (l ? "e" + l : "") };
          }
          parsePrefixOperator(e) {
            e || (e = { minPrec: 0 }), e.minPrec || (e = { ...e, minPrec: 0 });
            let t = this.index;
            for (let [i, r] of this.peekDefinitions("prefix")) {
              this.index = t + r;
              let n = i.parse(this, { ...e, minPrec: i.precedence + 1 });
              if (n !== null) return n;
            }
            return this.index = t, null;
          }
          parseInfixOperator(e, t) {
            t ?? (t = { minPrec: 0 }), t.minPrec, t.minPrec === void 0 && (t = { ...t, minPrec: 0 });
            let i = this.index;
            for (let [r, n] of this.peekDefinitions("infix")) if (r.precedence >= t.minPrec) {
              this.index = i + n;
              let a = r.parse(this, e, t);
              if (a !== null) return a;
            }
            return this.index = i, null;
          }
          parseArguments(e = "enclosure", t) {
            if (this.atTerminator(t)) return null;
            let i = this.index, r = this.parseEnclosure();
            if (e === "enclosure") return r === null ? null : cr(r) ?? [];
            if (e === "implicit") {
              if (T(r) === "Delimiter") {
                let a = y(r, 1);
                return T(a) === "Sequence" ? C(a) : a === null ? [] : [a];
              }
              if (r !== null) return [r];
              let n = this.parseExpression({ ...t, minPrec: yt });
              return n === null ? null : [n];
            }
            return this.index = i, null;
          }
          parseEnclosure() {
            let e = this.getDefs("matchfix"), t = this.index;
            for (let i of e) {
              if (this.index = t, !this.matchDelimiter(i.openTrigger, i.closeTrigger)) continue;
              let r = this.index;
              this.skipSpace();
              let n = this.parseExpression();
              if (this.skipSpace(), !this.matchBoundary()) {
                let s = this._boundaries[this._boundaries.length - 1].tokens;
                if (this.removeBoundary(), this.index = r, this.skipSpace(), n = this.parseExpression(), this.skipSpace(), !this.matchAll(s)) {
                  if (this.index = t, !this.atEnd) continue;
                  return null;
                }
              }
              let a = i.parse(this, n ?? "Nothing");
              if (a !== null) return a;
            }
            return this.index = t, null;
          }
          parseGenericExpression(e) {
            if (this.atTerminator(e)) return null;
            let t = this.index, i = null, r = this.peekDefinitions("expression") ?? [];
            for (let [n, a] of r) if (this.index = t + a, typeof n.parse == "function") {
              if (i = n.parse(this, e), i !== null) return i;
            } else return n.name;
            return this.index = t, null;
          }
          parseFunction(e) {
            if (this.atTerminator(e)) return null;
            let t = this.index, i = null;
            for (let [n, a] of this.peekDefinitions("function")) if (this.index = t + a, typeof n.parse == "function") {
              if (i = n.parse(this, e), i !== null) return i;
            } else {
              i = n.name;
              break;
            }
            if (i === null && (this.index = t, i = mn(this), !this.isFunctionOperator(i))) return this.index = t, null;
            do {
              let n = this.parsePostfixOperator(i, e);
              if (n === null) break;
              i = n;
            } while (!0);
            let r = this.parseArguments("enclosure", e);
            return r === null ? i : typeof i == "string" ? [i, ...r] : ["Apply", i, ...r];
          }
          parseSymbol(e) {
            if (this.atTerminator(e)) return null;
            let t = this.index;
            for (let [r, n] of this.peekDefinitions("symbol")) if (this.index = t + n, typeof r.parse == "function") {
              let a = r.parse(this, e);
              if (a !== null) return a;
            } else return r.name;
            this.index = t;
            let i = mn(this);
            return i !== null && !this.getSymbolType(i).matches("error") ? i : (this.index = t, null);
          }
          parseSupsub(e) {
            if (this.atEnd) return e;
            let t = this.index;
            this.skipSpace();
            let i = [], r = [], n = t;
            for (; this.peek === "_" || this.peek === "^"; ) {
              if (this.match("_")) if (n = this.index, this.match("_") || this.match("^")) r.push(this.error("syntax-error", n));
              else {
                let s = this.parseGroup() ?? this.parseToken() ?? this.parseStringGroup();
                if (s === null) return this.error("missing", t);
                r.push(s);
              }
              else if (this.match("^")) if (n = this.index, this.match("_") || this.match("^")) i.push(this.error("syntax-error", n));
              else {
                let s = this.parseGroup() ?? this.parseToken();
                if (s === null) return this.error("missing", t);
                i.push(s);
              }
              n = this.index, this.skipSpace();
            }
            if (i.length === 0 && r.length === 0) return this.index = t, e;
            let a = e;
            if (r.length > 0) {
              let s = [...this.getDefs("infix")].filter((o) => o.latexTrigger === "_");
              if (s) {
                let o = ["Subscript", a, r.length === 1 ? r[0] : ["List", ...r]];
                for (let l of s) if (typeof l.parse == "function" ? a = l.parse(this, o, { minPrec: 0 }) : a = o, a !== null) break;
              }
            }
            if (i.length > 0) {
              let s = [...this.getDefs("infix")].filter((o) => o.latexTrigger === "^");
              if (s) {
                let o = i.filter((l) => !xe(l));
                if (o.length !== 0) {
                  let l = o.length === 1 ? o[0] : ["List", ...o], u = ["Superscript", a, l];
                  for (let c of s) if (typeof c.parse == "function" ? a = c.parse(this, u, { minPrec: 0 }) : a = u, a !== null) break;
                }
              }
            }
            return a === null && (this.index = t), a;
          }
          parsePostfixOperator(e, t) {
            if (e === null || this.atEnd) return null;
            let i = this.index;
            for (let [r, n] of this.peekDefinitions("postfix")) {
              this.index = i + n;
              let a = r.parse(this, e, t);
              if (a !== null) return a;
            }
            return this.index = i, null;
          }
          parseSyntaxError() {
            let e = this.index;
            if (this.peek === "^") return this.index += 1, ["Superscript", this.error("missing", e), re(this.parseGroup())];
            let t = this.peekDefinitions("operator");
            if (t.length > 0) {
              if (t = this.peekDefinitions("postfix"), t.length > 0) {
                let [s, o] = t[0];
                if (this.index += o, typeof s.parse == "function") {
                  let l = s.parse(this, this.error("missing", e));
                  if (l !== null) return l;
                }
                return this.error("unexpected-operator", e);
              }
              if (t = this.peekDefinitions("prefix"), t.length > 0) {
                let [s, o] = t[0];
                if (this.index += o, typeof s.parse == "function") {
                  let l = s.parse(this, { minPrec: 0 });
                  if (l !== null) return l;
                }
                return s.name ? [s.name, this.parseExpression() ?? this.error("missing", e)] : this.error("unexpected-operator", e);
              }
              if (t = this.peekDefinitions("infix"), t.length > 0) {
                let [s, o] = t[0];
                this.index += o;
                let l = s.parse(this, this.error("missing", e), { minPrec: 0 });
                return l !== null ? l : this.error("unexpected-operator", e);
              }
            }
            let i = this.index, r = al(this);
            if (r !== null) return r;
            if (r = mn(this), r !== null) return this.error(["unexpected-symbol", { str: r }], i);
            let n = this.peek;
            if (!n) return this.error("syntax-error", e);
            if (dh(this)) return this.error("unexpected-delimiter", e);
            if (n[0] !== "\\") return this.error(["unexpected-token", { str: Vt(n) }], e);
            let a = this.nextToken();
            if (this.skipSpaceTokens(), a === "\\end") {
              let s = this.parseStringGroup();
              return s === null ? this.error("expected-environment-name", e) : this.error(["unbalanced-environment", { str: s }], e);
            }
            for (; this.match("["); ) {
              let s = 0;
              for (; !this.atEnd && s === 0 && this.peek !== "]"; ) this.peek === "[" && (s += 1), this.peek === "]" && (s -= 1), this.nextToken();
              this.match("]");
            }
            for (; this.match("<{>"); ) {
              let s = 0;
              for (; !this.atEnd && s === 0 && this.peek !== "<}>"; ) this.peek === "<{>" && (s += 1), this.peek === "<}>" && (s -= 1), this.nextToken();
              this.match("<}>");
            }
            return this.error(["unexpected-command", { str: Vt(a) }], e);
          }
          parsePrimary(e) {
            var r, n;
            if (this.atBoundary || this.atTerminator(e)) return null;
            let t = null, i = this.index;
            if (this.match("<}>")) return this.error("unexpected-closing-delimiter", i);
            if (t ?? (t = this.parseGroup()), t ?? (t = this.parseNumber()), t ?? (t = this.parseEnclosure()), t ?? (t = this.parseEnvironment(e)), t === null && this.matchAll(this._positiveInfinityTokens) && (t = "PositiveInfinity"), t === null && this.matchAll(this._negativeInfinityTokens) && (t = "NegativeInfinity"), t === null && this.matchAll(this._notANumberTokens) && (t = "NaN"), t === null && this.matchAll(this._imaginaryUnitTokens) && (t = "ImaginaryUnit"), t ?? (t = this.parseGenericExpression(e) ?? this.parseFunction(e) ?? this.parseSymbol(e) ?? al(this)), t !== null && xe(t)) return this.parsePrimary(e);
            if (t !== null) {
              t = this.decorate(t, i);
              let a = null, s = this.index;
              do {
                if (a = this.parsePostfixOperator(t, e), t = a ?? t, this.index === s && a !== null) {
                  this.index;
                  break;
                }
                s = this.index;
              } while (a !== null);
            }
            return t !== null && (t = this.parseSupsub(t)), t === null && (t = ((n = (r = this.options).parseUnexpectedToken) == null ? void 0 : n.call(r, null, this)) ?? null, t === null && this.peek.startsWith("\\") && (this.nextToken(), t = this.error("unexpected-command", i))), this.decorate(t, i);
          }
          parseExpression(e) {
            var r, n;
            this.skipSpace();
            let t = this.index;
            if (this.atBoundary) return this.index = t, null;
            e ?? (e = { minPrec: 0 }), e.minPrec, e.minPrec === void 0 && (e = { ...e, minPrec: 0 });
            let i = this.parsePrefixOperator({ ...e, minPrec: 0 });
            if (i ?? (i = this.parsePrimary(e)), i !== null) {
              let a = !1;
              for (; !a && !this.atTerminator(e); ) {
                this.skipSpace();
                let s = this.parseInfixOperator(i, e);
                if (s === null && e.minPrec <= Oo && this.peekDefinitions("operator").length === 0) {
                  let o = this.parseExpression({ ...e, minPrec: Oo + 1 });
                  o !== null ? T(i) === "InvisibleOperator" ? T(o) === "InvisibleOperator" ? s = ["InvisibleOperator", ...C(i), ...C(o)] : s = ["InvisibleOperator", ...C(i), o] : T(o) === "InvisibleOperator" ? s = ["InvisibleOperator", i, ...C(o)] : s = ["InvisibleOperator", i, o] : s === null && (s = ((n = (r = this.options).parseUnexpectedToken) == null ? void 0 : n.call(r, i, this)) ?? null);
                }
                s !== null ? i = s : a = !0;
              }
            }
            return this.decorate(i, t);
          }
          decorate(e, t) {
            if (e === null) return null;
            if (!this.options.preserveLatex) return e;
            let i = this.latex(t, this.index);
            return Array.isArray(e) ? e = { latex: i, fn: e } : typeof e == "number" ? e = { latex: i, num: Number(e).toString() } : typeof e == "string" ? e = { latex: i, sym: e } : typeof e == "object" && e !== null && (e.latex = i), e;
          }
          error(e, t) {
            let i;
            typeof e == "string" ? (e.startsWith("'"), i = { str: e }) : (e[0].startsWith("'"), i = ["ErrorCode", { str: e[0] }, ...e.slice(1)]);
            let r = this.latex(t, this.index);
            return r ? ["Error", i, ["LatexString", { str: r }]] : ["Error", i];
          }
          isFunctionOperator(e) {
            return e === null ? !1 : !!this.getSymbolType(e).matches("function");
          }
          *getDefs(e) {
            if (e === "operator") for (let t = this._dictionary.defs.length - 1; t >= 0; t--) {
              let i = this._dictionary.defs[t];
              /^prefix|infix|postfix/.test(i.kind) && (yield i);
            }
            else for (let t = this._dictionary.defs.length - 1; t >= 0; t--) {
              let i = this._dictionary.defs[t];
              i.kind === e && (yield i);
            }
          }
        };
        function gh(e, t) {
          var a;
          let i = e.index, r = (a = mn(e)) == null ? void 0 : a.trim();
          if (r === null) return 0;
          let n = r !== t ? 0 : e.index - i;
          return e.index = i, n;
        }
        function dh(e) {
          let t = e.peek;
          return Object.values(Ta).includes(t) || Ta[t] ? (e.nextToken(), !0) : Sa[t] || Object.values(Sa).includes(t) ? (e.nextToken(), e.nextToken(), !0) : !1;
        }
        function sl(e) {
          let t = e.index;
          if (e.matchAll(["\\overset", "<{>"]) && (e.match(".") || e.match("\\cdots")) && e.matchAll(["<}>", "<{>"])) {
            let i = e.nextToken();
            if (i && /^\d$/.test(i) && e.match("<}>")) return i;
          }
          return e.index = t, null;
        }
        function yh(e) {
          let t = e.peek;
          return t === "\\overline" || t === "\\overset" || t === "\\wideparent" || t === "\\overarc" || t === "(" || t === "\\left";
        }
        function bh(e, t, i) {
          let r = new mh(Fe(e), t, i), n = r.parseExpression();
          if (!r.atEnd) {
            let a = r.parseSyntaxError();
            n = n !== null ? ["Sequence", n, a] : a;
          }
          if (n ?? (n = "Nothing"), i.preserveLatex) {
            if (Array.isArray(n)) return { latex: e, fn: n };
            if (typeof n == "number") return { latex: e, num: Number(n).toString() };
            if (typeof n == "string") {
              if (Po(n)) return { latex: e, str: ae(n) };
              if (Rt(n)) return { latex: e, sym: n };
              if (si(n)) return { latex: e, num: n };
            }
            typeof n == "object" && n !== null && (n.latex = e);
          }
          return n;
        }
        function Ea(e) {
          return e === 0 ? { num: "0" } : Number.isInteger(e) && Math.abs(e) < ie ? e : { num: e.toString() };
        }
        var vh = 100;
        function We(e) {
          return (e.isFiniteCollection ?? !1) && e.isIndexedCollection;
        }
        function xh(e, t) {
          return typeof t == "number" ? (t < 0 && (t = 0), { next() {
            return t === 0 ? { done: !0, value: void 0 } : (t--, { done: !1, value: e });
          } }) : { next() {
            return { done: !1, value: e };
          } };
        }
        function ol(e) {
          if (e.length === 0) return { next() {
            return { done: !0, value: void 0 };
          } };
          if (e.length === 1) {
            let n = e[0], a = n.each();
            if (!a) {
              let s = !1;
              return { next() {
                return s ? { done: s, value: void 0 } : (s = !0, { done: !1, value: [n] });
              } };
            }
            return { next() {
              let s = a.next();
              return s.done ? { done: !0, value: void 0 } : { done: !1, value: [s.value] };
            } };
          }
          let t = Math.min(...e.map((n) => n.isCollection ? n.xsize ?? 1 : 1 / 0));
          if (t === 0) return { next() {
            return { done: !0, value: void 0 };
          } };
          let i = e.map((n) => n.isCollection ? n.each() : xh(n)), r = 0;
          return { next() {
            if (r >= t) return { done: !0, value: void 0 };
            let n = i.map((a) => a.next());
            return r += 1, { done: !1, value: n.map((a) => a.value) };
          } };
        }
        function ll(e, t, i) {
          if (!(e.isFiniteCollection !== !0 || t.isFiniteCollection !== !0)) {
            for (let r of e.each()) if (t.xcontains(r) !== !0) return !1;
            if (i) {
              let r = e.xsize;
              if (r === void 0) return !1;
              let n = t.xsize;
              if (n === void 0 || r === n) return !1;
            }
            return !0;
          }
        }
        function Nh(e, t) {
          for (let i = 0; i !== e.nops; i += 1) if (t(e.ops[i])) return i + 1;
        }
        function _h(e, t) {
          if (e.isIndexedCollection !== !0) return;
          let i = 1, r = e.at(i);
          for (; r !== void 0; ) {
            if (t(r)) return i;
            i += 1, r = e.at(i);
          }
        }
        function wh(e, t) {
          if (e.isFiniteCollection === !0) {
            if (e.isIndexedCollection) return e.indexWhere((i) => i.isSame(t)) !== void 0;
            for (let i of e.each()) if (i.isSame(t)) return !0;
            return !1;
          }
        }
        function Aa() {
          return { isLazy: (e) => !1, count: (e) => e.nops, isEmpty: (e) => e.nops === 0, isFinite: (e) => !0, contains: (e, t) => e.ops.some((i) => i.isSame(t)), iterator: (e) => {
            let t = 1, i = e.nops;
            return { next: () => t === i + 1 ? { value: void 0, done: !0 } : (t += 1, { value: e.ops[t - 1 - 1], done: !1 }) };
          }, subsetOf: ll, at: (e, t) => {
            if (typeof t == "number" && (t < 0 && (t = e.nops + t + 1), !(t < 1 || t > e.nops))) return e.ops[t - 1];
          }, indexWhere: Nh, eltsgn: (e) => {
          }, elttype: (e) => e.nops === 0 ? "unknown" : e.nops === 1 ? e.ops[0].type.type : Qe(...e.ops.map((t) => t.type.type)) };
        }
        function ul(e) {
          if (!e) return;
          if (!e.count || !e.iterator) throw new Error('A collection must have at least an "iterator" and a "count" handler');
          if (e.indexWhere && e.at === void 0) throw new Error('A collection with an "indexWhere" handler must also have an "at" handler');
          let t = { iterator: e.iterator, count: e.count, contains: e.contains ?? wh, isEmpty: e.isEmpty ?? ((i) => {
            if (e.count(i) !== void 0) return e.count(i) === 0;
          }), isFinite: e.isFinite ?? ((i) => {
            let r = e.count(i);
            if (r !== void 0) return Number.isFinite(r);
          }), subsetOf: e.subsetOf ?? ll };
          return e.isLazy && (t.isLazy = e.isLazy), e.eltsgn && (t.eltsgn = e.eltsgn), e.elttype && (t.elttype = e.elttype), e.at && (t.at = e.at, t.indexWhere = e.indexWhere ?? _h), t;
        }
        function Me(e, t) {
          let i = e.every((n) => n.isCanonical) ? e : e.map((n) => n.canonical);
          if (t) {
            let n = (s) => s.symbol === "Nothing" || s.operator === t || s.operator === "Sequence";
            if (i.every((s) => !n(s))) return i;
            let a = [];
            for (let s of i) s.symbol !== "Nothing" && (s.ops && (s.operator === t || s.operator === "Sequence") ? a.push(...Me(s.ops, t)) : a.push(s));
            return a;
          }
          if (i.every((n) => !(n.symbol === "Nothing" || n.operator === "Sequence"))) return i;
          let r = [];
          for (let n of i) n.symbol !== "Nothing" && (n.ops && n.operator === "Sequence" ? r.push(...Me(n.ops, t)) : r.push(n));
          return r;
        }
        function Oi(e, t) {
          if (!t || e.every((r) => !r.ops || r.operator !== t)) return e;
          let i = [];
          for (let r of e) !r.ops || r.operator !== t ? i.push(r) : i.push(...Oi(r.ops, t));
          return i.length, e.length, i.length === e.length ? e : i;
        }
        function cl(e) {
          if (e.every((i) => i.operator !== "Sequence" && i.operator !== "Delimiter")) return e;
          let t = [];
          for (let i of e) if (!i.isValid) t.push(i);
          else if (i.operator === "Delimiter") if (i.op1.operator === "Sequence") {
            let r = i.op1.ops ?? [];
            r.length === 0 ? t.push(i.engine.box(["Tuple"])) : t.push(...cl(r));
          } else t.push(i.op1);
          else i.operator === "Sequence" ? i.ops && t.push(...i.ops) : t.push(i);
          return t;
        }
        function yr(e, t) {
          if (e === t) return !0;
          if (e.ops) return e.operator !== t.operator || e.nops !== t.nops ? !1 : e.ops.every((i, r) => yr(i, t.ops[r]));
          if (e.isNumberLiteral) {
            if (!t.isNumberLiteral) return !1;
            let i = e.numericValue, r = t.numericValue;
            return i === r ? !0 : typeof i == "number" ? typeof r == "number" ? i === r : r.eq(i) : i.eq(r);
          }
          if (e.string || t.string) return e.string === t.string;
          if (e.symbol || t.symbol) return e.symbol === t.symbol;
          if (e.rank !== 0) {
            if (e.rank !== t.rank) return !1;
            for (let i = 0; i < e.rank; i++) if (e.shape[i] !== t.shape[i]) return !1;
            return e.tensor.equals(t.tensor);
          }
          return !1;
        }
        function fl(e, t) {
          var n, a, s, o, l, u, c, f, p, g;
          if ((n = e.operatorDefinition) != null && n.eq) {
            let x = e.operatorDefinition.eq(e, e.engine.box(t));
            if (x !== void 0) return x;
          }
          if (typeof t != "number" && ((a = t.operatorDefinition) != null && a.eq)) {
            let x = t.operatorDefinition.eq(t, e);
            if (x !== void 0) return x;
          }
          e = e.N();
          let i = typeof t != "number" ? t.N() : e.engine.box(t);
          if (e.ops || i.ops) {
            let x = (o = (s = e.operatorDefinition) == null ? void 0 : s.eq) == null ? void 0 : o.call(s, e, i);
            return x !== void 0 || (x = (u = (l = i.operatorDefinition) == null ? void 0 : l.eq) == null ? void 0 : u.call(l, i, e), x !== void 0) ? x : e.isSame(i) ? !0 : e.unknowns.length === 0 && i.unknowns.length === 0 ? e.isFinite && i.isFinite ? pl(e.sub(i).simplify().N()) : e.isNaN || i.isNaN ? !1 : !!(e.isInfinity && i.isInfinity && e.sgn === i.sgn) : (e = e.expand().simplify(), i = i.expand().simplify(), kh(e, i) ? yr(e, i) : void 0);
          }
          if (e.symbol) {
            let x = (f = (c = e.valueDefinition) == null ? void 0 : c.eq) == null ? void 0 : f.call(c, i);
            if (x !== void 0) return x;
          }
          if (i.symbol) {
            let x = (g = (p = i.valueDefinition) == null ? void 0 : p.eq) == null ? void 0 : g.call(p, e);
            if (x !== void 0) return x;
          }
          if (e.symbol && i.symbol) return e.symbol === i.symbol;
          let r = e.engine;
          if (e.isNumberLiteral && i.isNumberLiteral) return e.isFinite && i.isFinite ? pl(e.sub(i)) : e.isNaN || i.isNaN ? !1 : !!(e.isInfinity && i.isInfinity && e.sgn === i.sgn);
          if (r.ask(r.box(["Equal", e, i])).length > 0) return !0;
          if (r.ask(r.box(["NotEqual", e, i])).length > 0) return !1;
          if (!(e.unknowns.length > 0 || i.unknowns.length > 0)) return yr(e, i);
        }
        function gn(e, t) {
          var i, r, n, a, s, o;
          if (e.isNumberLiteral) {
            if (typeof t != "number" && typeof t.numericValue == "number" && (t = t.numericValue), typeof t == "number") {
              if (t === 0) {
                let c = e.sgn;
                return c === void 0 ? void 0 : c === "zero" ? "=" : c === "positive" ? ">" : c === "negative" ? "<" : c === "non-negative" ? ">=" : c === "non-positive" ? "<=" : void 0;
              }
              if (e.isNumberLiteral) {
                let c = e.numericValue;
                return typeof c == "number" ? Math.abs(c - t) <= e.engine.tolerance ? "=" : c < t ? "<" : ">" : c.eq(t) ? "=" : c.lt(t) ? "<" : ">";
              }
              return;
            }
            if (!t.isNumberLiteral) return;
            let l = e.numericValue, u = t.numericValue;
            return typeof l == "number" ? u.eq(l) ? "=" : u.lt(l) ? ">" : "<" : l.eq(u) ? "=" : l.lt(u) ? "<" : ">";
          }
          if (typeof t != "number") {
            if (e.ops || t.ops) {
              if (((r = (i = e.operatorDefinition) == null ? void 0 : i.eq) == null ? void 0 : r.call(i, e, t)) !== void 0) return "=";
              let l = e.sub(t).N();
              if (!l.isNumberLiteral) return;
              if (typeof l.numericValue == "number") return l.numericValue === 0 ? "=" : l.numericValue < 0 ? "<" : ">";
              let u = e.engine.tolerance;
              return l.numericValue.isZeroWithTolerance(u) ? "=" : l.numericValue.lt(0) ? "<" : ">";
            }
            if (e.symbol)
              return e.symbol === t.symbol ? "=" : ((a = (n = e.valueDefinition) == null ? void 0 : n.cmp) == null ? void 0 : a.call(n, t)) || (((o = (s = e.valueDefinition) == null ? void 0 : s.eq) == null ? void 0 : o.call(s, t)) === !0 ? "=" : void 0);
            if (e.string) return t.string ? e.string === t.string ? "=" : e.string < t.string ? "<" : ">" : void 0;
            if (e.tensor) return t.tensor && e.tensor.equals(t.tensor) ? "=" : void 0;
          }
        }
        function pl(e) {
          if (!e.isNumberLiteral) return !1;
          let t = e.numericValue, i = e.engine;
          return typeof t == "number" ? i.chop(t) === 0 : t.isZeroWithTolerance(i.tolerance);
        }
        function kh(e, t) {
          let i = e.unknowns, r = t.unknowns;
          if (i.length !== r.length) return !1;
          for (let n of i) if (!r.includes(n)) return !1;
          return !0;
        }
        function He(e) {
          if (e) {
            if (e.operator === "Function" && e.isCanonical || e.symbol) return e;
            if (e.operator === "BuiltinFunction") return e.op1;
            if (e.operator === "Delimiter") {
              if (e.op1.operator === "Sequence") if (e.op1.nops === 1) e = e.op1;
              else return He(e.engine._fn("Block", e.op1.ops, { canonical: !1 }));
              return He(e.op1);
            }
            if (e.operator === "Function") return dn(e.engine, e.ops);
            if (e.operator) {
              e.operator;
              let t = e.engine, i = e.subs({ _: "_1" }), r = 1, n = [];
              for (; r < 10; ) i.has(`_${r}`) && n.push(i.engine.symbol(`_${r}`, { canonical: !1 })), r++;
              if (n.length === 0) {
                i.operator !== "Block" ? i = t.function("Block", [i]) : i = i.canonical;
                let a = i.unknowns;
                a.length > 0 && (n = a.map((s) => t.symbol(s, { canonical: !1 })));
              }
              return dn(t, [i, ...n]);
            }
          }
        }
        function dn(e, t) {
          if (t.length === 0) return;
          let i = t[0].operator === "Block" ? t[0].canonical : e.function("Block", [t[0]]), r = t.slice(1).map((n) => n.symbol ? n : e.error("expected-a-symbol", n.toString()));
          i.isScoped;
          for (let n of r) n.symbol && !i.localScope.bindings.has(n.symbol) && e.declare(n.symbol, { inferred: !0, type: "unknown" }, i.localScope);
          return e._fn("Function", [i, ...r]);
        }
        function ki(e, t) {
          var r;
          return ((r = Ia(e)) == null ? void 0 : r(t)) || e.engine.function("Apply", [e, ...t]);
        }
        function Ia(e) {
          let t = e.engine;
          if (e.symbol) return (a) => t.function(e.symbol, a).evaluate();
          let i = He(e);
          if (!i) throw new Error("Invalid function literal");
          if (e = i, e.operator, e.isCanonical, e.ops, e.ops.length === 1) return e.ops[0], () => e.ops[0].evaluate();
          let [r, ...n] = e.ops;
          return r.isScoped, (a) => {
            if (a.length > n.length) throw new Error(`Too many arguments for function "${e.toString()}": expected ${n.length}, got ${a.length}`);
            if (t.strict && !a.every((o) => o.isValid)) return;
            if (a.length < n.length) {
              let o = /* @__PURE__ */ new Set([...r.symbols, ...n.map((f) => f.symbol)]), l = n.slice(a.length).map((f, p) => {
                let g = `_${p + 1}`, x = 0;
                for (; o.has(g); ) g = `_${p + 1}_${x++}`;
                return o.add(g), t.symbol(g, { canonical: !1 });
              }), u = Object.fromEntries(n.slice(a.length).map((f, p) => [f.symbol, l[p]])), c = r.evaluate({ withArguments: Object.fromEntries(n.slice(0, a.length).map((f, p) => [f.symbol, a[p]])) }).subs(u);
              return t.function("Function", [c, ...l]);
            }
            let s = r.evaluate({ withArguments: Object.fromEntries(n.map((o, l) => [o.symbol, a[l].evaluate()])) });
            return s.isValid ? s : void 0;
          };
        }
        function _e(e) {
          return Ia(e) ?? ((t) => e.engine.function("Apply", [e, ...t]).evaluate());
        }
        function Sh(e) {
          let t = Ia(e), i = e.engine;
          return t ? (r) => {
            var n;
            return ((n = t([i.number(r)])) == null ? void 0 : n.re) ?? NaN;
          } : (r) => i.function("Apply", [e, i.number(r)]).evaluate().re;
        }
        function hl(e, t) {
          typeof e == "string" && e.length > 0;
          let i = t;
          for (; i; ) {
            let r = i.bindings.get(e);
            if (r) return r;
            i = i.parent;
          }
        }
        function br(e, t) {
          for (; t !== BigInt(0); ) [e, t] = [t, e % t];
          return e < 0 ? -e : e;
        }
        function Th(e, t) {
          return e * t / br(e, t);
        }
        function* Ma(e) {
          if (e < 0) return BigInt(0);
          if (e < 10) return BigInt([1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][Number(e)]);
          if (e % BigInt(2) === BigInt(1)) return e * (yield* Ma(e - BigInt(1)));
          let t = e, i = e, r = e, n = 0;
          for (; t > 2; ) t -= BigInt(2), i += t, r *= i, n += 1, (n % 5e4 === 0 || n > 1e4 && n % 500 === 0) && (yield r);
          return r;
        }
        function Ri(e) {
          return e !== null && Array.isArray(e);
        }
        function Ne(e) {
          return e !== null && Array.isArray(e) && typeof e[0] == "number";
        }
        function ml(e) {
          return e !== null && Array.isArray(e) && typeof e[0] == "bigint";
        }
        function li(e) {
          return e[0] == 0;
        }
        function gl(e) {
          return e[0] > 0;
        }
        function lt(e) {
          return e[0] == e[1];
        }
        function $a(e) {
          return e[0] === -e[1];
        }
        function vr(e) {
          return e[1] == 1;
        }
        function Eh(e) {
          return Number(e[0]);
        }
        function Ah(e) {
          return Number(e[1]);
        }
        function Ih(e) {
          return Number(e[0]) / Number(e[1]);
        }
        function xr(e, t) {
          if (typeof e[0] == "number" && !Number.isFinite(e[0])) return e;
          let i = t;
          if (i === null) return e;
          if (ml(i)) return e = [BigInt(e[0]), BigInt(e[1])], [i[1] * e[0] + i[0] * e[1], i[1] * e[1]];
          if (!Number.isFinite(i[0])) return i;
          if (ml(e)) {
            let r = [BigInt(i[0]), BigInt(i[1])];
            return [r[1] * e[0] + r[0] * e[1], r[1] * e[1]];
          }
          return [i[1] * e[0] + i[0] * e[1], i[1] * e[1]];
        }
        function Vi(e, t) {
          return Ne(e) && Ne(t) ? [e[0] * t[0], e[1] * t[1]] : Ne(e) ? [BigInt(e[0]) * t[0], BigInt(e[1]) * t[1]] : Ne(t) ? [BigInt(t[0]) * e[0], BigInt(t[1]) * e[1]] : [e[0] * t[0], e[1] * t[1]];
        }
        function yn(e) {
          return [-e[0], e[1]];
        }
        function Mh(e) {
          return e[0] < 0 ? [-e[1], -e[0]] : [e[1], e[0]];
        }
        function $h(e) {
          return [Number(e[0]), Number(e[1])];
        }
        function dl(e, t) {
          return Ne(e) && Ne(t) ? e[1] === 1 && t[1] === 1 ? [dt(e[0], t[0]), 1] : [dt(e[0], t[0]), ga(e[1], t[1])] : e[1] === 1 && t[1] === 1 ? [br(BigInt(e[0]), BigInt(t[0])), BigInt(1)] : [br(BigInt(e[0]), BigInt(t[0])), Th(BigInt(e[1]), BigInt(t[1]))];
        }
        function Ca(e) {
          if (Ne(e)) {
            if (e[0] === 1 || e[1] === 1) return e;
            if (e[1] < 0 && (e = [-e[0], -e[1]]), !Number.isFinite(e[1])) return [0, 1];
            let n = dt(e[0], e[1]);
            return n <= 1 ? e : [e[0] / n, e[1] / n];
          }
          e[1] < 0 && (e = [-e[0], -e[1]]);
          let t = br(e[0], e[1]), [i, r] = t <= 1 ? e : [e[0] / t, e[1] / t];
          return i <= Number.MAX_SAFE_INTEGER && i >= Number.MIN_SAFE_INTEGER && r <= Number.MAX_SAFE_INTEGER ? [Number(i), Number(r)] : [i, r];
        }
        function Ch(e) {
          if (!Number.isFinite(e) || e % 1 === 0) return e;
          let t = 1e-15, i = Math.floor(e), r = 1, n = 0, a = i, s = 1;
          for (; e - i > t * s * s; ) {
            e = 1 / (e - i), i = Math.floor(e);
            let o = r;
            r = a;
            let l = n;
            n = s, a = o + i * r, s = l + i * n;
          }
          return [a, s];
        }
        var $e = class {
          constructor() {
            d(this, "im");
          }
          get bignumRe() {
          }
          get bignumIm() {
          }
          isZeroWithTolerance(e) {
            return this.isZero;
          }
          valueOf() {
            return this.im === 0 ? this.bignumRe ? this.bignumRe.toNumber() : this.re : this.toString();
          }
          [Symbol.toPrimitive](e) {
            return e === "string" ? this.toString() : this.valueOf();
          }
          toJSON() {
            if (this.im === 0) {
              let e = this.re;
              if (Number.isFinite(e)) return e;
            }
            return this.N().toString();
          }
          print() {
            let e = console.log;
            e == null || e(this.toString());
          }
        };
        function qh(e) {
          if (e === "N") return [0, ""];
          let t = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1e3 }, i = 0, r = 0;
          e = e.toUpperCase();
          for (let n = e.length - 1; n >= 0; n--) {
            let a = t[e[n]];
            if (a === void 0) return [i, e.slice(n)];
            a < r ? i -= a : i += a, r = a;
          }
          return [i, ""];
        }
        function bn(e, t) {
          if (e = e.trim(), e.length === 0) return [NaN, ""];
          if (e.startsWith("+")) return bn(e.slice(1), t);
          if (e.startsWith("-")) {
            let [n, a] = bn(e.slice(1), t);
            return [-n, a];
          }
          let i = 10;
          if (typeof t == "string" && (t = t.toLowerCase()), e.startsWith("0x")) i = 16, e = e.slice(2);
          else if (e.startsWith("0b")) i = 2, e = e.slice(2);
          else {
            if (t === "roman") return qh(e);
            if (t === "base64" || t === "base-64") try {
              return [parseInt(btoa(e)), ""];
            } catch {
              return [NaN, ""];
            }
            else typeof t == "number" ? i = t : typeof t == "string" && (i = parseInt(t));
          }
          let r = 0;
          for (let n = 0; n < e.length; n++) {
            let a = { " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, " ": -1, "​": -1, " ": -1, " ": -1, _: -1, ",": -1, 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, a: 10, b: 11, c: 12, d: 13, e: 14, f: 15, g: 16, h: 17, i: 18, j: 19, k: 20, l: 21, m: 22, n: 23, o: 24, p: 25, q: 26, r: 27, s: 28, t: 29, u: 30, v: 31, w: 32, x: 33, y: 34, z: 35 }[e[n]];
            if (a !== -1) {
              if (a === void 0) return [r, e.substring(n)];
              if (a >= i) return [r, e.substring(n)];
              r = r * i + a;
            }
          }
          return [r, ""];
        }
        function rt(e, t) {
          if (typeof t == "number" && typeof e == "number") return e.toFixed(t);
          let i = e.toString();
          if (typeof e == "number" && Number.isInteger(e) && i.includes("e")) {
            let r = BigInt(e).toString(), n = r.match(/0+$/);
            if ((n ? n[0].length : 0) <= 5) return r;
          } else if (typeof e == "bigint") {
            let r = i.match(/0+$/), n = r ? r[0].length : 0;
            if (n > 5) return `${i.slice(0, -n)}e+${n}`;
          }
          return i;
        }
        function Dh(e) {
          if (typeof e == "number") return Number.isInteger(e) ? BigInt(e) : null;
          if (e == null || !Fi(e)) return null;
          let t = tn(e) ? e.num : e;
          if (typeof t == "number") return Number.isInteger(t) ? BigInt(t) : null;
          if (typeof t != "string") return null;
          let i = t.toLowerCase().replace(/[nd]$/, "").replace(/[\u0009-\u000d\u0020\u00a0]/g, "");
          return i === "nan" || /^(infinity|\+infinity|oo|\+oo|-infinity|-oo)$/.test(i) ? null : Pe(i);
        }
        function ut(e, t) {
          if (typeof e == "number") return isNaN(e) ? "NaN" : Number.isFinite(e) ? typeof t == "number" ? { num: e.toFixed(t) } : e : e < 0 ? "NegativeInfinity" : "PositiveInfinity";
          if (e >= Number.MIN_SAFE_INTEGER && e <= Number.MAX_SAFE_INTEGER) return Number(e);
          let i = rt(e);
          return Number(e).toString() === i ? Number(e) : { num: i };
        }
        var Ve = class ot extends $e {
          constructor(i, r, n) {
            super();
            d(this, "__brand");
            d(this, "rational");
            d(this, "radical");
            d(this, "im", 0);
            d(this, "factory");
            d(this, "bignum");
            if (this.factory = r, this.bignum = n, typeof i == "number") {
              this.rational = [i, 1], this.radical = 1;
              return;
            }
            if (typeof i == "bigint") {
              this.rational = [i, BigInt(1)], this.radical = 1;
              return;
            }
            let a = i.rational ? [...i.rational] : [1, 1];
            this.rational = a, this.radical = i.radical ?? 1, this.radical <= ie && this.radical >= 1, this.normalize();
          }
          get type() {
            return this.isNaN ? "number" : this.isPositiveInfinity || this.isNegativeInfinity ? "non_finite_number" : this.radical !== 1 ? (li(this.rational), "finite_real") : vr(this.rational) ? "finite_integer" : "finite_rational";
          }
          get isExact() {
            return !0;
          }
          get asExact() {
            return this;
          }
          toJSON() {
            if (this.isNaN) return "NaN";
            if (this.isPositiveInfinity) return "PositiveInfinity";
            if (this.isNegativeInfinity) return "NegativeInfinity";
            if (this.isZero) return 0;
            if (this.isOne) return 1;
            if (this.isNegativeOne) return -1;
            let i = (r) => vr(r) ? ut(r[0]) : ["Rational", ut(r[0]), ut(r[1])];
            return this.radical === 1 ? i(this.rational) : lt(this.rational) ? ["Sqrt", this.radical] : $a(this.rational) ? ["Negate", ["Sqrt", this.radical]] : this.rational[0] == 1 ? ["Divide", ["Sqrt", this.radical], ut(this.rational[1])] : this.rational[0] == -1 ? ["Negate", ["Divide", ["Sqrt", this.radical], ut(this.rational[1])]] : ["Multiply", i(this.rational), ["Sqrt", this.radical]];
          }
          clone(i) {
            return new ot(i, this.factory, this.bignum);
          }
          toString() {
            if (this.isZero) return "0";
            if (this.isOne) return "1";
            if (this.isNegativeOne) return "-1";
            let i = (n) => vr(n) ? rt(n[0]) : `${rt(n[0])}/${rt(n[1])}`;
            if (this.radical === 1) return i(this.rational);
            let r = (n) => `sqrt(${rt(n)})`;
            return lt(this.rational) ? r(this.radical) : $a(this.rational) ? `-${r(this.radical)}` : this.rational[0] == 1 ? `${r(this.radical)}/${rt(this.rational[1])}` : this.rational[0] == -1 ? `-${r(this.radical)}/${rt(this.rational[1])}` : `${i(this.rational)}${r(this.radical)}`;
          }
          get sign() {
            return li(this.rational) ? 0 : gl(this.rational) ? 1 : -1;
          }
          get re() {
            return Ih(this.rational) * Math.sqrt(this.radical);
          }
          get bignumRe() {
            let i, r = this.rational;
            return Ne(r) ? i = this.bignum(r[0]).div(r[1]) : i = this.bignum(r[0].toString()).div(this.bignum(r[1].toString())), this.radical === 1 ? i : i.mul(this.bignum(this.radical).sqrt());
          }
          get numerator() {
            return this.rational[1] == 1 ? this : this.clone({ rational: Ne(this.rational) ? [this.rational[0], 1] : [this.rational[0], BigInt(1)], radical: this.radical });
          }
          get denominator() {
            return Ne(this.rational) ? this.clone(this.rational[1]) : this.clone({ rational: [this.rational[1], BigInt(1)] });
          }
          normalize() {
            if (Number.isInteger(this.radical) && this.radical > 0 && Number.isFinite(this.radical), isNaN(this.radical)) {
              this.rational = [NaN, 1], this.radical = 1;
              return;
            }
            let [i, r] = this.rational;
            if (r == 0) {
              this.rational = [NaN, 1], this.radical = 1;
              return;
            }
            if (this.radical === 0 || i === 0) {
              this.rational = [0, 1], this.radical = 1;
              return;
            }
            if (this.radical >= 4) {
              let [n, a] = ma(this.radical, 2);
              typeof this.rational[0] == "number" ? this.rational[0] *= n : this.rational = Vi(this.rational, [n, 1]), this.radical = a;
            }
            this.rational = Ca(this.rational);
          }
          get isNaN() {
            return Number.isNaN(this.rational[0]);
          }
          get isPositiveInfinity() {
            return this.rational[0] == 1 / 0;
          }
          get isNegativeInfinity() {
            return this.rational[0] == -1 / 0;
          }
          get isComplexInfinity() {
            return !1;
          }
          get isZero() {
            return li(this.rational);
          }
          get isOne() {
            return !(this.rational[0] !== this.rational[1] || this.radical !== 1);
          }
          get isNegativeOne() {
            return !(this.rational[0] !== -this.rational[1] || this.radical !== 1);
          }
          sgn() {
            if (!Number.isNaN(this.rational[0])) return li(this.rational) ? 0 : gl(this.rational) ? 1 : -1;
          }
          N() {
            return this.isZero || this.isOne || this.isNegativeOne ? this : this.rational[1] == 1 && this.radical === 1 ? this : this.factory(this.bignumRe);
          }
          neg() {
            return this.isZero ? this : this.clone({ rational: yn(this.rational), radical: this.radical });
          }
          inv() {
            return this.isOne ? this : this.isNegativeOne ? this : this.clone({ rational: Ne(this.rational) ? [this.rational[1], this.rational[0] * this.radical] : [this.rational[1], this.rational[0] * BigInt(this.radical)], radical: this.radical });
          }
          add(i) {
            return typeof i == "number" ? i === 0 ? this : Number.isInteger(i) && this.radical === 1 ? this.clone({ rational: Ne(this.rational) ? [this.rational[0] + i * this.rational[1], this.rational[1]] : [this.rational[0] + BigInt(i) * this.rational[1], this.rational[1]] }) : this.factory(this.bignumRe).add(i) : i.isZero ? this : this.isZero ? i : i instanceof ot ? this.radical === i.radical ? this.clone({ rational: xr(this.rational, i.rational), radical: this.radical }) : this.factory(this.bignumRe).add(i) : i.add(this);
          }
          sub(i) {
            return this.add(i.neg());
          }
          mul(i) {
            return i === 0 ? this.clone(0) : i === 1 ? this : i === -1 ? this.neg() : typeof i == "number" ? Number.isInteger(i) ? this.clone({ rational: Ne(this.rational) ? [this.rational[0] * i, this.rational[1]] : [this.rational[0] * BigInt(i), this.rational[1]], radical: this.radical }) : this.factory(this.bignumRe).mul(i) : i instanceof te ? this.factory(i).mul(this) : i.im !== 0 ? i.mul(this) : i.isZero ? i : i.isOne ? this : i.isNegativeOne ? this.neg() : i.isNaN ? i : this.isZero ? this : this.isOne ? i : this.isNegativeOne ? i.neg() : i instanceof ot ? this.clone({ rational: Vi(this.rational, i.rational), radical: this.radical * i.radical }) : i.mul(this);
          }
          div(i) {
            if (typeof i == "number") return i === 1 ? this : i === -1 ? this.neg() : i === 0 ? this.clone(NaN) : this.clone({ rational: Ne(this.rational) ? [this.rational[0], this.rational[1] * i] : [this.rational[0], this.rational[1] * BigInt(i)], radical: this.radical });
            if (i.isOne) return this;
            if (i.isNegativeOne) return this.neg();
            if (this.isZero) return i.isZero ? this.clone(NaN) : i.isNaN ? i : this;
            if (i.isNaN) return i;
            if (i.isZero) return this.clone(this.sign * (1 / 0));
            if (!(i instanceof ot)) return this.factory(this.bignumRe).div(i);
            if (i.im !== 0) return this.factory(this.bignumRe).div(i);
            let r;
            if (Ne(this.rational) && Ne(i.rational)) {
              let [n, a] = this.rational, [s, o] = i.rational;
              r = [n * o, a * s * i.radical];
            } else r = Vi(this.rational, [BigInt(i.rational[1]), BigInt(i.rational[0]) * BigInt(i.radical)]);
            return this.clone({ rational: r, radical: this.radical * i.radical });
          }
          pow(i) {
            if (this.isNaN) return this;
            if (typeof i == "number" && isNaN(i)) return this.clone(NaN);
            if (i instanceof $e) {
              if (i.isNaN) return this.clone(NaN);
              if (i.isZero) return this.clone(1);
              if (i.isOne) return this;
              if (i.im) i = { re: i.re, im: i.im };
              else {
                if (i instanceof ot && i.radical === 1 && i.rational[0] == 1) return this.root(i.rational[0]);
                i = i.re;
              }
            }
            if (i === 0.5) return this.sqrt();
            if (typeof i == "object" && ("re" in i || "im" in i)) return this.factory(this.bignumRe).pow(i);
            if (this.isPositiveInfinity) {
              if (i === -1) return this.clone(0);
              if (i === 1 / 0) return this.clone(1 / 0);
              if (i === -1 / 0) return this.clone(0);
            } else if (this.isNegativeInfinity && i === 1 / 0) return this.clone(NaN);
            if ((i === 1 / 0 || i === -1 / 0) && (this.isOne || this.isNegativeOne)) return this.clone(NaN);
            if (i === 1) return this;
            if (i === -1) return this.inv();
            if (i === 0) return this.clone(1);
            if (this.isZero) {
              if (i > 0) return this;
              if (i < 0) return this.factory({ im: 1 / 0 });
            }
            if (i < 0) return this.pow(-i).inv();
            if (i % 1 === 0.5) return this.pow(Math.floor(i)).mul(this.sqrt());
            if (this.radical > ie || this.rational[0] > ie || this.rational[0] < -ie || this.rational[1] > ie) return this.factory(this.bignumRe).pow(i);
            if (this.sign < 0) {
              if (Number.isInteger(i)) {
                let r = i % 2 === 0 ? 1 : -1;
                return this.clone({ rational: Ne(this.rational) ? [r * (-this.rational[0]) ** i, this.rational[1] ** i] : [BigInt(r) * (-this.rational[0]) ** BigInt(i), this.rational[1] ** BigInt(i)], radical: this.radical ** i });
              }
              return this.factory({ im: (-this.re) ** i });
            } else if (Number.isInteger(i)) return this.clone({ rational: Ne(this.rational) ? [this.rational[0] ** i, this.rational[1] ** i] : [BigInt(this.rational[0]) ** BigInt(i), this.rational[1] ** BigInt(i)], radical: this.radical ** i });
            return this.factory(this.bignumRe).pow(i);
          }
          root(i) {
            if (i === 0) return this.clone(NaN);
            if (this.isNaN) return this;
            if (this.isZero) return this;
            if (i === 1) return this;
            if (i === -1) return this.inv();
            if (i < 0) return this.root(-i).inv();
            if (i % 1 === 0.5) return this.root(Math.floor(i)).sqrt();
            if (this.radical === 1) {
              if (this.sign > 0) {
                let r = this.re;
                if (Number.isInteger(r)) {
                  if (r > 0) {
                    let n = Math.pow(r, 1 / i);
                    if (Number.isInteger(n)) return this.clone(n);
                  }
                  return this.factory(this.bignumRe).root(i);
                }
              }
              return this.factory(this.bignumRe).root(i);
            }
            if (this.sign < 0) return this.factory({ im: Math.pow(-this.re, 1 / i) });
            if (this.radical > ie || this.rational[0] > ie || this.rational[0] < -ie || this.rational[1] > ie) return this.factory(this.bignumRe).root(i);
            if (this.rational[1] == 1) {
              let r = Math.pow(this.rational[0], 1 / i);
              if (Number.isInteger(r)) return this.clone(r);
            }
            return this.factory(this.bignumRe).root(i);
          }
          sqrt() {
            if (this.isZero || this.isOne) return this;
            if (this.radical === 1) if (Ne(this.rational)) {
              let [i, r] = this.rational;
              return i * r > ie ? this.factory(this.bignumRe).sqrt() : i > 0 ? this.clone({ radical: i * r, rational: [1, r] }) : this.factory({ im: Math.sqrt(-i * r) / r });
            } else return this.factory(this.bignumRe).sqrt();
            if (this.sign > 0) {
              let i = Math.sqrt(this.re);
              if (Number.isInteger(i)) return this.clone(i);
            }
            return this.factory(this.bignumRe).sqrt();
          }
          gcd(i) {
            if (!(i instanceof ot)) return i.gcd(this);
            if (this.isOne || i.im !== 0 || i.isOne) return this.clone(1);
            let r = dl(this.rational, i.rational), n = dt(this.radical, i.radical);
            return this.clone({ rational: r, radical: n });
          }
          abs() {
            return this.sign === -1 ? this.neg() : this;
          }
          ln(i) {
            return this.isZero ? this.clone(NaN) : this.isPositiveInfinity ? this.clone(1 / 0) : this.sign < 0 ? this.clone(NaN) : this.isOne ? this.clone(0) : this.isNegativeOne ? this.factory({ im: Math.PI }) : this.factory(this.bignumRe).ln(i);
          }
          exp() {
            return this.isNaN ? this.clone(NaN) : this.isZero ? this.clone(1) : this.isNegativeInfinity ? this.clone(0) : this.isPositiveInfinity ? this.clone(1 / 0) : this.factory(this.bignumRe).exp();
          }
          floor() {
            return this.isNaN ? this.clone(NaN) : this.type === "integer" ? this : this.clone(Math.floor(this.re));
          }
          ceil() {
            return this.isNaN ? this.clone(NaN) : this.type === "integer" ? this : this.clone(Math.ceil(this.re));
          }
          round() {
            return this.isNaN ? this.clone(NaN) : this.type === "integer" ? this : this.clone(Math.round(this.re));
          }
          eq(i) {
            return typeof i == "number" ? this.radical === 1 && vr(this.rational) && this.rational[0] == i : i instanceof ot ? this.radical === i.radical && this.rational[0] == i.rational[0] && this.rational[1] == i.rational[1] : i.im === 0 && i.re === this.re;
          }
          lt(i) {
            return this.im, typeof i == "number" ? this.re < i : this.re < i.re;
          }
          lte(i) {
            return this.im, typeof i == "number" ? this.re <= i : this.re <= i.re;
          }
          gt(i) {
            return this.im, typeof i == "number" ? this.re > i : this.re > i.re;
          }
          gte(i) {
            return this.im, typeof i == "number" ? this.re >= i : this.re >= i.re;
          }
          static sum(i, r, n) {
            if (i.length === 1) return i;
            if (i.some((u) => !u.isExact)) {
              if (i.length === 2) return [i[0].add(i[1])];
              let u = r(0);
              for (let c of i) u = u.add(c);
              return [u];
            }
            let a = 0, s = [0, 1], o = [];
            for (let u of i) {
              if (u.isNaN) return [new ot(NaN, r, n)];
              if (!u.isZero) if (a += u.im, u instanceof ot) {
                let c = u.rational;
                if (u.radical === 1) s = xr(s, c);
                else {
                  let f = o.findIndex((p) => p.radical === u.radical);
                  f === -1 ? o.push({ multiple: c, radical: u.radical }) : o[f].multiple = xr(o[f].multiple, c);
                }
              } else I(u.type, "integer"), s = xr(s, [u.re, 1]);
            }
            if (li(s) && o.length === 0) return a === 0 ? [new ot(0, r, n)] : [r({ im: a })];
            let l = [];
            return a !== 0 && l.push(r({ im: a })), o.length === 0 ? l.push(new ot({ rational: s }, r, n)) : (o.push({ multiple: s, radical: 1 }), l.push(...o.map((u) => new ot({ rational: u.multiple, radical: u.radical }, r, n)))), l;
          }
        };
        function ui(e) {
          let t = e.numericValue;
          if (t === null || typeof t == "number" && !Number.isFinite(t) || t instanceof $e && (t.isNaN || t.isPositiveInfinity || t.isNegativeInfinity)) return;
          if (typeof t == "number") return Number.isInteger(t) ? [t, 1] : void 0;
          let i = t.type;
          if (i !== "finite_integer" && i !== "finite_rational" || t.im !== 0) return;
          if (t instanceof Ve) return t.radical !== 1 ? void 0 : t.rational;
          let r = t.bignumRe;
          if (r !== void 0 && Number.isInteger(r)) return [Pe(r), BigInt(1)];
          let n = t.re;
          if (Number.isInteger(n)) return [n, 1];
        }
        function Bi(e) {
          if (e == null) return null;
          if (typeof e == "bigint") return e;
          if (typeof e == "number" && Number.isInteger(e)) return BigInt(e);
          if (Qi(e)) {
            let t = e.numericValue;
            if (t === null) return null;
            if (typeof t == "number") return Number.isInteger(t) ? BigInt(t) : null;
            if (t.im !== 0) return null;
            let i = t.bignumRe;
            return i != null && i.isInteger() ? Pe(i) : Number.isInteger(t.re) ? BigInt(t.re) : null;
          }
          return e instanceof te || typeof e == "string" ? Pe(e) : e instanceof Y ? e.im === 0 ? Pe(e.re) : null : Dh(e);
        }
        function yl(e) {
          if (e == null) return null;
          let t = typeof e == "number" ? e : e.numericValue;
          if (t === null) return null;
          if (typeof t == "number") return e.engine.bignum(t);
          if (t.im !== 0) return null;
          let i = t.bignumRe ?? t.re;
          return typeof i == "number" && isNaN(i) ? null : e.engine.bignum(i);
        }
        function we(e) {
          if (e == null) return null;
          if (typeof e == "number") return Number.isInteger(e) && e >= -ie && e <= ie ? e : null;
          let t = e.numericValue;
          if (t === null) return null;
          if (typeof t == "number") return Number.isInteger(t) && t >= -ie && t <= ie ? t : null;
          if (t.im !== 0) return null;
          let i = t.re;
          return Number.isInteger(i) && i >= -ie && i <= ie ? Number(i) : null;
        }
        function Q(e) {
          let t = (e == null ? void 0 : e.numericValue) ?? void 0;
          return t === void 0 ? null : Math.round(typeof t == "number" ? t : t.re);
        }
        function Ce(e) {
          if (e == null) return null;
          let t = e.numericValue;
          if (t === null) return null;
          if (typeof t == "number") return BigInt(Math.round(t));
          let i = t.bignumRe ?? t.re;
          return typeof i == "number" ? BigInt(Math.round(i)) : Pe(i.round());
        }
        function at(e) {
          if (e.symbol && !e.isConstant) return 1;
          if (e.operator === "Power" && e.op2.isNumberLiteral) {
            if (at(e.op1) === 0) return 0;
            let t = we(e.op2);
            return t !== null && t > 0 ? t : 0;
          }
          if (e.operator === "Multiply") {
            let t = 0;
            for (let i of e.ops) {
              let r = at(i);
              t = t + r;
            }
            return t;
          }
          if (e.operator === "Add" || e.operator === "Subtract") {
            let t = 0;
            for (let i of e.ops) t = Math.max(t, at(i));
            return t;
          }
          return e.operator === "Negate" || e.operator === "Divide" ? at(e.op1) : 0;
        }
        function Ct(e) {
          if (e.symbol && !e.isConstant) return 1;
          if (e.operator === "Power" && e.op2.isNumberLiteral) {
            if (Ct(e.op1) === 0) return 0;
            let t = we(e.op2);
            return t !== null && t > 0 ? t : 0;
          }
          if (e.operator === "Multiply" || e.operator === "Add" || e.operator === "Subtract") {
            let t = 0;
            for (let i of e.ops) t = Math.max(t, at(i));
            return t;
          }
          return e.operator === "Negate" || e.operator === "Divide" ? Ct(e.op1) : 0;
        }
        function bl(e) {
          return e.symbol && !e.isConstant ? e.symbol : e.ops ? e.ops.map((t) => bl(t)).join(" ").trim() : "";
        }
        function vl(e) {
          return bl(e).split(" ").reverse().join(" ").trim();
        }
        function de(e, t, i, r) {
          if (((e == null ? void 0 : e.numericValue) ?? null) === null) return;
          let n = e.engine, a;
          if (e.im !== 0) a = r == null ? void 0 : r(n.complex(e.re, e.im));
          else {
            let s = e.bignumRe;
            if (s !== void 0 && Le(n) && i) a = i(s);
            else {
              let o = e.re;
              Le(n) && i ? a = i(n.bignum(o)) : a = t(o);
            }
          }
          if (a !== void 0) return a instanceof Y ? n.number(n._numericValue({ re: a.re, im: a.im })) : n.number(a);
        }
        function Si(e, t, i, r, n) {
          if (e.numericValue === null || t.numericValue === null) return;
          let a = e.engine, s;
          if ((e.im !== 0 || t.im !== 0) && (s = n == null ? void 0 : n(a.complex(e.re, e.im), a.complex(t.re, t.im))), s === void 0 && r) {
            let o = e.bignumRe, l = t.bignumRe;
            (o !== void 0 || l !== void 0) && (o ?? (o = a.bignum(e.re)), l ?? (l = a.bignum(t.re)), s = r(o, l));
          }
          if (s === void 0) {
            let o = e.re, l = t.re;
            !isNaN(o) && !isNaN(l) && (Le(a) && r ? s = r(a.bignum(e.bignumRe ?? o), a.bignum(t.bignumRe ?? l)) : s = i(o, l));
          }
          if (s !== void 0) return s instanceof Y ? a.number(a._numericValue({ re: a.chop(s.re), im: a.chop(s.im) })) : a.number(a.chop(s));
        }
        function xl(e) {
          return e.operator === "Sqrt" || e.operator === "Power" && e.op2.im === 0 && e.op2.re === 0.5 || e.operator === "Root" && e.op2.im === 0 && e.op2.re === 2;
        }
        function Nl(e) {
          if (xl(e)) return ui(e.op1) ?? null;
          if (e.operator === "Divide" && e.op1.is(1) && xl(e.op2)) {
            let t = e.op2.re;
            return Number.isInteger(t) ? [1, t] : null;
          }
          return null;
        }
        function Zi(e, t) {
          let i = e.engine, r = e.isCanonical && t.isCanonical, n = () => i._fn("Power", [e, t], { canonical: r });
          if (e.operator === "Power") {
            let [o, l] = e.ops;
            return i._fn("Power", [o, i.box(["Multiply", l, t], { canonical: r || "Power" })]);
          }
          if (t.isFunctionExpression || t.symbol !== null || !t.type.matches("number")) return n();
          if (e.isNumberLiteral && e.is(0)) return t.type.matches("imaginary") || t.isNaN || t.is(0) ? i.NaN : t.isInfinity ? t.isPositive ? i.Zero : t.isNegative ? i.ComplexInfinity : i.NaN : t.isGreater(0) ? i.Zero : t.isLess(0) ? i.ComplexInfinity : n();
          let a = e.type.matches("number") && (e.isFunctionExpression === !1 || e.operator === "Negate");
          if (t.is(0)) return a && e.isFinite !== void 0 ? e.isFinite ? i.One : i.NaN : n();
          if (a && e.is(1)) return t.isFinite ? i.One : i.NaN;
          if (t.is(1) && e.type.matches("number")) return e;
          if (t.is(-1)) {
            if (a) {
              if (e.isInfinity && (e.isNegative || e.isPositive)) return i.Zero;
              if (e.is(-1)) return i.NegativeOne;
              if (e.is(1)) return i.One;
            }
            return e.isCanonical ? e.inv() : i._fn("Power", [e, i.number(-1)], { canonical: !1 });
          }
          if (t.isInfinity && a) return t.isPositive ? e.is(-1) ? i.NaN : e.isInfinity ? i.ComplexInfinity : e.isNaN ? i.NaN : e.isReal ? e.isGreater(1) ? i.PositiveInfinity : e.isLess(-1) ? i.ComplexInfinity : i.Zero : n() : t.isNegative ? e.is(-1) ? i.NaN : e.isInfinity ? i.Zero : e.isNaN ? i.NaN : e.isReal ? e.isGreater(0) ? e.isLess(1) ? i.PositiveInfinity : i.Zero : e.isGreater(-1) ? i.ComplexInfinity : i.Zero : n() : i.NaN;
          if (e.isNumberLiteral && e.isInfinity) {
            if (t.type.matches("imaginary")) return i.NaN;
            if (t.type.matches("complex") && !isNaN(t.re)) {
              if (t.re > 0) return i.ComplexInfinity;
              if (t.re < 0) return i.Zero;
            }
          }
          if (t.is(0.5)) return e.isCanonical ? Nr(e, 2) : i._fn("Sqrt", [e], { canonical: !1 });
          let s = ui(t);
          return s !== void 0 && s[0] === 1 && s[1] !== 1 ? e.isCanonical ? Nr(e, i.number(s[1])) : i._fn("Root", [e, i.number(s[1])], { canonical: !1 }) : n();
        }
        function Nr(e, t) {
          let i = e.engine, r;
          if (typeof t == "number" ? r = t : t.isNumberLiteral && t.im === 0 && (r = t.re), r === 1) return e;
          if (r === 2) {
            if (e.isNumberLiteral && e.type.matches("rational") && e.re < ie) {
              let n = e.sqrt();
              if (typeof n.numericValue == "number" || n.numericValue.isExact) return n;
            }
            return i._fn("Sqrt", [e], { canonical: e.isCanonical });
          }
          return i._fn("Root", [e, typeof t == "number" ? i.number(t) : t], { canonical: e.isCanonical && (typeof t == "number" || t.isCanonical) });
        }
        function Ye(e, t, { numericApproximation: i }) {
          if (!e.isCanonical || typeof t != "number" && !t.isCanonical) return e.engine._fn("Power", [e, e.engine.box(t)], { canonical: !1 });
          if (i && e.isNumberLiteral) {
            if (typeof t == "number") return de(e, (s) => Math.pow(s, t), (s) => s.pow(t), (s) => s.pow(t)) ?? Ye(e, t, { numericApproximation: !1 });
            if (t.isNumberLiteral) return Si(e, t, (s, o) => Math.pow(s, o), (s, o) => s.pow(o), (s, o) => s.pow(o)) ?? Ye(e, t, { numericApproximation: !1 });
          }
          let r = e.engine;
          typeof t != "number" && (t = t.canonical);
          let n = Zi(e, r.box(t));
          if (n.operator !== "Power") return n;
          let a = typeof t == "number" ? t : t.im === 0 ? t.re : void 0;
          if (e.symbol === "ComplexInfinity") return r.NaN;
          if (e.symbol === "ExponentialE") {
            let s = Cn(t);
            if (s !== void 0) {
              if (s = fu(s), s !== void 0) return r.function("Cos", [s]).add(r.function("Sin", [s]).mul(r.I)).simplify();
            } else {
              if (typeof t == "number") return r.number(r._numericValue(r.E.N().numericValue).pow(t));
              if (t.isNumberLiteral) return r.number(r._numericValue(r.E.N().numericValue).pow(t.numericValue));
            }
          }
          if (e.operator === "Power") {
            let [s, o] = e.ops;
            return Ye(s, o.mul(t), { numericApproximation: i });
          }
          if (e.operator === "Divide") {
            let [s, o] = e.ops;
            return Ye(s, t, { numericApproximation: i }).div(Ye(o, t, { numericApproximation: i }));
          }
          if (e.operator === "Negate" && a !== void 0) return a % 2 === 0 ? Ye(e.op1, t, { numericApproximation: i }) : Ye(e.op1, t, { numericApproximation: i }).neg();
          if (e.operator === "Sqrt") return a === 2 ? e.op1 : a !== void 0 && a % 2 === 0 ? e.op1.pow(a / 2) : Ye(e.op1, t, { numericApproximation: i }).sqrt();
          if (e.operator === "Exp") return Ye(r.E, e.op1.mul(t), { numericApproximation: i });
          if (e.operator === "Multiply") {
            let s = e.ops.map((o) => Ye(o, t, { numericApproximation: i }));
            return r._fn("Multiply", s);
          }
          if (typeof t != "number" && t.isNumberLiteral) {
            let s = ui(t);
            if (s !== void 0 && s[0] === 1) return qa(e, r.number(s[1]), { numericApproximation: i });
          }
          if (e.operator === "Root") {
            let [s, o] = e.ops;
            return Ye(s, r.box(t).div(o), { numericApproximation: i });
          }
          if (e.isNumberLiteral && Number.isInteger(a)) {
            let s = e.numericValue;
            return typeof s == "number" ? de(e, (o) => Math.pow(o, a), (o) => o.pow(a), (o) => o.pow(a)) ?? r._fn("Power", [e, r.box(t)]) : r.number(s.pow(a));
          }
          return r._fn("Power", [e, r.box(t)]);
        }
        function qa(e, t, { numericApproximation: i }) {
          var r, n;
          if (!e.isCanonical || !t.isCanonical) return e.engine._fn("Root", [e, t], { canonical: !1 });
          if (i && e.isNumberLiteral && t.isNumberLiteral) {
            let a = e.isNegative, s = t.isEven;
            return a && (e = e.neg()), Si(e, t, (o, l) => {
              let u = Math.pow(o, 1 / l);
              return a && !s ? -u : u;
            }, (o, l) => {
              let u = o.pow(l.pow(-1));
              return a && !s ? u.neg() : u;
            }, (o, l) => {
              let u = o.pow(typeof l == "number" ? 1 / l : l.inverse());
              return a && !s ? u.neg() : u;
            }) ?? qa(e, t, { numericApproximation: !1 });
          }
          if (e.isNumberLiteral && t.isNumberLiteral && t.isInteger) {
            let a = typeof t == "number" ? t : t.im === 0 ? t.re : void 0;
            if (a !== void 0) if (typeof e.numericValue == "number") {
              let s = (r = e.engine._numericValue(e.numericValue)) == null ? void 0 : r.root(a);
              if (s != null && s.isExact) return e.engine.number(s);
            } else {
              let s = (n = e.numericValue.asExact) == null ? void 0 : n.root(a);
              if (s != null && s.isExact) return e.engine.number(s);
            }
          }
          return e.engine._fn("Root", [e, t]);
        }
        var Gi = 1e5, Ph = { Sin: !0, Cos: !0, Tan: !0, Cot: !0, Sec: !0, Csc: !0, Sinh: !0, Cosh: !0, Tanh: !0, Coth: !0, Sech: !0, Csch: !0, Arcsin: !0, Arccos: !0, Arctan: !0, Arccot: !0, Arcsec: !0, Arccsc: !0, Arcsinh: !0, Arccosh: !0, Arctanh: !0, Arccoth: !0, Arccsch: !0, Arcsech: !0 };
        function Fh(e) {
          return !e || typeof e != "string" ? !1 : e in Ph;
        }
        function Da(e, t) {
          let i = at(e), r = at(t);
          if (i !== r) return r - i;
          let n = Ct(e), a = Ct(t);
          if (n !== a) return a - n;
          let s = vl(e), o = vl(t);
          if (s || o) {
            if (!s) return 1;
            if (!o || s < o) return -1;
            if (s > o) return 1;
          }
          return Be(e, t);
        }
        var _l = ["integer", "rational", "radical", "real", "complex", "constant", "symbol", "multiply", "divide", "add", "trig", "fn", "power", "string", "other"];
        function wl(e) {
          if (typeof e.numericValue == "number") return Number.isInteger(e.numericValue) ? "integer" : "real";
          if (e.numericValue) {
            let t = e.numericValue.type;
            return t === "integer" || t === "finite_integer" ? "integer" : t === "rational" || t === "finite_rational" ? "rational" : t === "real" || t === "finite_real" ? "real" : t === "complex" || t === "finite_complex" || t === "imaginary" || t === "finite_number" ? "complex" : t === "non_finite_number" ? "constant" : t === "number" ? "real" : "other";
          }
          return e.symbol === "ImaginaryUnit" ? "complex" : Nl(e) ? "radical" : e.symbol && e.isConstant ? "constant" : e.symbol ? "symbol" : Fh(e.operator) ? "trig" : e.operator === "Add" ? "add" : e.operator === "Power" || e.operator === "Root" ? "power" : e.operator === "Multiply" || e.operator === "Negate" ? "multiply" : e.operator === "Divide" ? "divide" : e.operator === "Rational" ? "rational" : e.operator === "Complex" ? e.im !== 0 ? "complex" : "real" : e.operator === "Sqrt" ? e.op1.isNumberLiteral && (e.op1.isInteger || e.op1.isRational) ? "radical" : "power" : e.ops ? "fn" : e.string ? "string" : "other";
        }
        function Be(e, t) {
          var n, a;
          if (e === t) return 0;
          let i = wl(e), r = wl(t);
          if (i !== r) return _l.indexOf(i) - _l.indexOf(r);
          if (i === "complex") {
            let [s, o] = Sl(e), [l, u] = Sl(t);
            return o !== u ? o - u : s - l;
          }
          if (i === "integer" || i === "rational" || i === "real") {
            let s = e.numericValue, o = t.numericValue;
            s === null && e.operator === "Rational" && (s = e.op1.re / e.op2.re), o === null && t.operator === "Rational" && (o = t.op1.re / t.op2.re);
            let l = typeof s == "number" ? s : s.re, u = typeof o == "number" ? o : o.re;
            return l - u;
          }
          if (i === "radical") return Be(e.op1, t.op1);
          if (i === "constant" || i === "symbol") return e.symbol === t.symbol ? 0 : e.symbol > t.symbol ? 1 : -1;
          if (i === "add") {
            let s = e.ops, o = t.ops;
            if (s.length !== o.length) return o.length - s.length;
            for (let l = 0; l < s.length; l++) {
              let u = Be(s[l], o[l]);
              if (u !== 0) return u;
            }
            return 0;
          }
          if (i === "power") {
            let s = at(e), o = at(t);
            if (s !== o) return o - s;
            let l = Ct(e), u = Ct(t);
            return l !== u ? l - u : Be(e.op1, t.op1);
          }
          if (i === "multiply") {
            let s = at(e), o = at(t);
            if (s !== o) return o - s;
            let l = Ct(e), u = Ct(t);
            if (l !== u) return l - u;
            let c = e.ops, f = t.ops;
            if (c.length !== f.length) return f.length - c.length;
            for (let p = 0; p < c.length; p++) {
              let g = Be(c[p], f[p]);
              if (g !== 0) return g;
            }
            return 0;
          }
          if (i === "divide") {
            let s = at(e.op1), o = at(t.op1);
            if (s !== o) return o - s;
            let l = Ct(e.op1), u = Ct(t.op1);
            if (l !== u) return l - u;
            let c = Be(e.op1, t.op1);
            return c !== 0 ? c : Be(e.op2, t.op2);
          }
          if (i === "fn" || i === "trig") {
            if (e.operator == t.operator && e.nops === 1 && t.nops === 1) return Be(e.op1, t.op1);
            let s = ((n = e.operatorDefinition) == null ? void 0 : n.complexity) ?? Gi, o = ((a = t.operatorDefinition) == null ? void 0 : a.complexity) ?? Gi;
            return s === o ? e.operator === t.operator ? Fa(e) - Fa(t) : e.operator < t.operator ? 1 : -1 : s - o;
          }
          return i === "string" ? e.string === t.string ? 0 : t.string < e.string ? -1 : 1 : (e.complexity ?? Gi) - (t.complexity ?? Gi);
        }
        function kl(e, { recursive: t = !1 }) {
          if (e.isCanonical || !e.ops) return e;
          let i = e.ops;
          return t && (i = i.map((r) => kl(r, { recursive: t }))), i = Pa(e.operator, i), e.engine._fn(e.operator, i, { canonical: !1 });
        }
        function Pa(e, t) {
          if (t.length === 0) return t;
          let i = t[0].engine;
          if (e === "Add") return [...t].sort(Da);
          if (e === "Multiply") return [...t].sort(Be);
          let r = i.lookupDefinition(e);
          return !r || !Te(r) || !r.operator.commutative ? t : r.operator.commutativeOrder ? [...t].sort(r.operator.commutativeOrder) : [...t].sort(Be);
        }
        function Fa(e) {
          return e.ops ? 1 + [...e.ops].reduce((t, i) => t + Fa(i), 0) : 1;
        }
        function Sl(e) {
          if (e.symbol === "ImaginaryUnit") return [0, 1];
          if (e.numericValue) {
            if (typeof e.numericValue == "number") return [e.numericValue, 0];
            let t = e.numericValue;
            return [t.re, t.im];
          }
          if (e.operator === "Complex") {
            let t = e.op1.numericValue;
            if (t === null) return [0, 0];
            let i = typeof t == "number" ? t : t.re, r = e.op2.numericValue;
            if (r === null) return [0, 0];
            let n = typeof r == "number" ? r : r.re;
            return [i, n];
          }
          return [0, 0];
        }
        var Lh = /* @__PURE__ */ new Set(["engine", "name", "description", "examples", "wikidata", "url", "lazy", "scoped", "broadcastable", "associative", "commutative", "commutativeOrder", "idempotent", "involution", "pure", "inferredSignature", "signature", "type", "sgn", "even", "complexity", "canonical", "evaluate", "evaluateAsync", "evalDimension", "compile", "eq", "neq", "cmp", "collection"]), La = class {
          constructor(e, t, i) {
            d(this, "engine");
            d(this, "name");
            d(this, "description");
            d(this, "url");
            d(this, "wikidata");
            d(this, "broadcastable", !1);
            d(this, "associative", !1);
            d(this, "commutative", !1);
            d(this, "commutativeOrder");
            d(this, "idempotent", !1);
            d(this, "involution", !1);
            d(this, "pure", !0);
            d(this, "complexity", Gi);
            d(this, "lazy", !1);
            d(this, "scoped", !1);
            d(this, "signature");
            d(this, "inferredSignature", !0);
            d(this, "type");
            d(this, "sgn");
            d(this, "eq");
            d(this, "neq");
            d(this, "even");
            d(this, "canonical");
            d(this, "evaluate");
            d(this, "evaluateAsync");
            d(this, "evalDimension");
            d(this, "compile");
            d(this, "collection");
            this.name = t, this.engine = e, i.signature ? (this.inferredSignature = !1, this.signature = i.signature instanceof O ? i.signature : new O(i.signature, e._typeResolver)) : this.signature = new O("(any*) -> unknown"), this.update(i), e.listenToConfigurationChange(this);
          }
          toJSON() {
            let e = { name: this.name };
            return this.wikidata && (e.wikidata = this.wikidata), this.description && (e.description = this.description), this.url && (e.url = this.url), e.broadcastable = this.broadcastable, e.associative = this.associative, e.commutative = this.commutative, e.idempotent = this.idempotent, e.involution = this.involution, e.pure = this.pure, e.lazy = this.lazy, e.complexity = this.complexity, e.scoped = this.scoped, e.signature = this.signature.toString(), e.inferredSignature = this.inferredSignature, this.collection && (e.collection = this.collection), e;
          }
          infer(e) {
            let t = new O(e, this.engine._typeResolver);
            if (!t.matches(this.signature)) throw new Error(`Operator Definition "${this.name}": inferred signature "${t}" does not match current signature "${this.signature}"`);
            this.inferredSignature && (this.signature = t);
          }
          update(e) {
            if (this.engine.strict) {
              for (let n in e) if (!Lh.has(n)) throw new Error(`Operator Definition "${this.name}": unexpected key "${n}"`);
            }
            if ("name" in e && e.name !== this.name) throw new Error(`Operator Definition "${this.name}": cannot change name to "${e.name}"`);
            if ("engine" in e && e.engine !== this.engine) throw new Error(`Operator Definition "${this.name}": cannot change engine`);
            this.lazy = e.lazy ?? this.lazy, this.scoped = e.scoped ?? this.scoped;
            let t = e.idempotent ?? this.idempotent, i = e.involution ?? this.involution;
            if (t && i) throw new Error(`Operator Definition "${this.name}": the 'idempotent' and 'involution' flags are mutually exclusive`);
            if (this.idempotent = t, this.involution = i, this.description = e.description ?? this.description, this.collection = e.collection ?? this.collection, this.url = e.url ?? this.url, this.wikidata = e.wikidata ?? this.wikidata, this.broadcastable = e.broadcastable ?? this.broadcastable, this.associative = e.associative ?? this.associative, this.commutative = e.commutative ?? this.commutative, this.commutativeOrder = e.commutativeOrder ?? this.commutativeOrder, this.commutativeOrder && !this.commutative) throw new Error(`Operator Definition "${this.name}": the 'commutativeOrder' handler requires the 'commutative' flag`);
            if (e.canonical && (e.associative || e.commutative || e.idempotent || e.involution)) throw new Error(`Operator Definition "${this.name}": the 'canonical' handler is incompatible with the 'associative', 'commutative', 'idempotent', and 'involution' flags`);
            if (this.pure = e.pure ?? this.pure, this.complexity = e.complexity ?? this.complexity, e.signature) {
              let n = e.signature, a = e.signature instanceof O ? e.signature : this.engine.type(e.signature);
              if (n && !a.matches(this.engine.type(n))) throw a.matches(this.engine.type(n)), new Error(`Operator Definition "${this.name}": signature "${a}" does not match "${n}"`);
              this.signature = a, "inferredSignature" in e && (this.inferredSignature = e.inferredSignature);
            }
            if (this.type = e.type ?? this.type, this.evaluateAsync = e.evaluateAsync ?? this.evaluateAsync, this.canonical = e.canonical ?? this.canonical, this.evalDimension = e.evalDimension ?? this.evalDimension, this.sgn = e.sgn ?? this.sgn, this.even = e.even ?? this.even, this.compile = e.xcompile ?? this.compile, this.eq = e.eq ?? this.eq, this.neq = e.neq ?? this.neq, this.scoped = e.scoped ?? this.scoped, this.lazy = e.lazy ?? this.lazy, e.collection && (this.collection = ul(e.collection)), this.collection) {
              let n = ai(this.signature.type);
              if (!n) throw new Error(`Operator Definition "${this.name}": a collection handler is defined, but the signature "${this.signature}" does not have a result type`);
              if (!I(n, "collection")) throw new Error(`Operator Definition "${this.name}": a collection handler is defined, but the signature "${this.signature}" is not a collection type`);
              if (I(n, "indexed_collection") && !this.collection.at) throw new Error(`Operator Definition "${this.name}" returns an indexed collection, but the 'at' handler is missing`);
            }
            let r;
            if (e.evaluate && typeof e.evaluate != "function") {
              let n = this.scoped ? { parent: this.engine.context.lexicalScope, bindings: /* @__PURE__ */ new Map() } : void 0, a = this.engine.box(e.evaluate, { canonical: !1, scope: n });
              if (!a.isValid) throw Error(`Invalid function ${a.toString()}`);
              let s = _e(a);
              r = (o) => s(o), Object.defineProperty(r, "toString", { value: () => a.toString() });
            } else r = e.evaluate ?? this.evaluate;
            this.evaluate = r;
          }
          onConfigurationChange() {
          }
        };
        function Ti(e) {
          if (e.operator === "Interval") {
            let t = e.op1, i = e.op2, r = !1, n = !1;
            t.operator === "Open" ? (r = !0, t = t.op1) : t.operator === "Closed" && (t = t.op1), i.operator === "Open" ? (n = !0, i = i.op1) : i.operator === "Closed" && (i = i.op1);
            let a = t.N(), s = i.N();
            return !a.isNumberLiteral || !s.isNumberLiteral ? void 0 : { start: a.re, openStart: r, end: s.re, openEnd: n };
          }
          if (e.symbol === "EmptySet") return { start: 0, openStart: !0, end: 0, openEnd: !0 };
          if (e.symbol === "RealNumbers") return { start: -1 / 0, openStart: !1, end: 1 / 0, openEnd: !1 };
          if (e.symbol === "NegativeNumbers") return { start: -1 / 0, openStart: !1, end: 0, openEnd: !0 };
          if (e.symbol === "NonPositiveNumbers") return { start: -1 / 0, openStart: !1, end: 0, openEnd: !1 };
          if (e.symbol === "PositiveNumbers") return { start: 0, openStart: !0, end: 1 / 0, openEnd: !1 };
          if (e.symbol === "NonNegativeNumbers") return { start: 0, openStart: !1, end: 1 / 0, openEnd: !1 };
        }
        var ci = class extends Error {
          constructor({ message: t, value: i, cause: r } = {}) {
            super(t ?? "Operation canceled");
            d(this, "cause");
            d(this, "value");
            i && (this.value = i), this.cause = r, this.name = "CancellationError";
          }
        };
        async function vn(e, t, i) {
          let r = performance.now();
          for (; ; ) {
            let n = performance.now(), a = 16;
            for (; performance.now() - n < a; ) {
              let { done: s, value: o } = e.next();
              if (s) return o;
              if (i != null && i.aborted) throw new ci({ value: o, cause: i.reason });
              if (performance.now() - r >= t) throw new ci({ value: o, cause: "timeout", message: `Timeout exceeded (${t}ms)` });
            }
            await new Promise((s) => setTimeout(s, 0));
          }
        }
        function xn(e, t) {
          let i = Date.now();
          for (; ; ) {
            let { done: r, value: n } = e.next();
            if (r) return n;
            if (Date.now() - i >= t) throw new ci({ value: n, cause: "timeout", message: `Timeout exceeded (${t}ms)` });
          }
        }
        function Ht(e, t, i) {
          return t.every((r) => r.isCanonical) ? t : t.map((r) => e.box(r, { scope: i }));
        }
        var _r = 50, zh = { List: { complexity: 8200, signature: "(any*) -> list", type: (e, { engine: t }) => K(`list<${O.widen(...e.map((i) => i.type))}>`), canonical: Rh, lazy: !0, evaluate: (e, { engine: t, materialization: i }) => {
          if (i) return t._fn("List", za(e).map((r) => r.evaluate({ materialization: i })));
        }, eq: El, collection: Aa() }, Set: { complexity: 8200, signature: "(any*) -> set", type: (e, { engine: t }) => K(`set<${O.widen(...e.map((i) => i.type))}>`), canonical: Vh, eq: (e, t) => {
          if (e.operator !== t.operator || e.nops !== t.nops) return !1;
          let i = (r) => t.ops.some((n) => r.isSame(n));
          return e.ops.every(i);
        }, collection: { ...Aa(), at: void 0, indexWhere: void 0 } }, Tuple: { description: "A fixed number of heterogeneous elements", complexity: 8200, signature: "(any*) -> tuple", type: (e) => K(`tuple<${e.map((t) => t.type).join(", ")}>`), canonical: (e, { engine: t }) => t.tuple(...e), eq: El, collection: { ...Aa(), keys: (e) => ["first", "second", "last"] } }, KeyValuePair: { description: "A key/value pair", complexity: 8200, signature: "(key: string, value: any) -> tuple<string, unknown>", type: ([e, t]) => K(`tuple<string, ${t.type}>`), canonical: (e, { engine: t }) => {
          let [i, r] = cs(t, e, ["string", "any"]);
          return !i.isValid || !r.isValid ? t._fn("KeyValuePair", [i, r]) : t.tuple(i, r);
        } }, Single: { description: "A tuple with a single element", complexity: 8200, signature: "(value: any) -> tuple<any>", type: ([e]) => K(`tuple<${e.type}>`), canonical: (e, { engine: t }) => t.tuple(...Yt(t, e, 1)) }, Pair: { description: "A tuple of two elements", complexity: 8200, signature: "(first: any, second: any) -> tuple<any, any>", type: ([e, t]) => K(`tuple<${e.type}, ${t.type}>`), canonical: (e, { engine: t }) => t.tuple(...Yt(t, e, 2)) }, Triple: { description: "A tuple of three elements", complexity: 8200, signature: "(first: any, second: any, third: any) -> tuple<any, any, any>", type: ([e, t, i]) => K(`tuple<${e.type}, ${t.type}, ${i.type}>`), canonical: (e, { engine: t }) => t.tuple(...Yt(t, e, 3)) }, Range: { complexity: 8200, signature: "(number, number?, step: number?) -> indexed_collection<integer>", canonical: (e, { engine: t }) => e.length === 0 ? null : e.length === 1 ? t._fn("Range", [t.One, e[0].canonical]) : e.length === 2 ? t._fn("Range", [e[0].canonical, e[1].canonical]) : t._fn("Range", [e[0].canonical, e[1].canonical, e[2].canonical.evaluate()]), eq: (e, t) => {
          if (e.operator !== t.operator) return !1;
          let [i, r, n] = bt(e), [a, s, o] = bt(t);
          return i === a && r === s && n === o;
        }, collection: { isLazy: (e) => !0, count: (e) => {
          let [t, i, r] = bt(e);
          return r === 0 ? 0 : !isFinite(t) || !isFinite(i) ? 1 / 0 : 1 + Math.max(0, Math.floor((i - t) / r));
        }, contains: (e, t) => {
          if (!t.type.matches("integer")) return !1;
          let i = t.re, [r, n, a] = bt(e);
          return a === 0 ? !1 : a > 0 ? i >= r && i <= n : i <= r && i >= n;
        }, iterator: (e) => {
          let [t, i, r] = bt(e), n = r === 0 ? 0 : Math.floor((i - t) / r) + 1, a = 1;
          return { next: () => a === n + 1 ? { value: void 0, done: !0 } : (a += 1, { value: e.engine.number(t + r * (a - 1 - 1)), done: !1 }) };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let [i, r, n] = bt(e);
          if (!(t < 1 || t > 1 + (r - i) / n)) return e.engine.number(i + n * (t - 1));
        }, indexWhere: void 0, subsetOf: (e, t) => {
          var r;
          if (t.operator === "Range") {
            let [n, a, s] = bt(e), [o, l, u] = bt(t);
            return n >= o && a <= l && s % u === 0;
          }
          if (!t.isCollection) return !1;
          let i = 1;
          for (let n of t.each()) {
            if (!e.xcontains(n) || !((r = e.at(i)) != null && r.isSame(n))) return !1;
            i++;
          }
          return !0;
        }, eltsgn: (e) => {
          let [t, i, r] = bt(e);
          return r === 0 ? "zero" : r > 0 ? t <= i ? "positive" : "negative" : t >= i ? "positive" : "negative";
        }, elttype: (e) => "finite_integer" } }, Interval: { description: "A set of real numbers between two endpoints. The endpoints may or may not be included.", complexity: 8200, lazy: !0, signature: "(number, number) -> set<real>", canonical: ([e, t], { engine: i }) => {
          if (!e || !t) return null;
          let [r, n] = cs(i, [e.canonical, t.canonical], ["number", "number"]);
          return !r.isValid || !n.isValid ? null : i._fn("Interval", [r, n]);
        }, eq: (e, t) => {
          let i = Ti(e), r = Ti(t);
          return !i || !r ? !1 : i.start === r.start && i.end === r.end && i.openStart === r.openStart && i.openEnd === r.openEnd;
        }, collection: { count: (e) => 1 / 0, iterator: (e) => {
          let t = Ti(e);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          if (t.start >= t.end) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.engine, r = 0, n = 0;
          return { next: () => {
            let a = Math.pow(2, r);
            n >= a && (r++, n = 0);
            let s = (2 * n + 1) / Math.pow(2, r + 1), o = t.start + s * (t.end - t.start);
            return n++, { value: i.number(o), done: !1 };
          } };
        }, isEmpty: (e) => {
          let t = Ti(e);
          return t ? t.openStart && t.start === t.end || t.openEnd && t.start === t.end ? !0 : t.openStart && t.openEnd ? !1 : t.start >= t.end : !1;
        }, isFinite: (e) => !1, contains: (e, t) => {
          let i = Ti(e);
          return !i || i.openStart && t.isLessEqual(i.start) || i.openEnd && t.isGreaterEqual(i.end) ? !1 : t.isGreaterEqual(i.start) && t.isLessEqual(i.end);
        }, eltsgn: (e) => {
          let t = Ti(e);
          if (!t || t.start === t.end) return "unsigned";
          if (t.start >= 0 && !t.openStart) return "non-negative";
          if (t.end <= 0 && !t.openEnd) return "non-positive";
          if (t.start > 0 && t.end > 0) return "positive";
          if (t.start < 0 && t.end < 0) return "negative";
        }, elttype: (e) => {
          let t = Ti(e);
          return t ? isFinite(t.start) && isFinite(t.end) ? "finite_real" : "real" : "never";
        } } }, Linspace: { complexity: 8200, signature: "(start: number, end: number?, count: number?) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => {
          let t = e.op3.re;
          return isFinite(t) || (t = _r), Math.max(0, Math.floor(t));
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.re, r = e.op2.re, n = e.op3.re;
          if (isFinite(n) || (n = _r), !(!isFinite(i) || !isFinite(r)) && !(t < 1 || t > n)) return e.engine.number(i + (r - i) * (t - 1) / n);
        }, iterator: (e) => {
          let t = e.op1.re, i = e.op2.re, r;
          isFinite(i) ? r = Math.max(0, isFinite(e.op3.re) ? e.op3.re : _r) : (i = t, t = 1, r = _r);
          let n = 1;
          return { next: () => n === r + 1 ? { value: void 0, done: !0 } : (n += 1, { value: e.engine.number(t + (i - t) * (n - 1 - 1) / r), done: !1 }) };
        }, contains: (e, t) => {
          if (!t.type.matches("finite_real")) return !1;
          let i = t.re, r = e.op1.re, n = e.op2.re;
          if (i < r || i > n) return !1;
          let a = e.op3.re;
          if (isFinite(a) || (a = _r), a === 0) return !1;
          let s = (n - r) / a;
          return (i - r) % s === 0;
        } } }, Contains: { description: "Return True if the collection contains the given value, False otherwise.", complexity: 8200, signature: "(collection, any) -> boolean", evaluate: ([e, t], { engine: i }) => e.xcontains(t) ? i.True : i.False }, Length: { complexity: 8200, signature: "(collection) -> integer", evaluate: ([e], { engine: t }) => e.isEmptyCollection ? t.Zero : t.number(e.xsize), sgn: ([e]) => e.isEmptyCollection ? "zero" : "positive" }, IsEmpty: { complexity: 8200, signature: "(collection) -> boolean", evaluate: ([e], { engine: t }) => e.isEmptyCollection ? t.True : t.False }, Map: { description: ["Return the collection where each element has been transformed by the mapping function.", "Equivalent to `[f(x) for x in xs]`."], complexity: 8200, lazy: !0, signature: "(collection, function) -> collection", type: (e) => e[0].type, canonical: (e, { engine: t }) => {
          var n;
          let i = Ze(t, (n = e[0]) == null ? void 0 : n.canonical, "collection"), r = He(e[1]);
          return !i.isValid || !r ? null : t._fn("Map", [i, r]);
        }, collection: { isLazy: (e) => !0, count: (e) => e.op1.xsize, isEmpty: (e) => e.op1.isEmptyCollection, isFinite: (e) => e.op1.isFiniteCollection, iterator: (e) => {
          let t = _e(e.op2);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op1.each();
          return { next: () => {
            for (; ; ) {
              let { value: r, done: n } = i.next();
              return n ? { value: void 0, done: !0 } : { value: t([r]) ?? e.engine.Nothing, done: !1 };
            }
          } };
        }, at: (e, t) => {
          var r;
          if (!e.isIndexedCollection || typeof t != "number" || !Number.isFinite(t) || t === 0) return;
          let i = e.op1.at(t);
          if (i) return (r = _e(e.op2)) == null ? void 0 : r([i]);
        } } }, Filter: { description: ["Return the elements of the collection for which the predicate function returns True.", "Equivalent to `[x for x in xs if p(x)]`."], complexity: 8200, lazy: !0, signature: "(collection, predicate: function) -> collection", type: (e) => e[0].type, canonical: (e, { engine: t }) => {
          var n;
          let i = Ze(t, (n = e[0]) == null ? void 0 : n.canonical, "collection"), r = He(e[1]);
          return !i.isValid || !r ? null : t._fn("Filter", [i, r]);
        }, collection: { isLazy: (e) => !0, count: (e) => 1 / 0, contains: (e, t) => {
          var i;
          return e.xcontains(t) ? ((i = _e(e.op2)([t])) == null ? void 0 : i.symbol) === "True" : !1;
        }, iterator: (e) => {
          let t = _e(e.op2);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op1.each(), r = 0, n = e.engine.iterationLimit;
          return { next: () => {
            for (; ; ) {
              let { value: a, done: s } = i.next();
              if (r += 1, r > n) throw new ci({ cause: "iteration-limit-exceeded", message: `Iteration limit of ${n} exceeded while evaluating Filter()` });
              if (s) return { value: void 0, done: !0 };
              let o = t([a]);
              if (!o) throw new Error(`Invalid filter predicate. ${Pt(e.op2)}`);
              if (o.symbol === "True") return { value: a, done: !1 };
              if (o.symbol !== "False") throw new Error(`Filter predicate must return "True" or "False". ${Pt(e.op2)}`);
            }
          } };
        }, at: (e, t) => {
          var n;
          if (typeof t != "number" || !Number.isFinite(t) || t === 0) return;
          let i = _e(e.op2);
          if (!i) return;
          if (t < 0) {
            if (!e.op1.isFiniteCollection) return;
            let a = Array.from(e.each()), s = a.length + t + 1;
            return s < 1 || s > a.length ? void 0 : a[s - 1];
          }
          let r = 0;
          for (let a of e.op1.each()) {
            let s = (n = i([a])) == null ? void 0 : n.symbol;
            if (s === "True") {
              if (r += 1, r === t) return a;
            } else if (s !== "False") throw new Error(`Filter predicate must return "True" or "False". ${Pt(e.op2)}`);
          }
        } } }, Reduce: { complexity: 8200, lazy: !0, signature: "(collection, function, initial:value?) -> value", canonical: (e, { engine: t }) => {
          var a;
          let i = Ze(t, e[0], "collection"), r = He(e[1]);
          if (!i.isValid || !r) return null;
          let n = (a = e[2]) == null ? void 0 : a.canonical;
          return n != null && n.isValid ? t._fn("Reduce", [i, r, n]) : t._fn("Reduce", [i, r]);
        }, type: (e) => K(ai(e[1].type.type) ?? "unknown"), evaluate: ([e, t, i], { engine: r }) => {
          if (!e.isFiniteCollection) return;
          if (i ?? (i = r.Nothing), i.type.matches("real") && e.type.matches(r.type("collection<real>"))) {
            let o = t.compile();
            if (!o) return;
            let l = i.re, u = !0;
            for (let c of e.each()) u ? l = c.re : l = o(l, c.re), u = !1;
            return r.box(l);
          }
          let n = _e(t), a = i, s = !0;
          for (let o of e.each()) s ? a = o : a = n([a, o]) ?? r.Nothing, s = !1;
          return a;
        } }, Join: { description: ["Join the elements of some collections into a flat collection."], complexity: 8200, signature: "(collection*) -> collection", type: Zh, collection: { isLazy: (e) => !0, count: (e) => {
          let t = 0;
          for (let i of e.ops) {
            let r = i.xsize;
            if (r === void 0) return;
            if (!Number.isFinite(r)) return 1 / 0;
            t += r;
          }
          return t;
        }, contains: (e, t) => e.ops.some((i) => i.xcontains(t)), iterator: (e) => {
          let t = e.ops.map((r) => r.each()), i = 0;
          return { next: () => {
            for (; ; ) {
              let { value: r, done: n } = t[i].next();
              if (!n) return { value: r, done: !1 };
              if (i += 1, i >= t.length) return { value: void 0, done: !0 };
            }
          } };
        } } }, At: { description: ["Access an element of an indexed collection.", "If the index is negative, it is counted from the end."], complexity: 8200, signature: "(value: list|tuple|string, index: number | string) -> unknown", type: ([e]) => {
          var t, i, r;
          return ((r = (i = (t = e.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.elttype) == null ? void 0 : r.call(i, e)) ?? "any";
        }, evaluate: (e, { engine: t }) => {
          var n, a;
          let i = e[0], r = 1;
          for (; e[r]; ) {
            let s = (a = (n = i.baseDefinition) == null ? void 0 : n.collection) == null ? void 0 : a.at;
            if (!s) return;
            let o = e[r].string;
            if (o !== null) i = s(i, o) ?? t.Nothing;
            else {
              let l = e[r].re;
              if (!Number.isInteger(l)) return;
              i = s(i, l) ?? t.Nothing;
            }
            r += 1;
          }
          return i;
        } }, Take: { description: ["Return `n` elements from a collection."], complexity: 8200, signature: "(xs: indexed_collection, count: number) -> indexed_collection", type: ([e]) => `list<${Ot(e.type.type)}>`, evaluate: (e, { engine: t, materialization: i }) => {
          if (!i) return;
          let r = t._fn("Take", e), n = Array.from(r.each());
          return t._fn("List", n);
        }, collection: { isLazy: (e) => !0, count: Ml, isEmpty: (e) => {
          let [t, i] = e.ops;
          if (t.isEmptyCollection) return !0;
          if (t.isFiniteCollection === !1) return !1;
          let r = Math.max(0, Q(i) ?? 0), n = t.xsize;
          if (n !== void 0) return Number.isFinite(r) ? Math.min(n, r) === 0 : !1;
        }, isFinite: (e) => e.op1.isFiniteCollection, iterator: Gh, at: (e, t) => {
          if (typeof t != "number" || t === 0) return;
          let i = Math.max(0, Q(e.op2) ?? 0);
          if (i === 0) return;
          if (t > 0) return t > i ? void 0 : e.op1.at(t);
          let r = Ml(e);
          if (!(r === void 0 || r === 0) && !(t < -r)) return e.op1.at(r + t);
        } } }, Drop: { description: ["Return the collection without the first n elements."], complexity: 8200, signature: "(xs: indexed_collection, count: number) -> indexed_collection", type: ([e]) => `list<${Ot(e.type.type)}>`, collection: { isLazy: (e) => !0, count: (e) => {
          let [t, i] = e.ops, r = t.xsize;
          if (r === void 0) return;
          if (!Number.isFinite(r)) return 1 / 0;
          if (t.isEmptyCollection) return 0;
          let n = Q(i) ?? 0;
          return n >= r ? 0 : Math.max(0, r - n);
        }, isFinite: (e) => e.op1.isFiniteCollection, iterator: (e) => {
          let [t, i] = e.ops, r = Q(i) ?? 0;
          if (r <= 0) return t.each();
          let n = r + 1;
          return { next: () => {
            let a = e.op1.at(n++);
            return a === void 0 ? { value: void 0, done: !0 } : { value: a, done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let [i, r] = e.ops, n = Q(r) ?? 0;
          if (!(n <= 0)) return i.at(t + n);
        } } }, First: { complexity: 8200, signature: "(collection) -> any", type: ([e]) => {
          var t, i, r;
          return ((r = (i = (t = e.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.elttype) == null ? void 0 : r.call(i, e)) ?? "any";
        }, evaluate: ([e], { engine: t }) => e.at(1) ?? t.Nothing }, Second: { complexity: 8200, signature: "(collection) -> any", type: ([e]) => {
          var t, i, r;
          return ((r = (i = (t = e.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.elttype) == null ? void 0 : r.call(i, e)) ?? "any";
        }, evaluate: ([e], { engine: t }) => e.at(2) ?? t.Nothing }, Last: { complexity: 8200, signature: "(collection) -> any", type: ([e]) => {
          var t, i, r;
          return ((r = (i = (t = e.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.elttype) == null ? void 0 : r.call(i, e)) ?? "any";
        }, evaluate: ([e], { engine: t }) => e.at(-1) ?? t.Nothing }, Rest: { description: ["Return the collection without the first element.", "If the collection has only one element, return an empty collection."], complexity: 8200, signature: "(indexed_collection) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => {
          let t = e.op1.xsize;
          if (t !== void 0) return Math.max(0, t - 1);
        }, isEmpty: (e) => {
          if (e.op1.isEmptyCollection) return !0;
          let t = e.op1.xsize;
          if (t !== void 0) return t <= 1;
        }, isFinite: (e) => e.op1.isFiniteCollection, iterator: (e) => ({ next: () => {
          let t = 1, i = e.op1.at(t > 0 ? t + 1 : t);
          return i ? (t += 1, { value: i, done: !1 }) : { value: void 0, done: !0 };
        } }), at: (e, t) => {
          if (typeof t == "number") return e.op1.at(t > 0 ? t + 1 : t);
        } } }, Most: { complexity: 8200, description: ["Return the collection without the last element.", "If the collection has only one element, return an empty collection."], signature: "(indexed_collection) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => {
          let t = e.op1.xsize;
          if (t !== void 0) return Math.max(0, t - 1);
        }, isFinite: (e) => e.op1.isFiniteCollection, isEmpty: (e) => {
          let t = e.op1.xsize;
          if (t !== void 0) return t <= 1;
        }, iterator: (e) => {
          let t = e.op1.xsize;
          if (t === void 0 || t <= 1) return { next: () => ({ value: void 0, done: !0 }) };
          let i = 1, r = t - 1;
          return { next: () => i > r ? { value: void 0, done: !0 } : { value: e.op1.at(i++), done: !1 } };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.xsize;
          if (i !== void 0 && (t < 1 && (t = i + 1 + t), !(t < 1 || t > i - 1))) return e.op1.at(t);
        } } }, Slice: { description: ["Return a range of elements from an indexed collection.", "If the index is negative, it is counted from the end."], complexity: 8200, signature: "(value: indexed_collection, start: number, end: number) -> list", type: ([e]) => K(`list<${Ot(e.type.type)}>`), collection: { isLazy: (e) => !0, count: (e) => {
          let t = Q(e.op2) ?? 1, i = e.op1.xsize;
          if (i === void 0) return;
          let r = Q(e.op3) ?? i;
          return t < 1 ? Math.max(0, r + t - 1) : Math.max(0, Math.min(r, i) - t + 1);
        }, isFinite: (e) => !0, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.xsize;
          if (i === void 0) return;
          let r = Q(e.op2) ?? 1;
          r < 1 && (r = i + 1 + r), r < 1 && (r = 1), !(r > i) && Q(e.op3);
        }, iterator: (e) => {
          let t = Q(e.op2) ?? 1, i = e.op1.xsize;
          if (i === void 0) return { next: () => ({ value: void 0, done: !0 }) };
          if (t < 1 && (t = i + 1 + t), t < 1 && (t = 1), t > i) return { next: () => ({ value: void 0, done: !0 }) };
          let r = Q(e.op3) ?? i;
          r < 1 && (r = i + 1 + r), r < 1 && (r = 1), r > i && (r = i);
          let n = t, a = r;
          return { next: () => {
            if (n > a) return { value: void 0, done: !0 };
            let s = e.op1.at(n);
            return n += 1, { value: s, done: !1 };
          } };
        } } }, Reverse: { complexity: 8200, signature: "(indexed_collection) -> indexed_collection", type: ([e]) => e.type, collection: { isLazy: (e) => !0, count: (e) => e.op1.xsize, isEmpty: (e) => e.op1.isEmptyCollection, isFinite: (e) => e.op1.isFiniteCollection, contains: (e, t) => e.op1.xcontains(t) ?? !1, iterator: (e) => {
          let t = -1;
          return { next: () => {
            if (t === 0) return { value: void 0, done: !0 };
            let i = e.op1.at(t);
            return t -= 1, { value: i, done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t == "number") return e.op1.at(-t);
        } } }, RotateLeft: { description: "Rotate the elements of the collection to the left by n positions.", complexity: 8200, signature: "(indexed_collection, integer?) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => e.op1.xsize, isEmpty: (e) => e.op1.isEmptyCollection, isFinite: (e) => e.op1.isFiniteCollection, contains: (e, t) => e.op1.xcontains(t) ?? !1, iterator: (e) => {
          let t = e.op1.xsize;
          if (t === void 0 || t <= 0) return { next: () => ({ value: void 0, done: !0 }) };
          let i = Q(e.op2) ?? 1;
          i = (i % t + t) % t;
          let r = 1, n = t;
          return { next: () => {
            if (r === n + 1) return { value: void 0, done: !0 };
            r += 1;
            let a = e.op1.at((r - 1 - 1 + i) % t + 1);
            return a === void 0 ? { value: void 0, done: !0 } : { value: a, done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.xsize;
          if (i === void 0 || i <= 0 || (t < 1 && (t = i + 1 + t), t < 1 || t > i)) return;
          let r = Q(e.op2) ?? 1;
          return r = (r % i + i) % i, e.op1.at((t - 1 + r) % i + 1);
        } } }, RotateRight: { description: "Rotate the elements of the collection to the right by n positions.", complexity: 8200, signature: "(indexed_collection, integer?) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => e.op1.xsize, contains: (e, t) => e.op1.xcontains(t) ?? !1, iterator: (e) => {
          let t = e.op1.xsize;
          if (t === void 0 || t <= 0) return { next: () => ({ value: void 0, done: !0 }) };
          let i = Q(e.op2) ?? 1;
          i = (i % t + t) % t;
          let r = 1;
          return { next: () => {
            if (r === t + 1) return { value: void 0, done: !0 };
            r += 1;
            let n = (r - 1 - 1 + (t - i)) % t + 1, a = e.op1.at(n);
            return a === void 0 ? { value: void 0, done: !0 } : { value: a, done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.xsize;
          if (i === void 0 || i <= 0 || (t < 1 && (t = i + 1 + t), t < 1 || t > i)) return;
          let r = Q(e.op2) ?? 1;
          r = (r % i + i) % i;
          let n = (t - 1 + (i - r)) % i + 1;
          return e.op1.at(n);
        } } }, IndexOf: { description: "Return the 1-based index of the first occurrence of value in collection, or 0 if not found.", complexity: 8200, signature: "(collection, any) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = e.indexWhere((n) => n.isSame(t)) ?? void 0;
          return i.number(r ?? 0);
        } }, IndexWhere: { description: "Return the 1-based index of the first element satisfying the predicate, or 0 if not found.", complexity: 8200, signature: "(collection, function) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = _e(t);
          if (!r) return i.Zero;
          let n = e.indexWhere((a) => {
            var o;
            let s = (o = r([a])) == null ? void 0 : o.symbol;
            if (s === "True") return !0;
            if (s === "False") return !1;
            throw new Error(`Filter predicate must return "True" or "False". ${Pt(t)}`);
          }) ?? void 0;
          return i.number(n ?? 0);
        } }, Find: { description: "Return the first element of the collection satisfying the predicate, or Nothing if none found.", complexity: 8200, signature: "(collection, function) -> any", type: (e) => e[0].type, evaluate: ([e, t], { engine: i }) => {
          var n;
          let r = _e(t);
          if (!r) return i.Nothing;
          for (let a of e.each()) {
            let s = (n = r([a])) == null ? void 0 : n.symbol;
            if (s !== "False") {
              if (s === "True") return a;
              throw new Error(`Filter predicate must return "True" or "False". ${Pt(t)}`);
            }
          }
          return i.Nothing;
        } }, CountIf: { description: "Return the number of elements in the collection satisfying the predicate.", complexity: 8200, signature: "(collection, function) -> integer", evaluate: ([e, t], { engine: i }) => {
          var a;
          let r = _e(t);
          if (!r) return i.Zero;
          let n = 0;
          for (let s of e.each()) {
            let o = (a = r([s])) == null ? void 0 : a.symbol;
            if (o !== "False") if (o === "True") n++;
            else throw new Error(`Filter predicate must return "True" or "False". ${Pt(t)}`);
          }
          return i.number(n);
        } }, Position: { description: "Return a list of indexes of elements in the collection satisfying the predicate.", complexity: 8200, signature: "(collection, function) -> list<integer>", type: () => "list<integer>", evaluate: ([e, t], { engine: i }) => {
          var s;
          let r = _e(t);
          if (!r) return i.function("List", []);
          let n = [], a = 1;
          for (let o of e.each()) {
            let l = (s = r([o])) == null ? void 0 : s.symbol;
            if (l === "True" && n.push(i.number(a)), l !== "False") throw new Error(`Filter predicate must return "True" or "False". ${Pt(t)}`);
            a++;
          }
          return i.function("List", n);
        } }, Ordering: { description: "Return the indexes that would sort the collection.", complexity: 8200, signature: "(indexed_collection, function?) -> list<integer>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return i.function("List", []);
          let r = Il(e, t);
          return r ? i.function("List", r) : i.function("List", []);
        } }, Sort: { description: "Return the elements of the collection sorted according to the given comparison function.", complexity: 8200, signature: "(indexed_collection, function?) -> indexed_collection", type: (e) => e[0].type, evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return i.function(e.operator, []);
          let r = Il(e, t);
          if (r) return i.function(e.operator, r.map((n) => e.at(n)));
        } }, Shuffle: { description: "Randomize the order of the elements in the collection.", complexity: 8200, signature: "(indexed_collection) -> indexed_collection", type: (e) => e[0].type, evaluate: ([e], { engine: t }) => {
          if (!e.isFiniteCollection) return;
          let i = Array.from(e.each());
          for (let r = i.length - 1; r > 0; r--) {
            let n = Math.floor(Math.random() * (r + 1));
            [i[r], i[n]] = [i[n], i[r]];
          }
          return t.function(e.operator, i);
        } }, Tabulate: { description: "Create a collection by applying a function to each index in the specified dimensions.", complexity: 8200, lazy: !0, signature: "(function, integer, integer?) -> collection", canonical: (e, { engine: t }) => {
          var r, n, a;
          let i = He(e[0]);
          return i ? e[2] ? t._fn("Tabulate", [i, Ze(t, (r = e[1]) == null ? void 0 : r.canonical, "integer"), Ze(t, (n = e[2]) == null ? void 0 : n.canonical, "integer")]) : t._fn("Tabulate", [i, Ze(t, (a = e[1]) == null ? void 0 : a.canonical, "integer")]) : null;
        }, evaluate: (e, { engine: t }) => {
          let i = _e(e[0]);
          if (!i) return;
          if (e.length === 1) return t._fn("List", []);
          let r = e.slice(1).map((a) => Q(a));
          if (r.some((a) => a === null || a <= 0)) return;
          if (r.length === 1) return t._fn("List", Array.from({ length: r[0] ?? 0 }, (a, s) => i([t.number(s + 1)]) ?? t.Nothing));
          let n = (a, s, o = 0) => {
            if (o === a.length) {
              let u = s.map((c) => t.number(c));
              return i(u);
            }
            let l = ["List"];
            for (let u = 1; u <= a[o]; u++) s[o] = u, l.push(n(a, s, o + 1));
            return l;
          };
          return t.box(n(r, Array(r.length).fill(0)));
        } }, Tally: { description: "Return a tuple with the unique elements of the collection and their respective counts.", complexity: 8200, signature: "(collection) -> tuple<list, list<integer>>", type: ([e], { engine: t }) => {
          let i = e.type.type;
          return K(i === "string" ? "tuple<list<string>, list<integer>>" : `tuple<list<${Ot(i)}>, list<integer>>`);
        }, evaluate: (e, { engine: t }) => {
          if (!e[0].isFiniteCollection) return;
          let [i, r] = Tl(e[0]);
          return t.tuple(t.function("List", i), t.function("List", r));
        } }, Unique: { description: "Return a list of the unique elements of the collection.", complexity: 8200, signature: "(collection) -> list", type: ([e]) => `list<${Ot(e.type.type)}>`, evaluate: (e, { engine: t }) => {
          if (!e[0].isFiniteCollection) return;
          let [i] = Tl(e[0]);
          return t.function("List", i);
        } }, Partition: { wikidata: "Q381060", complexity: 8200, signature: "(collection, integer | function) -> list", type: ([e]) => `list<${Ot(e.type.type)}>`, evaluate: ([e, t], { engine: i }) => {
          var o;
          if (!e.isFiniteCollection) return;
          let r = Q(t);
          if (r !== null && r > 0) {
            let l = Array.from(e.each()), u = [], c = Math.ceil(l.length / r);
            for (let f = 0; f < r; f++) {
              let p = l.slice(f * c, (f + 1) * c);
              u.push(i.function("List", p));
            }
            return i.function("List", u);
          }
          let n = _e(t);
          if (!n) return;
          let a = [], s = [];
          for (let l of e.each()) {
            let u = (o = n([l])) == null ? void 0 : o.symbol;
            if (u === "True") a.push(l);
            else if (u === "False") s.push(l);
            else throw new Error(`Partition predicate must return "True" or "False". ${Pt(t)}`);
          }
          return i.function("List", [i.function("List", a), i.function("List", s)]);
        } }, Chunk: { description: "Split the collection into `k` nearly equal-sized chunks.", complexity: 8200, signature: "(collection, integer) -> list<list>", evaluate: ([e, t], { engine: i }) => {
          let r = Q(t);
          if (!e.isFiniteCollection || r === null || r <= 0) return;
          let n = Array.from(e.each()), a = [], s = Math.ceil(n.length / r);
          for (let o = 0; o < r; o++) {
            let l = n.slice(o * s, (o + 1) * s);
            a.push(i.function("List", l));
          }
          return i.function("List", a);
        } }, GroupBy: { description: ["Partition the collection into a dictionary of lists based on the key returned by the function."], complexity: 8200, signature: "(collection, function) -> dictionary<list>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = _e(t);
          if (!r) return;
          let n = {};
          for (let a of e.each()) {
            let s = r([a]) ?? i.Nothing, o = s.symbol ?? s.string ?? s.toString();
            o in n || (n[o] = []), n[o].push(a);
          }
          return i.function("Dictionary", Object.entries(n).map(([a, s]) => i._fn("Tuple", [i.string(a), i.function("List", s)])));
        } }, Zip: { description: "Combine multiple collections element-wise into a list of tuples. The result has the length of the shortest input.", complexity: 8200, signature: "(indexed_collection+) -> list", collection: { isLazy: (e) => !0, count: Oa, isFinite: (e) => e.ops.every((t) => t.isFiniteCollection), isEmpty: (e) => e.nops === 0 || e.ops.every((t) => t.isEmptyCollection), iterator: (e) => {
          let t = Oa(e);
          if (t === void 0 || t <= 0) return { next: () => ({ value: void 0, done: !0 }) };
          let i = 1;
          return { next: () => {
            if (i === t + 1) return { value: void 0, done: !0 };
            i += 1;
            let r = e.ops.map((n) => n.at(i - 1));
            return r.some((n) => n === void 0) ? { value: void 0, done: !0 } : { value: e.engine.tuple(...r), done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number" || t < 1) return;
          let i = Oa(e);
          if (i === void 0 || t < 1 || t > i) return;
          let r = e.ops.map((n) => n.at(t));
          if (!r.some((n) => n === void 0)) return e.engine.tuple(...r);
        } } }, Iterate: { description: "Produce an infinite sequence by repeatedly applying a function to the previous value, starting with an initial value.", complexity: 8200, signature: "((index: integer, acc:any) -> any, initial: any?) -> list", canonical: ([e, t], { engine: i }) => {
          let r = He(e);
          if (!r) return null;
          let n = t == null ? void 0 : t.canonical;
          return n ? i._fn("Iterate", [r, n]) : i._fn("Iterate", [r]);
        }, collection: { isLazy: (e) => !0, count: () => 1 / 0, iterator: (e) => {
          let t = _e(e.op1);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op2 ?? e.engine.Nothing, r = 0;
          return { next: () => (r += 1, i = t([e.engine.number(r), i]) ?? e.engine.Nothing, { value: i, done: !1 }) };
        }, at: (e, t) => {
          if (typeof t != "number" || t < 1) return;
          let i = _e(e.op1);
          if (!i) return;
          let r = e.op2 ?? e.engine.Nothing;
          for (let n = 1; n < t; n++) r = i([e.engine.number(n), r]) ?? e.engine.Nothing;
          return r;
        } } }, Repeat: { description: "Produce an infinite sequence by repeating a single value.", complexity: 8200, signature: "(value: any) -> list", collection: { isLazy: (e) => !0, count: () => 1 / 0, isEmpty: (e) => !1, isFinite: () => !1, contains: (e, t) => e.op1.isSame(t), iterator: (e) => ({ next: () => ({ value: e.op1, done: !1 }) }), at: (e, t) => e.op1 } }, Cycle: { description: "Produce an infinite sequence by cycling through the elements of a finite collection.", complexity: 8200, signature: "(list) -> list", collection: { isLazy: (e) => !0, count: () => 1 / 0, isEmpty: (e) => e.isEmptyCollection, isFinite: (e) => !e.isEmptyCollection, contains: (e, t) => e.op1.xcontains(t) ?? !1, iterator: (e) => {
          let t = 1, i = e.op1.xsize;
          return i === void 0 || i === 0 ? { next: () => ({ value: void 0, done: !0 }) } : { next: () => {
            let r = (t - 1 - 1) % i + 1, n = e.op1.at(r);
            return n === void 0 ? { value: void 0, done: !0 } : (t += 1, { value: n, done: !1 });
          } };
        }, at: (e, t) => {
          if (typeof t != "number" || t < 1) return;
          let i = e.op1.xsize;
          if (i === void 0 || i === 0) return;
          let r = (t - 1) % i + 1;
          return e.op1.at(r);
        } } }, Fill: { description: "Produce a 2D list (matrix) by applying a function to each pair of row and column indexes.", complexity: 8200, signature: "(function, tuple) -> list", collection: { isLazy: (e) => !0, count: (e) => e.op2.ops.map((t) => Q(t) ?? 0)[0] ?? 0, iterator: (e) => {
          let t = _e(e.op1);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op2.ops.map((o) => Q(o) ?? 0), r = i[0] ?? 0, n = i[1] ?? 0, a = r, s = 1;
          return { next: () => {
            if (s === a + 1) return { value: void 0, done: !0 };
            s += 1;
            let o = [];
            for (let l = 1; l <= n; l++) o.push(t([e.engine.number(s - 1), e.engine.number(l)]) ?? e.engine.Nothing);
            return { value: e.engine.function("List", o), done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number" || t < 1) return;
          let i = _e(e.op1);
          if (!i) return;
          let r = e.op2.ops.map((l) => Q(l) ?? 0), n = r[0] ?? 0, a = r[1] ?? 0;
          if (t > n * a) return;
          let s = Math.ceil(t / a), o = (t - 1) % a + 1;
          return i([e.engine.number(s), e.engine.number(o)]) ?? e.engine.Nothing;
        } } }, ListFrom: { description: "Create a list from the elements of a collection.", complexity: 8200, signature: "(value*) -> list", type: (e) => {
          if (e.length === 0) return "list";
          let t = "unknown";
          for (let i of e) {
            if (i.isCollection && !i.isFiniteCollection) return "list";
            t = Qe(t, Ot(i.type.type) ?? t);
          }
          return K(`list<${ue(t)}>`);
        }, evaluate: (e, { engine: t }) => {
          let i = [];
          for (let r of e) if (!r.isCollection) i.push(r);
          else {
            if (!r.isFiniteCollection) return;
            i.push(...Array.from(r.each()));
          }
          return t.function("List", i);
        } }, SetFrom: { description: "Create a set from the elements of a collection.", complexity: 8200, signature: "(value*) -> set", type: (e) => {
          if (e.length === 0) return "set";
          let t = "unknown";
          for (let i of e) {
            if (i.isCollection && !i.isFiniteCollection) return "set";
            t = Qe(t, Ot(i.type.type) ?? t);
          }
          return K(`set<${ue(t)}>`);
        }, evaluate: (e, { engine: t }) => {
          let i = [];
          for (let r of e) if (r.isCollection) i.push(r);
          else {
            if (!r.isFiniteCollection) return;
            i.push(...Array.from(r.each()));
          }
          return t.function("Set", i);
        } }, TupleFrom: { description: "Create a tuple from the elements of a collection.", complexity: 8200, signature: "(value*) -> tuple", evaluate: (e, { engine: t }) => {
          let i = [];
          for (let r of e) if (r.isCollection) i.push(r);
          else {
            if (!r.isFiniteCollection) return;
            i.push(...Array.from(r.each()));
          }
          return t.tuple(...i);
        } }, DictionaryFrom: { description: "Create a dictionary from the elements of a collection of (key, value) pairs.", complexity: 8200, signature: "(collection) -> dictionary", evaluate: ([e], { engine: t }) => {
          if (!e.isCollection) return;
          if (e.operator === "Record") return t.function("Dictionary", e.ops);
          let i = [];
          for (let r of e.each()) {
            if (r.nops !== 2) throw new Error(`Expected a collection of pairs, got ${r.type}`);
            let n = r.op1, a = r.op2;
            if (!n.string) throw new Error(`Expected a string key, got ${n.type}`);
            i.push(t.tuple(n, a));
          }
          return t.function("Dictionary", i);
        } }, RecordFrom: { description: "Create a record from the elements of a collection of (key, value) pairs.", complexity: 8200, signature: "(collection) -> record", evaluate: ([e], { engine: t }) => {
          if (!e.isCollection) return;
          if (e.operator === "Dictionary") return t.function("Record", e.ops);
          let i = [];
          for (let r of e.each()) {
            if (r.nops !== 2) throw new Error(`Expected a collection of pairs, got ${r.type}`);
            let n = r.op1, a = r.op2;
            if (!n.string) throw new Error(`Expected a string key, got ${n.type}`);
            i.push(t.tuple(n, a));
          }
          return t.function("Record", i);
        } } };
        function bt(e) {
          if (e.nops === 0) return [1, 0, 0];
          let t = e.op1.re;
          if (isFinite(t) ? t = Math.round(t) : t = 1, e.nops === 1) return [1, t, 1];
          let i = e.op2.re;
          if (!isFinite(i) && !i ? i = 1 : isFinite(i) && (i = Math.round(i)), e.nops === 2) return [t, i, i > t ? 1 : -1];
          let r = e.op3.re;
          return isFinite(r) ? r = Math.abs(Math.round(r)) : r = 1, [t, i, t < i ? r : -r];
        }
        function Oh(e) {
          let [t, i, r] = e;
          return Number.isFinite(i) ? r > 0 ? i - (i - t) % r : i + (t - i) % r : r > 0 ? 1 / 0 : -1 / 0;
        }
        function Rh(e, { engine: t }) {
          let i = e[0];
          if (e.length === 1 && i.operator === "Matrix") {
            let [r, n, a] = i.ops;
            if (!n || n.string === "..") return a ? t._fn("Matrix", [r, t.string("[]"), a]) : t._fn("Matrix", [r, n]);
          }
          return e = e.map((r) => {
            var n;
            return r.operator === "Delimiter" ? r.op1.operator === "Sequence" ? t._fn("List", Ht(t, r.op1.ops)) : t._fn("List", [((n = r.op1) == null ? void 0 : n.canonical) ?? t.Nothing]) : r.canonical;
          }), t._fn("List", e);
        }
        function Vh(e, { engine: t }) {
          let i = [], r = (n) => i.some((a) => a.isSame(n));
          for (let n of e) r(n) || i.push(n);
          return t._fn("Set", i);
        }
        function Tl(e) {
          let t = [], i = [], r = (n) => {
            for (let a = 0; a < t.length; a++) if (t[a].isSame(n)) return a;
            return -1;
          };
          for (let n of e.each()) {
            let a = r(n);
            a >= 0 ? i[a]++ : (t.push(n), i.push(1));
          }
          return [t, i];
        }
        function* Bh(e, t, i) {
          let r = i, n = 0;
          for (let a of e.each()) {
            let s = t(r, a);
            if (s === null) return;
            n += 1, n % 1e3 === 0 && (yield r), r = s;
          }
          return r;
        }
        function Zh(e) {
          return e.some((t) => t.type.matches("record")) ? "record" : e.some((t) => t.type.matches("dictionary")) ? "dictionary" : e.some((t) => t.type.matches("set")) ? "set" : "list";
        }
        function El(e, t) {
          return e.operator !== t.operator || e.nops !== t.nops ? !1 : e.ops.every((i, r) => i.isSame(t.ops[r]));
        }
        function Al(e, t) {
          return Array.from({ length: t - e + 1 }, (i, r) => e + r);
        }
        function Il(e, t = void 0) {
          let i = t ? _e(t) : void 0, r = i ? (s, o) => {
            let l = i([s, o]);
            return l != null && l.isNegative ? -1 : l != null && l.is(0) ? 0 : 1;
          } : (s, o) => s.isLess(o) ? -1 : s.isEqual(o) ? 0 : 1, n = e.xsize;
          if (n === void 0 || !Number.isFinite(n) || n < 1) return;
          let a = Array.from({ length: n }, (s, o) => o + 1);
          return a.sort((s, o) => {
            let l = e.at(s), u = e.at(o);
            return r(l, u);
          }), a;
        }
        function za(e) {
          if (e.length === 0) return [];
          let t = [];
          for (let i of e) i.symbol !== "Nothing" && (i.operator === "Sequence" ? t.push(...za(i.ops)) : i.string ? t.push(i) : i.isCollection ? t.push(...za([...i.each()])) : t.push(i));
          return t;
        }
        function Gh(e) {
          let t = Math.max(0, Q(e.op2) ?? 0);
          if (t === 0) return { next: () => ({ value: void 0, done: !0 }) };
          let i = 1, r = 0;
          return { next: () => {
            if (r >= Math.abs(t)) return { value: void 0, done: !0 };
            let n = e.op1.at(i);
            return n ? (i += 1, r += 1, { value: n, done: !1 }) : { value: void 0, done: !0 };
          } };
        }
        function Ml(e) {
          let [t, i] = e.ops, r = t.xsize;
          if (r === void 0) return;
          let n = Math.max(0, Q(i) ?? 0);
          return Number.isFinite(n) ? Math.min(r, n) : 1 / 0;
        }
        function Oa(e) {
          let t = e.ops.map((i) => i.xsize);
          if (!t.some((i) => i === void 0)) return t.some((i) => !Number.isFinite(i)) ? 1 / 0 : t.length === 0 ? 0 : Math.min(...t);
        }
        function Ra(e) {
          e == null || e.operator;
          let t = 1, i = t + Xr, r, n = !0;
          return r = e.op1.symbol, t = Math.floor(e.op2.re), isNaN(t) && (t = 1), Number.isFinite(t) || (n = !1), e.op3.symbol === "Nothing" || e.op3.isInfinity ? n = !1 : (isNaN(e.op3.re) || (i = Math.floor(e.op3.re ?? i)), Number.isFinite(i) || (n = !1)), !n && Number.isFinite(t) && (i = t + Xr), { index: r, lower: t, upper: i, isFinite: n };
        }
        function jh(e) {
          return e.map((t) => Ra(t));
        }
        function Uh(e) {
          e.length > 0;
          let { index: t, lower: i, upper: r, isFinite: n } = e[0];
          n || (r = i + Xr);
          let a = Al(i, r).map((s) => [s]);
          if (e.length === 1) return a;
          for (let s = 1; s < e.length; s++) {
            let { index: o, lower: l, upper: u, isFinite: c } = e[s];
            c || (u = l + Xr), a = Wh(a.map((f) => f[0]), Al(l, u));
          }
          return a;
        }
        function Wh(e, t) {
          return e.flatMap((i) => t.map((r) => [i, r]));
        }
        function Hh(e, t) {
          var n, a;
          let i = t.engine, r = [];
          for (let s = 0; s < e.length; s++) {
            let o = e[s];
            o.operator === "Range" ? r.push(Ei([i.Nothing, o.op1, o.op2], t) ?? i.error("missing")) : o.operator && ["Limits", "Tuple", "Triple", "Pair", "Single", "Hold"].includes(o.operator) ? r.push(Ei(o.ops, t) ?? i.error("missing")) : o.symbol && ((n = e[s + 1]) != null && n.isNumberLiteral ? (a = e[s + 2]) != null && a.isNumberLiteral ? (r.push(Ei([o, e[s + 1], e[s + 2]], t) ?? i.error("missing")), s += 2) : (r.push(Ei([o, e[s + 1]], t) ?? i.error("missing")), s += 1) : r.push(Ei([o], t) ?? i.error("missing")));
          }
          return r;
        }
        function Ei(e, { engine: t }) {
          var i, r;
          if (e.length === 1) {
            let n = e[0];
            return n.symbol ? t._fn("Limits", [n, t.Nothing, t.Nothing]) : n.operator === "Hold" ? Ei(n.ops, { engine: t }) : t._fn("Limits", [t.typeError("symbol", void 0, n)]);
          } else if (e.length > 1) {
            let n = t.Nothing, a = t.Nothing, s = e[1].canonical;
            return e.length === 2 ? e[0].operator === "Hold" ? (n = e[0].op1, s = e[1].canonical) : e[0].symbol ? (n = e[0], s = e[1].canonical) : (n = t.Nothing, a = e[0].canonical, s = e[1].canonical) : e.length === 3 && (n = e[0] ?? t.Nothing, a = ((i = e[1]) == null ? void 0 : i.canonical) ?? t.Nothing, s = ((r = e[2]) == null ? void 0 : r.canonical) ?? t.Nothing), n.operator === "Hold" && (n = n.op1), n.symbol || (n = t.typeError("symbol", n.type, n)), a.symbol !== "Nothing" && (a = Ze(t, a, "number")), s.symbol !== "Nothing" && (s = Ze(t, s, "number")), t._fn("Limits", [n, a, s]);
          }
          return null;
        }
        function Jh(e) {
          var a, s;
          let t = e.engine, i, r = null, n = null;
          if (e.operator === "Tuple" || e.operator === "Triple" || e.operator === "Pair" || e.operator === "Single" ? (i = e.op1, n = ((a = e.ops[1]) == null ? void 0 : a.canonical) ?? null, r = ((s = e.ops[2]) == null ? void 0 : s.canonical) ?? null) : i = e, i.operator === "Hold" && (i = i.op1), !!i.symbol) return i.symbol && i.symbol !== "Nothing" && t.declare(i.symbol, "integer"), r && n ? t.function("Limits", [i, n, r]) : r ? t.function("Limits", [i, t.One, r]) : n ? t.function("Limits", [i, n]) : t.function("Limits", [i]);
        }
        function $l(e, t, i, r) {
          let n = t.engine;
          n.pushScope(r);
          let a = i.map((s) => Jh(s)).filter((s) => s ?? n.error("missing"));
          return t = (t == null ? void 0 : t.canonical) ?? n.error("missing"), n.popScope(), t.isCollection ? e === "Sum" ? n.box(["Reduce", t, "Add", 0]) : n.box(["Reduce", t, "Multiply", 1]) : n._fn(e, [t, ...a], { scope: r });
        }
        function* Nn(e, t, i, r) {
          if (e.isCollection) return yield* Bh(e.evaluate(), i, r);
          if (t.length === 0) return i(r, e) ?? void 0;
          let n = e.engine, a = jh(t), s = Uh(a), o = r, l = 0;
          for (let u of s) if (a.forEach((c, f) => n.assign(c.index, u[f])), o = i(o, e) ?? void 0, l += 1, l % 1e3 === 0 && (yield o), o === void 0) break;
          return o ?? void 0;
        }
        function Qh(e, t) {
          if (t === 0) return { estimate: e, error: t };
          let i = Math.abs(t), r = Math.floor(Math.log10(i)), n = 2, a = Math.pow(10, r - (n - 1)), s = Math.round(t / a) * a, o = Math.max(0, -(r - (n - 1)));
          return { estimate: Number(e.toFixed(o)), error: s };
        }
        function _n(e, t, i, r = 1e5) {
          let n = 0, a = 0;
          if (t === -1 / 0 && i === 1 / 0) for (let p = 0; p < r; p++) {
            let g = Math.random(), x = Math.tan(Math.PI * (g - 0.5)), _ = Math.PI * (1 + x * x), E = e(x) / _;
            n += E, a += E * E;
          }
          else if (t === -1 / 0) for (let p = 0; p < r; p++) {
            let g = Math.random(), x = i - Math.log(1 - g), _ = 1 / (1 - g), E = e(x) / _;
            n += E, a += E * E;
          }
          else if (i === 1 / 0) for (let p = 0; p < r; p++) {
            let g = Math.random(), x = t + Math.log(g), _ = 1 / g, E = e(x) / _;
            n += E, a += E * E;
          }
          else for (let p = 0; p < r; p++) {
            let g = e(t + Math.random() * (i - t));
            n += g, a += g * g;
          }
          let s = n / r, o = (a - r * s * s) / (r - 1), l = Math.sqrt(o / r), u = i - t, c = s * u, f = l * u;
          return Qh(c, f);
        }
        var Cl = [0.9999999999998099, 676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9984369578019572e-21, 15056327351493116e-23];
        function wn(e) {
          if (e < 0) return NaN;
          let t = Math.PI, i = e * e * e;
          return e * Math.log(e) - e - 0.5 * Math.log(e) + 0.5 * Math.log(2 * t) + 1 / (12 * e) - 1 / (360 * i) + 1 / (1260 * i * e * e);
        }
        function ji(e) {
          if (e < 0.5) return Math.PI / (Math.sin(Math.PI * e) * ji(1 - e));
          if (e > 100) return Math.exp(wn(e));
          e -= 1;
          let t = Cl[0];
          for (let r = 1; r < 9; r++) t += Cl[r] / (e + r);
          let i = e + 7 + 0.5;
          return Math.sqrt(2 * Math.PI) * Math.pow(i, e + 0.5) * Math.exp(-i) * t;
        }
        function Yh(e) {
          let t = Math.PI, i = t * t, r = i * t, n = e * e, a = e * n, s = a * n, o = s * n;
          return Math.sqrt(t) / 2 * (e + t / 12 * a + 7 * i / 480 * s + 127 * r / 40320 * o + 4369 * i * i / 5806080 * o * n + 34807 * r * i / 182476800 * o * n * n);
        }
        function ql(e) {
          let t = 0.254829592, i = -0.284496736, r = 1.421413741, n = -1.453152027, a = 1.061405429, s = 0.3275911, o = e < 0 ? -1 : 1;
          e = Math.abs(e);
          let l = 1 / (1 + s * e), u = ((((a * l + n) * l + r) * l + i) * l + t) * l;
          return o * (1 - u * Math.exp(-e * e));
        }
        function Dl(e, t) {
          if (t.isNegative()) return e._BIGNUM_NAN;
          let i = e._cache("gamma-p-ln", () => ["0.99999999999999709182", "57.156235665862923517", "-59.597960355475491248", "14.136097974741747174", "-0.49191381609762019978", "0.33994649984811888699e-4", "0.46523628927048575665e-4", "-0.98374475304879564677e-4", "0.15808870322491248884e-3", "-0.21026444172410488319e-3", "0.2174396181152126432e-3", "-0.16431810653676389022e-3", "0.84418223983852743293e-4", "-0.2619083840158140867e-4", "0.36899182659531622704e-5"].map((s) => e.bignum(s))), r = i[0];
          for (let s = i.length - 1; s > 0; --s) r = r.add(i[s].div(t.add(s)));
          let n = e._cache("gamma-g-ln", () => e.bignum(607).div(128)), a = t.add(n).add(e._BIGNUM_HALF);
          return e._BIGNUM_NEGATIVE_ONE.acos().mul(e._BIGNUM_TWO).log().mul(e._BIGNUM_HALF).add(a.log().mul(t.add(e._BIGNUM_HALF)).minus(a).add(r.log()).minus(t.log()));
        }
        function Pl(e, t) {
          if (t.lessThan(e._BIGNUM_HALF)) {
            let a = e._BIGNUM_NEGATIVE_ONE.acos();
            return a.div(a.mul(t).sin().mul(Pl(e, e._BIGNUM_ONE.sub(t))));
          }
          if (t.greaterThan(100)) return Dl(e, t).exp();
          t = t.sub(1);
          let i = e._cache("lanczos-7-c", () => ["0.99999999999980993227684700473478", "676.520368121885098567009190444019", "-1259.13921672240287047156078755283", "771.3234287776530788486528258894", "-176.61502916214059906584551354", "12.507343278686904814458936853", "-0.13857109526572011689554707", "9.984369578019570859563e-6", "1.50563273514931155834e-7"].map((a) => e.bignum(a))), r = i[0];
          for (let a = 1; a < 9; a++) r = r.add(i[a].div(t.add(a)));
          let n = t.add(7).add(e._BIGNUM_HALF);
          return e._BIGNUM_NEGATIVE_ONE.acos().times(e._BIGNUM_TWO).sqrt().mul(r.mul(n.neg().exp()).mul(n.pow(t.add(e._BIGNUM_HALF))));
        }
        function Va(e) {
          let t = 0, i = 0;
          for (let r of e) t += r, i++;
          return i === 0 ? NaN : t / i;
        }
        function Kh(e, t) {
          let i = e(0), r = 0;
          for (let n of t) i = i.add(n), r++;
          return r === 0 ? e(NaN) : i.div(r);
        }
        function fi(e) {
          let t = [...e].sort((r, n) => r - n), i = Math.floor(t.length / 2);
          return t.length % 2 === 0 ? (t[i - 1] + t[i]) / 2 : t[i];
        }
        function Ui(e) {
          let t = [...e].sort((r, n) => r.cmp(n)), i = Math.floor(t.length / 2);
          return t.length % 2 === 0 ? t[i - 1].add(t[i]).div(2) : t[i];
        }
        function wr(e) {
          let t = 0, i = 0, r = 0;
          for (let n of e) t += n, i += n * n, r++;
          return r === 0 ? NaN : (i - t * t / r) / (r - 1);
        }
        function Fl(e, t) {
          let i = e(0), r = e(0), n = 0;
          for (let a of t) i = i.add(a), r = r.add(a.mul(a)), n++;
          return n === 0 ? e(NaN) : r.sub(i.mul(i).div(n)).div(n - 1);
        }
        function kr(e) {
          let t = 0, i = 0, r = 0;
          for (let n of e) t += n, i += n * n, r++;
          return r === 0 ? NaN : (i - t * t / r) / r;
        }
        function Ll(e, t) {
          let i = e(0), r = e(0), n = 0;
          for (let a of t) i = i.add(a), r = r.add(a.mul(a)), n++;
          return n === 0 ? e(NaN) : r.sub(i.mul(i).div(n)).div(n);
        }
        function zl(e) {
          return Math.sqrt(wr(e));
        }
        function Ol(e) {
          return Math.sqrt(kr(e));
        }
        function Ba(e) {
          let t = 0, i = 0, r = 0, n = 0;
          for (let s of e) {
            let o = s;
            if (!Number.isFinite(o)) return NaN;
            t += o, i += o * o, r += o * o * o * o, n++;
          }
          if (n === 0) return NaN;
          let a = (i - t * t / n) / (n - 1);
          return (r - 4 * t * i / n + 6 * t * t * t / n / n - 3 * t * t * t * t / n / n / n) / (a * a);
        }
        function Xh(e, t) {
          let i = e(0), r = e(0), n = e(0), a = 0;
          for (let o of t) {
            let l = o;
            if (!l.isFinite()) return e(NaN);
            i = i.add(l), r = r.add(l.mul(l)), n = n.add(l.mul(l).mul(l).mul(l)), a++;
          }
          if (a === 0) return e(NaN);
          let s = r.sub(i.mul(i).div(a)).div(a - 1);
          return n.sub(i.mul(r).mul(4).div(a)).add(i.mul(i).mul(i).mul(6).div(a).div(a)).sub(i.mul(i).mul(i).mul(i).div(a).div(a).div(a)).div(s.mul(s));
        }
        function Za(e) {
          let t = 0, i = 0, r = 0, n = 0;
          for (let s of e) {
            let o = s;
            if (!Number.isFinite(o)) return NaN;
            t += o, i += o * o, r += o * o * o, n++;
          }
          if (n === 0) return NaN;
          let a = (i - t * t / n) / (n - 1);
          return (r - i * t / n) / (n - 1) / Math.pow(a, 1.5) * Math.sqrt(n * 1);
        }
        function em(e, t) {
          let i = e(0), r = e(0), n = e(0), a = 0;
          for (let o of t) {
            let l = o;
            if (!l.isFinite()) return e(NaN);
            i = i.add(l), r = r.add(l.mul(l)), n = n.add(l.mul(l).mul(l)), a++;
          }
          if (a === 0) return e(NaN);
          let s = r.sub(i.mul(i).div(a)).div(a - 1);
          return n.sub(r.mul(i).div(a)).div(a - 1).div(s.pow(1.5)).mul(a).sqrt();
        }
        function Ga(e) {
          let t = {};
          for (let n of e) t[n] = (t[n] ?? 0) + 1;
          let i = 0, r = NaN;
          for (let n in t) {
            let a = t[n];
            a > i && (i = a, r = +n);
          }
          return r;
        }
        function tm(e, t) {
          let i = {};
          for (let a of t) i[a.toString()] = (i[a.toString()] ?? 0) + 1;
          let r = 0, n = e(NaN);
          for (let a in i) {
            let s = i[a];
            s > r && (r = s, n = e(a));
          }
          return n;
        }
        function ja(e) {
          let t = [...e].sort((s, o) => s - o), i = Math.floor(t.length / 2), r = fi(t.slice(0, i)), n = fi(t), a = fi(t.slice(i));
          return [r, n, a];
        }
        function im(e) {
          let t = [...e].sort((s, o) => s.cmp(o)), i = Math.floor(t.length / 2), r = Ui(t.slice(0, i)), n = Ui(t), a = Ui(t.slice(i));
          return [r, n, a];
        }
        function Ua(e) {
          let t = [...e].sort((a, s) => a - s), i = Math.floor(t.length / 2), r = t.slice(0, i), n = t.slice(i + 1);
          return fi(n) - fi(r);
        }
        function rm(e) {
          let t = [...e].sort((a, s) => a.cmp(s)), i = Math.floor(t.length / 2), r = t.slice(0, i), n = t.slice(i + 1);
          return Ui(n).sub(Ui(r));
        }
        var nm = { Add: ["+", 11], Negate: ["-", 14], Subtract: ["-", 11], Multiply: ["*", 12], Divide: ["/", 13], Equal: ["===", 8], NotEqual: ["!==", 8], LessEqual: ["<=", 9], GreaterEqual: [">=", 9], Less: ["<", 9], Greater: [">", 9], And: ["&&", 4], Or: ["||", 3], Not: ["!", 14] }, am = { Abs: "Math.abs", Add: (e, t) => e.length === 1 ? t(e[0]) : `(${e.map((i) => t(i)).join(" + ")})`, Arccos: "Math.acos", Arccosh: "Math.acosh", Arccot: ([e], t) => {
          if (e === null) throw new Error("Arccot: no argument");
          return `Math.atan(1 / (${t(e)}))`;
        }, Arccoth: ([e], t) => {
          if (e === null) throw new Error("Arccoth: no argument");
          return `Math.atanh(1 / (${t(e)}))`;
        }, Arccsc: ([e], t) => {
          if (e === null) throw new Error("Arccsc: no argument");
          return `Math.asin(1 / (${t(e)}))`;
        }, Arccsch: ([e], t) => {
          if (e === null) throw new Error("Arccsch: no argument");
          return `Math.asinh(1 / (${t(e)}))`;
        }, Arcsec: ([e], t) => {
          if (e === null) throw new Error("Arcsec: no argument");
          return `Math.acos(1 / (${t(e)}))`;
        }, Arcsech: ([e], t) => {
          if (e === null) throw new Error("Arcsech: no argument");
          return `Math.acosh(1 / (${t(e)}))`;
        }, Arcsin: "Math.asin", Arcsinh: "Math.asinh", Arctan: "Math.atan", Arctanh: "Math.atanh", Ceiling: "Math.ceil", Chop: "_SYS.chop", Cos: "Math.cos", Cosh: "Math.cosh", Cot: ([e], t) => {
          if (e === null) throw new Error("Cot: no argument");
          return Bl("Math.cos(${x}) / Math.sin(${x})", t(e));
        }, Coth: ([e], t) => {
          if (e === null) throw new Error("Coth: no argument");
          return Bl("(Math.cosh(${x}) / Math.sinh(${x}))", t(e));
        }, Csc: ([e], t) => {
          if (e === null) throw new Error("Csc: no argument");
          return `1 / Math.sin(${t(e)})`;
        }, Csch: ([e], t) => {
          if (e === null) throw new Error("Csch: no argument");
          return `1 / Math.sinh(${t(e)})`;
        }, Exp: "Math.exp", Floor: "Math.floor", Gamma: "_SYS.gamma", GCD: "_SYS.gcd", Integrate: (e, t, i) => cm(e, t, i), LCM: "_SYS.lcm", Limit: (e, t) => `_SYS.limit(${t(e[0])}, ${t(e[1])})`, Ln: "Math.log", List: (e, t) => `[${e.map((i) => t(i)).join(", ")}]`, Log: (e, t) => e.length === 1 ? `Math.log10(${t(e[0])})` : `(Math.log(${t(e[0])}) / Math.log(${t(e[1])}))`, LogGamma: "_SYS.lngamma", Lb: "Math.log2", Max: "Math.max", Mean: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.mean(${t(e[0])})` : `_SYS.mean([${e.map((i) => t(i)).join(", ")}])`, Median: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.median(${t(e[0])})` : `_SYS.median([${e.map((i) => t(i)).join(", ")}])`, Variance: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.variance(${t(e[0])})` : `_SYS.variance([${e.map((i) => t(i)).join(", ")}])`, PopulationVariance: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.populationVariance(${t(e[0])})` : `_SYS.populationVariance([${e.map((i) => t(i)).join(", ")}])`, StandardDeviation: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.standardDeviation(${t(e[0])})` : `_SYS.standardDeviation([${e.map((i) => t(i)).join(", ")}])`, PopulationStandardDeviation: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.populationStandardDeviation(${t(e[0])})` : `_SYS.populationStandardDeviation([${e.map((i) => t(i)).join(", ")}])`, Kurtosis: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.kurtosis(${t(e[0])})` : `_SYS.kurtosis([${e.map((i) => t(i)).join(", ")}])`, Skewness: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.skewness(${t(e[0])})` : `_SYS.skewness([${e.map((i) => t(i)).join(", ")}])`, Mode: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.mode(${t(e[0])})` : `_SYS.mode([${e.map((i) => t(i)).join(", ")}])`, Quartiles: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.quartiles(${t(e[0])})` : `_SYS.quartiles([${e.map((i) => t(i)).join(", ")}])`, InterquartileRange: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.interquartileRange(${t(e[0])})` : `_SYS.interquartileRange([${e.map((i) => t(i)).join(", ")}])`, Min: "Math.min", Power: (e, t) => {
          let i = e[0];
          if (i === null) throw new Error("Power: no argument");
          let r = e[1].re;
          return r === 0.5 ? `Math.sqrt(${t(i)})` : r === 1 / 3 ? `Math.cbrt(${t(i)})` : r === 1 ? t(i) : r === -1 ? `(1 / (${t(i)}))` : r === -0.5 ? `(1 / Math.sqrt(${t(i)}))` : `Math.pow(${t(i)}, ${t(e[1])})`;
        }, Range: (e, t) => {
          if (e.length === 0) return "[]";
          if (e.length === 1) return `Array.from({length: ${t(e[0])}}, (_, i) => i)`;
          let i = t(e[0]), r = t(e[1]), n = e[2] ? t(e[2]) : "1";
          if (i === null) throw new Error("Range: no start");
          if (r === null && (r = i, i = "1"), n === "0") throw new Error("Range: step cannot be zero");
          if (parseFloat(n) === 1) {
            let a = parseFloat(r), s = parseFloat(i);
            return a !== null && s !== null ? a - s < 50 ? `[${Array.from({ length: a - s + 1 }, (o, l) => s + l).join(", ")}]` : `Array.from({length: ${a - s + 1} 
        }, (_, i) => ${i} + i)` : `Array.from({length: ${r} - ${i} + 1
      }, (_, i) => ${i} + i)`;
          }
          return `Array.from({length: Math.floor((${r} - ${i}) / ${n}) + 1}, (_, i) => ${i} + i * ${n})`;
        }, Root: ([e, t], i) => {
          if (e === null) throw new Error("Root: no argument");
          return t === null ? `Math.sqrt(${i(e)})` : (t == null ? void 0 : t.re) === 2 ? `Math.sqrt(${i(e)})` : (t == null ? void 0 : t.re) === 3 ? `Math.cbrt(${i(e)})` : isNaN(t == null ? void 0 : t.re) ? `Math.pow(${i(e)}, 1 / (${i(t)}))` : `Math.pow(${i(e)},  ${1 / t.re})`;
        }, Random: "Math.random", Round: "Math.round", Square: (e, t) => {
          let i = e[0];
          if (i === null) throw new Error("Square: no argument");
          return `Math.pow(${t(i)}, 2)`;
        }, Sec: (e, t) => {
          let i = e[0];
          if (i === null) throw new Error("Sec: no argument");
          return `1 / Math.cos(${t(i)})`;
        }, Sech: (e, t) => {
          let i = e[0];
          if (i === null) throw new Error("Sech: no argument");
          return `1 / Math.cosh(${t(i)})`;
        }, Sgn: "Math.sign", Sin: "Math.sin", Sinh: "Math.sinh", Sqrt: "Math.sqrt", Tan: "Math.tan", Tanh: "Math.tanh" }, sm = class extends Function {
          constructor(t, i = "") {
            super("_SYS", "_", i ? `${i};return ${t}` : `return ${t}`);
            d(this, "SYS", { chop: Eo, factorial: To, gamma: ji, gcd: dt, integrate: (t, i, r) => _n(t, i, r, 1e7).estimate, lcm: ga, lngamma: wn, limit: Pi, mean: Va, median: fi, variance: wr, populationVariance: kr, standardDeviation: zl, populationStandardDeviation: Ol, kurtosis: Ba, skewness: Za, mode: Ga, quartiles: ja, interquartileRange: Ua });
            return new Proxy(this, { apply: (r, n, a) => super.apply(n, [this.SYS, ...a]), get: (r, n) => n === "toString" ? () => t : n === "isCompiled" ? !0 : r[n] });
          }
        }, Rl = class extends Function {
          constructor(t, i) {
            super("_SYS", ...i, `return ${t}`);
            d(this, "SYS", { chop: Eo, factorial: To, gamma: ji, gcd: dt, integrate: (t, i, r) => _n(t, i, r, 1e7).estimate, lcm: ga, lngamma: wn, limit: Pi, mean: Va, median: fi, variance: wr, populationVariance: kr, standardDeviation: zl, populationStandardDeviation: Ol, kurtosis: Ba, skewness: Za, mode: Ga, quartiles: ja, interquartileRange: Ua });
            return new Proxy(this, { apply: (r, n, a) => super.apply(n, [this.SYS, ...a]), get: (r, n) => n === "toString" ? () => `(${i.join(", ")}) => ${t}` : n === "isCompiled" ? !0 : r[n] });
          }
        };
        function om(e, t) {
          var r;
          if (e.operator === "Function") {
            let n = e.ops, a = n.slice(1).map((o) => o.symbol ?? "_"), s = ke(n[0].canonical, { ...t, var: (o) => a.includes(o) ? o : t.var(o) });
            return new Rl(s, a);
          }
          if (e.symbol) {
            let n = (r = t.operators) == null ? void 0 : r.call(t, e.symbol);
            if (n) return new Rl(`a ${n[0]} b`, ["a", "b"]);
          }
          let i = ke(e, t);
          return new sm(i, t.preamble);
        }
        function lm(e, t, i, r = [], n) {
          let a = e.unknowns, s = r.map((l) => {
            if (typeof l == "function") return l.toString();
            throw new Error(`Unsupported import \`${l}\``);
          }).join(`
`), o = t ? Object.fromEntries(Object.entries(t).filter((l, u) => typeof u != "string")) : {};
          if (t) for (let [l, u] of Object.entries(t)) typeof u == "function" && (fm(u) ? (s += `${u.toString()};
`, o[l] = u.name) : (s += `const ${l} = ${u.toString()};
`, o[l] = l));
          return om(e, { operators: (l) => nm[l], functions: (l) => o != null && o[l] ? o[l] : am[l], var: (l) => {
            if (i && l in i) return JSON.stringify(i[l]);
            let u = { Pi: "Math.PI", ExponentialE: "Math.E", NaN: "Number.NaN", ImaginaryUnit: "Number.NaN", Half: "0.5", MachineEpsilon: "Number.EPSILON", GoldenRatio: "((1 + Math.sqrt(5)) / 2)", CatalanConstant: "0.91596559417721901", EulerGamma: "0.57721566490153286" }[l];
            if (u !== void 0) return u;
            if (a.includes(l)) return `_.${l}`;
          }, string: (l) => JSON.stringify(l), number: (l) => l.toString(), indent: 0, ws: (l) => l ?? "", preamble: (n ?? "") + s });
        }
        function Vl(e, t, i, r, n) {
          var s, o;
          if (t === "Error") throw new Error("Error");
          if (t === "Sequence") return i.length === 0 ? "" : `(${i.map((l) => ke(l, n, r)).join(", ")})`;
          if (t === "Sum" || t === "Product") return um(t, i, n);
          if (i.every((l) => !l.isCollection)) {
            let l = (s = n.operators) == null ? void 0 : s.call(n, t);
            if (wi(t) && i.length > 2 && l) {
              let u = [];
              for (let c = 0; c < i.length - 1; c++) u.push(Vl(e, t, [i[c], i[c + 1]], l[1], n));
              return `(${u.join(") && (")})`;
            }
            if (l !== void 0) {
              if (i === null) return "";
              let u;
              return i.length === 1 ? u = `${l[0]}${ke(i[0], n, l[1])}` : u = i.map((c) => ke(c, n, l[1])).join(` ${l[0]} `), l[1] < r ? `(${u})` : u;
            }
          }
          if (t === "Function") {
            let l = i.slice(1).map((u) => u.symbol);
            return `((${l.join(", ")}) => ${ke(i[0].canonical, { ...n, var: (u) => l.includes(u) ? u : n.var(u) })})`;
          }
          if (t === "Declare") return `let ${i[0].symbol}`;
          if (t === "Assign") return `${i[0].symbol} = ${ke(i[1], n)}`;
          if (t === "Return") return `return ${ke(i[0], n)}`;
          if (t === "If") {
            if (i.length !== 3) throw new Error("If: wrong number of arguments");
            return `((${ke(i[0], n)}) ? (${ke(i[1], n)}) : (${ke(i[2], n)}))`;
          }
          if (t === "Block") {
            let l = [];
            for (let c of i) c.operator === "Declare" && l.push(c.ops[0].symbol);
            if (i.length === 1 && l.length === 0) return ke(i[0], n);
            let u = i.map((c) => ke(c, { ...n, var: (f) => l.includes(f) ? f : n.var(f) }));
            return u[u.length - 1] = `return ${u[u.length - 1]}`, `(() => {${n.ws(`
`)}${u.join(`;${n.ws(`
`)}`)}${n.ws(`
`)}})()`;
          }
          let a = (o = n.functions) == null ? void 0 : o.call(n, t);
          if (!a) throw new Error(`Unknown operator \`${t}\``);
          if (typeof a == "function") {
            let l = e.lookupDefinition(t);
            if (Te(l) && l.operator.broadcastable && i.length === 1 && We(i[0])) {
              let u = Sr();
              return `(${ke(i[0], n)}).map((${u}) => ${a([i[0].engine.box(u)], (c) => ke(c, n), n)})`;
            }
            return a(i, (u) => ke(u, n), n);
          }
          return i === null ? `${a}()` : `${a}(${i.map((l) => ke(l, n)).join(", ")})`;
        }
        function ke(e, t, i = 0) {
          var n, a;
          if (e === void 0) return "";
          if (!e.isValid) throw new Error(`Cannot compile invalid expression: "${e.toString()}"`);
          let r = e.symbol;
          if (r !== null) {
            let s = (n = t.operators) == null ? void 0 : n.call(t, r);
            return s !== void 0 ? `(a,b) => a ${s[0]} b` : ((a = t.var) == null ? void 0 : a.call(t, r)) ?? r;
          }
          if (e.isNumberLiteral) {
            if (e.im !== 0) throw new Error("Complex numbers are not supported");
            return t.number(e.re);
          }
          return e.string !== null ? t.string(r) : Vl(e.engine, e.operator, e.ops, i, t);
        }
        function um(e, t, i) {
          if (t === null) throw new Error("Sum/Product: no arguments");
          if (!t[0]) throw new Error("Sum/Product: no body");
          let { index: r, lower: n, upper: a, isFinite: s } = Ra(t[1]), o = e === "Sum" ? "+" : "*";
          if (!r) {
            let c = Sr(), f = Sr();
            return `${ke(t[0], i)}.reduce((${f}, ${c}) => ${f} ${o} ${c}, ${o === "+" ? "0" : "1"})`;
          }
          let l = ke(t[0], { ...i, var: (c) => c === r ? r : i.var(c) }), u = Sr();
          return `(() => {
  let ${u} = ${o === "+" ? "0" : "1"};
  let ${r} = ${n};
  while (${r} <= ${a}) {
    ${u} ${o}= ${l};
    ${r}++;
  }
  return ${u};
})()`;
        }
        function Bl(e, t) {
          if (/^[\p{L}_][\p{L}\p{N}_]*$/u.test(t) || /^[0-9]+$/.test(t)) return new Function("x", `return \`${e}\`;`)(t);
          {
            let i = Sr();
            return new Function("x", `return \`(() => { const ${i} = \${x}; return ${e.replace(/\\\${x}/g, i)}; })()\`;`)(t);
          }
        }
        function Sr() {
          return `_${Math.random().toString(36).substring(4)}`;
        }
        function cm(e, t, i) {
          let { index: r, lower: n, upper: a } = Ra(e[1]), s = ke(e[0], { ...i, var: (o) => o === r ? o : i.var(o) });
          return `_SYS.integrate((${r}) => (${s}), ${n}, ${a})`;
        }
        function fm(e) {
          let t = e.toString();
          return t.includes("=>") ? !1 : t.startsWith("function ") && t.includes(e.name);
        }
        function Zl(e, t, i) {
          if (i.repeatingDecimal && i.repeatingDecimal !== "none") {
            let a = e.slice(0, -1);
            for (let s = 0; s < e.length - 16; s++) {
              let o = a.substring(0, s);
              for (let l = 0; l < 17; l++) {
                let u = a.substring(s, s + l + 1), c = Math.floor((a.length - o.length) / u.length);
                if (c <= 3) break;
                if ((o + u.repeat(c + 1)).startsWith(a)) {
                  if (u === "0") return Ha(o, i);
                  let f = { vinculum: "\\overline{#}", parentheses: "(#)", dots: "\\overset{\\cdots}{#1}#2\\overset{\\cdots}{#3}", arc: "\\wideparen{#}" }[i.repeatingDecimal] ?? "\\overline{#}";
                  return f = f.replace(/#1/g, u[0]).replace(/#2/g, u.slice(1)).replace(/#3/g, u.slice(-1)).replace(/#/, u), Ha(o, i) + f;
                }
              }
            }
          }
          let r = typeof i.fractionalDigits == "number" ? i.fractionalDigits : 1 / 0;
          r < 0 && (r = r - t), r < 0 && (r = 0);
          let n = e.length > r;
          return n && (e = e.substring(0, r)), e = Ha(e, i), n && (e += i.truncationMarker), e;
        }
        function Gl(e, t) {
          return !e || e === "0" ? "" : t.beginExponentMarker ? t.beginExponentMarker + e + (t.endExponentMarker ?? "") : `10^{${e}}`;
        }
        function pm(e, t) {
          if (e === null) return "";
          let i;
          if (typeof e == "number" || typeof e == "string") i = e;
          else if (typeof e == "object" && "num" in e) i = e.num;
          else return "";
          if (typeof i == "number") {
            if (i === 1 / 0) return t.positiveInfinity;
            if (i === -1 / 0) return t.negativeInfinity;
            if (Number.isNaN(i)) return t.notANumber;
            let a;
            return t.notation === "engineering" ? a = kn(i.toExponential(), t, 3) : t.notation === "scientific" && (a = kn(i.toExponential(), t)), a ?? Wa(i.toString(), t);
          }
          if (i = i.toLowerCase().replace(/[\u0009-\u000d\u0020\u00a0]/g, ""), i === "infinity" || i === "+infinity" || i === "oo" || i === "+oo") return t.positiveInfinity;
          if (i === "-infinity" || i === "-oo") return t.negativeInfinity;
          if (i === "nan") return t.notANumber;
          if (!/^[-+\.]?[0-9]/.test(i)) return "";
          if (i = i.replace(/[nd]$/, ""), /\([0-9]+\)/.test(i)) {
            let [a, s, o, l] = i.match(/(.+)\(([0-9]+)\)(.*)$/) ?? [];
            i = s + o.repeat(6) + l;
          }
          let r = "";
          for (i[0] === "-" ? (r = "-", i = i.substring(1)) : i[0] === "+" && (i = i.substring(1)); i[0] === "0"; ) i = i.substring(1);
          i.length === 0 ? i = "0" : i[0] === "." && (i = "0" + i);
          let n;
          return t.notation === "engineering" ? n = kn(i, t, 3) : t.notation === "scientific" && (n = kn(i, t)), r + (n ?? Wa(i, t));
        }
        function kn(e, t, i = 1) {
          let r = e.match(/^(.*)[e|E]([-+]?[0-9]+)$/);
          if (!r) {
            let c = "";
            if (e[0] === "-" ? (c = "-", e = e.substring(1)) : e[0] === "+" && (e = e.substring(1)), e.indexOf(".") < 0) e.length === 1 ? e = c + e + "e+0" : e = c + e[0] + "." + e.slice(1) + "e+" + (e.length - 1).toString();
            else {
              let [f, p, g] = e.match(/^(.*)\.(.*)$/);
              for (g || (g = ""); p.startsWith("0"); ) p = p.substring(1);
              p ? e = c + p[0] + "." + p.slice(1) + g + "e+" + (p.length - 1).toString() : e = c + "0." + g + "e+0";
            }
            r = e.match(/^(.*)[e|E]([-+]?[0-9]+)$/);
          }
          if (!r) return Wa(e, t);
          let n = parseInt(r[2]), a = r[1];
          if (Math.abs(n) % i !== 0) {
            let c = n > 0 ? n % i : -((i + n) % i);
            n = n >= 0 ? n - c : n + c;
            let [f, p, g] = a.match(/^(.*)\.(.*)$/) ?? ["", a, ""];
            a = p + (g + "00000000000000000").slice(0, Math.abs(c)) + "." + g.slice(Math.abs(c));
          }
          let s = t.avoidExponentsInRange;
          if (s && n >= s[0] && n <= s[1]) return;
          let o = "", l = a;
          r = l.match(/^(.*)\.(.*)$/), r && (l = r[1], o = r[2]);
          let u = Gl(Number(n).toString(), t);
          if (o = Zl(o, l.length, t), o && (o = t.decimalSeparator + o), l = Wl(l, t), !u) return l + o;
          if (!o) {
            if (l === "1") return u;
            if (l === "-1") return "-" + u;
          }
          return l + o + t.exponentProduct + u;
        }
        function Wa(e, t) {
          let i = e.match(/^(.*)[e|E]([-+]?[0-9]+)$/i), r = 0;
          i != null && i[1] && i[2] && (r = parseInt(i[2]), e = i[1]);
          let n = (i == null ? void 0 : i[1]) ?? e, a = "";
          i = e.match(/^(.*)\.(.*)$/), i != null && i[1] && i[2] && (n = i[1], a = i[2]), r !== 0 && a && (n += a, r -= a.length, a = "");
          let s = t.avoidExponentsInRange;
          r !== 0 && s && r >= s[0] && r <= s[1] && ([n, a] = gm(n, a, r), r = 0);
          let o = Gl(r.toString(), t);
          if (a && (a = t.decimalSeparator + Zl(a, n.length, t)), n = Wl(n, t), !o) return n + a;
          if (!a) {
            if (n === "1") return o;
            if (n === "-1") return "-" + o;
          }
          return n + a + t.exponentProduct + o;
        }
        function jl(e, t, i) {
          let r = new RegExp(`(\\d{${t}})(?=\\d)`, "g");
          return e.replace(r, `$1${i}`);
        }
        function hm(e, t, i) {
          let r = new RegExp(`(\\d{${t}})(?=\\d)`, "g"), n = i.split("").reverse().join("");
          return e.split("").reverse().join("").replace(r, `$1${n}`).split("").reverse().join("");
        }
        function mm(e, t) {
          let i = e.split("").reverse().join(""), r = t.split("").reverse().join(""), n = i.replace(/(\d{3})(?=\d)/, `$1${r}`);
          return n = n.replace(/(\d{2})(?=(\d{2})+,)/g, `$1${r}`), n.split("").reverse().join("");
        }
        function Ul(e, t, i) {
          let r = t.digitGroup;
          typeof r != "string" && Array.isArray(r) && (r = r[i]);
          let n = typeof t.digitGroupSeparator == "string" ? t.digitGroupSeparator : t.digitGroupSeparator[i];
          return n ? r === "lakh" ? i === 0 ? mm(e, n) : jl(e, 3, n) : r === !1 || r <= 0 ? e : i === 1 ? jl(e, r, n) : hm(e, r, n) : e;
        }
        function Ha(e, t) {
          return Ul(e, t, 1);
        }
        function Wl(e, t) {
          return Ul(e, t, 0);
        }
        function gm(e, t, i) {
          let r = e + t, n = e.length + i, a, s;
          return n > 0 ? n >= r.length ? (r = r + "0".repeat(n - r.length), a = r, s = "") : (a = r.slice(0, n), s = r.slice(n)) : (a = "0", s = "0".repeat(-n) + r), [a, s];
        }
        var Ja = { deg: (e) => `${e}\\degree`, prime: (e) => `${e}^{\\prime}`, dprime: (e) => `${e}^{\\doubleprime}`, ring: (e) => `\\mathring{${e}}`, hat: (e) => `\\hat{${e}}`, tilde: (e) => `\\tilde{${e}}`, vec: (e) => `\\vec{${e}}`, bar: (e) => `\\overline{${e}}`, underbar: (e) => `\\underline{${e}}`, dot: (e) => `\\dot{${e}}`, ddot: (e) => `\\ddot{${e}}`, tdot: (e) => `\\dddot{${e}}`, qdot: (e) => `\\ddddot{${e}}`, acute: (e) => `\\acute{${e}}`, grave: (e) => `\\grave{${e}}`, breve: (e) => `\\breve{${e}}`, check: (e) => `\\check{${e}}` }, Qa = { upright: (e) => `\\mathrm{${e}}`, italic: (e) => `\\mathit{${e}}`, bold: (e) => `\\mathbf{${e}}`, script: (e) => `\\mathscr{${e}}`, fraktur: (e) => `\\mathfrak{${e}}`, doublestruck: (e) => `\\mathbb{${e}}`, blackboard: (e) => `\\mathbb{${e}}`, calligraphic: (e) => `\\mathcal{${e}}`, gothic: (e) => `\\mathfrak{${e}}`, sansserif: (e) => `\\mathsf{${e}}`, monospace: (e) => `\\mathtt{${e}}` }, dm = class {
          constructor(e, t) {
            d(this, "options");
            d(this, "dictionary");
            d(this, "level", -1);
            this.dictionary = e, this.options = t;
          }
          wrap(e, t) {
            if (e == null) return "";
            if (t === void 0) return this.wrapString(this.serialize(e), this.options.groupStyle(e, this.level + 1));
            if (typeof e == "number" || tn(e)) {
              let r = J(e);
              return r !== null && r < 0 && t > Ie ? this.wrap(e) : this.serialize(e);
            }
            let i = T(e);
            if (i && i !== "Delimiter" && i !== "Subscript") {
              let r = this.dictionary.ids.get(i);
              if (r && (r.kind === "symbol" || r.kind === "expression" || r.kind === "prefix" || r.kind === "infix" || r.kind === "postfix") && r.precedence < t) return this.wrapString(this.serialize(e), this.options.applyFunctionStyle(e, this.level));
            }
            return this.serialize(e);
          }
          wrapShort(e) {
            if (e == null) return "";
            let t = this.serialize(e);
            if (V(e) !== null || Fi(e) && !/^(-|\.)/.test(t)) return t;
            let i = T(e);
            return i === "Delimiter" && ge(e) === 1 || i !== "Add" && i !== "Negate" && i !== "Subtract" && i !== "PlusMinus" && i !== "Multiply" ? t : this.wrapString(t, this.options.groupStyle(e, this.level + 1));
          }
          wrapString(e, t, i) {
            if (t === "none") return e;
            i ?? (i = "()");
            let r = (i == null ? void 0 : i[0]) ?? ".", n = (i == null ? void 0 : i[1]) ?? ".";
            return r === '"' ? r = "``" : r === "|" ? r = "\\lvert" : r = fn[r] ?? r, n === '"' ? n = "''" : n === "|" ? n = "\\rvert" : n = fn[n] ?? n, r === "." && n === "." ? e : ((r === "." || n === ".") && t === "normal" && (t = "scaled"), t === "scaled" ? `\\left${r}${e}\\right${n}}` : t === "big" ? `${`\\Bigl${r}`}${e}${`\\Bigr${n}`})` : r + e + n);
          }
          wrapArguments(e) {
            return this.wrapString(C(e).map((t) => this.serialize(t)).join(", "), this.options.applyFunctionStyle(e, this.level));
          }
          serializeSymbol(e, t) {
            var i;
            return (t == null ? void 0 : t.kind) === "function" ? Ya(V(e) ?? "") ?? "" : ((i = t == null ? void 0 : t.serialize) == null ? void 0 : i.call(t, this, e)) ?? Ya(V(e)) ?? "";
          }
          serializeFunction(e, t) {
            if (t != null && t.serialize) return t.serialize(this, e);
            let i = T(e);
            return Ya(i, "auto") + this.wrapArguments(e);
          }
          serialize(e) {
            if (e == null) return "";
            this.level += 1;
            try {
              let t = (() => {
                let i = pm(e, this.options);
                if (i) return i;
                let r = ae(e);
                if (r !== null) return `\\text{${r}}`;
                let n = V(e);
                if (n !== null) return this.serializeSymbol(e, this.dictionary.ids.get(n));
                let a = T(e);
                if (a) {
                  let s = this.dictionary.ids.get(a);
                  return this.serializeFunction(e, s);
                }
                throw Error(`Syntax error ${e ? JSON.stringify(e, void 0, 4) : ""}`);
              })();
              return this.level -= 1, t ?? "";
            } catch {
            }
            return this.level -= 1, "";
          }
          applyFunctionStyle(e, t) {
            return this.options.applyFunctionStyle(e, t);
          }
          groupStyle(e, t) {
            return this.options.groupStyle(e, t);
          }
          rootStyle(e, t) {
            return this.options.rootStyle(e, t);
          }
          fractionStyle(e, t) {
            return this.options.fractionStyle(e, t);
          }
          logicStyle(e, t) {
            return this.options.logicStyle(e, t);
          }
          powerStyle(e, t) {
            return this.options.powerStyle(e, t);
          }
          numericSetStyle(e, t) {
            return this.options.numericSetStyle(e, t);
          }
        };
        function ym(e) {
          var s;
          let t = ((s = e.match(/^([^_]+)/)) == null ? void 0 : s[1]) ?? "", i = Wt.findIndex((o) => t === o[0]);
          if (i >= 0) return [Wt[i][1], e.substring(Wt[i][0].length)];
          let r = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10" };
          if (i = Object.keys(r).findIndex((o) => e.startsWith(o)), i >= 0) {
            let o = Object.keys(r)[i];
            return [r[o], e.substring(o.length)];
          }
          let n = e.codePointAt(0);
          if (i = Wt.findIndex((o) => o[2] === n), i >= 0) return [Wt[i][1], e.substring(1)];
          let a = { plus: "+", minus: "-", pm: "\\pm", ast: "\\ast", dag: "\\dag", ddag: "\\ddag", hash: "\\#", bottom: "\\bot", top: "\\top", bullet: "\\bullet", circle: "\\circ", diamond: "\\diamond", times: "\\times", square: "\\square", star: "\\star" };
          if (i = Object.keys(a).findIndex((o) => t === o), i >= 0) {
            let o = Object.keys(a)[i];
            return [a[o], e.substring(o.length)];
          }
          return [t, e.substring(t.length)];
        }
        function bm(e) {
          let [t, i] = ym(e), r = [];
          for (; i.length > 0; ) {
            let a = i.match(/^_([a-zA-Z]+)(.*)/);
            if (!a || !Ja[a[1]]) break;
            r.push(a[1]), i = a[2];
          }
          let n = [];
          for (; i.length > 0; ) {
            let a = i.match(/^_([a-zA-Z]+)(.*)/);
            if (!a || !Qa[a[1]]) break;
            n.push(a[1]), i = a[2];
          }
          return [t, r, n, i];
        }
        function Sn(e, t = !0, i = "auto") {
          let [r, n, a, s] = bm(e);
          for (let o of n) Ja[o] && (r = Ja[o](r));
          if (t) {
            let o = [], l = [], u = r.match(/^([^\d].*?)(\d+)$/);
            for (u && (l.push(u[2]), r = u[1]); s.length > 0; ) if (s.startsWith("__")) {
              let [c, f] = Sn(s.substring(2), !1, "none");
              o.push(c), s = f;
            } else if (s.startsWith("_")) {
              let [c, f] = Sn(s.substring(1), !1, "none");
              l.push(c), s = f;
            } else break;
            o.length > 0 && (r = sn("^", r, o.join(","))), l.length > 0 && (r = sn("_", r, l.join(",")));
          }
          for (let o of a) Qa[o] && (r = Qa[o](r));
          if (a.length === 0 && i !== "none") switch (i) {
            case "auto":
              zo(r) > 1 && (r = `\\mathrm{${r}}`);
              break;
            case "operator":
              r = `\\operatorname{${r}}`;
              break;
            case "italic":
              r = `\\mathit{${r}}`;
              break;
            case "upright":
              r = `\\mathrm{${r}}`;
              break;
          }
          return [r, s];
        }
        function Ya(e, t = "auto") {
          if (e === null) return null;
          if (Wr.test(e)) return e;
          let i = e.match(/^(_+)(.*)/);
          if (i) {
            let [a, s] = Sn(i[2], !0, "none");
            return `\\operatorname{${"\\_".repeat(i[1].length) + a + s}}`;
          }
          let [r, n] = Sn(e, !0, t);
          return n.length > 0 ? `\\operatorname{${e}}` : r;
        }
        function vm(e, t, i) {
          return new dm(t, i).serialize(e);
        }
        var Hl = { PositiveInfinity: "+oo", NegativeInfinity: "-oo", ComplexInfinity: "~oo", NaN: "NaN", Pi: "pi", ExponentialE: "e", ImaginaryUnit: "i", ContinuationPlaceholder: "...", alpha: "alpha", beta: "beta", gamma: "gamma", delta: "delta", epsilon: "epsilon", epsilonSymbol: "varepsilon", zeta: "zeta", eta: "eta", theta: "theta", thetaSymbol: "vartheta", iota: "iota", kappa: "kappa", lambda: "lambda", mu: "mu", nu: "nu", xi: "xi", omicron: "omicron", pi: "pi", rho: "rho", sigma: "sigma", tau: "tau", upsilon: "upsilon", phi: "phi", phiSymbol: "varphi", chi: "chi", psi: "psi", omega: "omega", Gamma: "Gamma", Delta: "Delta", Theta: "Theta", Lambda: "Lambda", Xi: "Xi", Sigma: "Sigma", Upsilon: "Upsilon", Phi: "Phi", Psi: "Psi", Omega: "Omega" }, Jl = { Add: [(e, t) => {
          var i;
          return ((i = e.ops) == null ? void 0 : i.reduce((r, n) => {
            if (n.operator === "Negate") {
              let a = t(n.op1, 10);
              return r === "" ? `-${a}` : a.startsWith("+") ? `${r} - ${a.substring(1)}` : a.startsWith("-") ? `${r} + ${a.substring(1)}` : `${r} - ${a}`;
            }
            return Ql(r, t(n, 10));
          }, "")) ?? "";
        }, 11], Negate: [(e, t) => {
          let i = t(e.op1, 14);
          return i === "Power" ? `-(${i})` : `-${i}`;
        }, 14], Subtract: [(e, t) => {
          var i;
          return ((i = e.ops) == null ? void 0 : i.reduce((r, n) => {
            let a = t(n, 10);
            return r === "" ? a : a.startsWith("-") ? `${r} - (${a})` : `${r} - ${a}`;
          }, "")) ?? "";
        }, 11], Multiply: [(e, t) => {
          if (!e.ops) return "";
          if (e.nops === 2) {
            let i = e.op1.numericValue;
            if (i !== null) {
              typeof i != "number" && i.im !== 0 && Xa(t(e.op2, 12), Ql(i.re.toString(), `${i.im}i`));
              let r = e.op2;
              if ((r.symbol || r.operator === "Power" || r.operator === "Square" || typeof Wi[r.operator] == "string") && Ri(i) && i[0] === 1) {
                let n = i[1];
                return `${t(r, 12)}/${n}`;
              }
              return Xa(t(e.op1, 12), t(e.op2, 12));
            }
          }
          return e.ops.reduce((i, r) => Xa(i, t(r, 12)), "");
        }, 12], Divide: ["/", 13], Power: [(e, t) => {
          let i = t(e.op2, 14);
          if (i === "1") return t(e.op1);
          if (i === "(1/2)" || i === "1/2" || i === "0.5") return `sqrt(${t(e.op1)})`;
          if (i === "-0.5") return `(1/sqrt(${t(e.op1)}))`;
          let r = t(e.op1, 14);
          return r.startsWith("-") && (r = `(${r})`), i.length === 1 ? `${r}^${i}` : `${r}^${Ke(i)}`;
        }, 15], Equal: ["===", 8], NotEqual: ["!==", 8], LessEqual: ["<=", 9], GreaterEqual: [">=", 9], Less: ["<", 9], Greater: [">", 9], And: ["&&", 4], Or: ["||", 3], Not: ["!", 14] }, Wi = { Abs: (e, t) => `|${t(e.op1)}|`, Sin: "sin", Cos: "cos", Tan: "tan", Sec: "sec", Csc: "csc", Arcsin: "arcsin", Arccos: "arccos", Arctan: "arctan", Sinh: "sinh", Cosh: "cosh", Tanh: "tanh", Sech: "sech", Csch: "csch", Coth: "coth", Ceil: "ceil", Exp: "exp", Factorial: (e, t) => `${t(e.op1, 12)}!`, Floor: "floor", Log: "log", Ln: "ln", Log10: "log10", Sqrt: "sqrt", Root: (e, t) => {
          let i = e.op1, r = e.op2;
          return r.is(2) ? `sqrt${Ke(t(i))}` : `root${Ke(t(r))}${Ke(t(i))}`;
        }, Square: (e, t) => `${t(e.op1, 12)}^2`, Det: "det", Dim: "dim", Mod: "mod", GCD: "gcd", LCM: "lcm", Lub: "lub", Glb: "glb", Max: "max", Min: "min", PlusMinus: (e, t) => {
          let [i, r] = e.ops ?? [];
          if (!r) return t(i);
          if (i && r) {
            let n = t(i), a = t(r);
            return `${n} ± ${a}`;
          }
          return i ? `± ${t(i)}` : r ? `± ${t(r)}` : "0";
        }, Sum: (e, t) => Ka(e, "sum", t), Product: (e, t) => Ka(e, "prod", t), Integrate: (e, t) => Ka(e, "int", t), Limit: (e, t) => {
          var n;
          let [i, r] = e.ops ?? [];
          if ((i == null ? void 0 : i.operator) === "Function") {
            let a = ((n = i.ops) == null ? void 0 : n.slice(2)) ?? [], s = i.op1 ?? i, o = null;
            return a.length === 1 && (o = a[0]), o ? `lim_(${t(o)} -> ${t(r)}) ${t(s)}` : `lim_(${t(r)}) ${t(s)}`;
          } else if (i != null && i.symbol) return `lim_(x -> ${t(r)}) ${t(i)}(x)`;
          return "lim";
        }, Delimiter: (e, t) => {
          var i;
          return xm(e.ops[0], (i = e.ops[1]) == null ? void 0 : i.string, t);
        }, Sequence: (e, t) => e.nops === 0 ? "" : e.ops.map((i) => t(i)).join(" "), List: (e, t) => {
          var i;
          return `[${((i = e.ops) == null ? void 0 : i.map((r) => t(r))) ?? ""}]`;
        }, Single: (e, t) => `(${e.ops.map((i) => t(i)).join(", ")})`, Pair: (e, t) => `(${e.ops.map((i) => t(i)).join(", ")})`, Triple: (e, t) => `(${e.ops.map((i) => t(i)).join(", ")})`, Tuple: (e, t) => `(${e.ops.map((i) => t(i)).join(", ")})`, Block: (e, t) => e.nops === 0 ? "{}" : e.nops === 1 ? `{${t(e.op1)}}` : `{    ${e.ops.map((i) => t(i)).join(`;
     `)}
    }`, EvaluateAt: (e, t) => {
          let i = e.op1, r = e.ops.slice(1);
          return r.length === 0 ? t(i) : r.length === 1 ? `(${t(i)})|_(${t(r[0])})` : r.length === 2 ? `(${t(i)})|_(${t(r[0])})^(${t(r[1])})` : `(${t(i)})|_(${r.map((n) => t(n)).join(", ")})`;
        }, Function: (e, t) => {
          let i = e.ops.slice(1), r = () => i.map((n) => t(n)).join(", ");
          return e.op1.operator === "Block" ? e.op1.nops === 0 ? `(${r()}) |-> {}` : e.op1.nops === 1 ? i.length === 1 && i[0].symbol === "_1" ? `(_) |-> ${t(e.op1.op1.subs({ _1: "_" }))}` : `(${r()}) |-> ${t(e.op1.op1)}` : `(${r()}) |-> {
    ${e.op1.ops.map((n) => t(n)).join(`;
     `)}
}` : `(${r()}) |-> ${t(e.op1)}`;
        }, Domain: (e) => JSON.stringify(e.json), Error: (e, t) => e.nops === 1 ? `Error(${t(e.op1)})` : e.nops === 2 ? e.op1.string ? `Error("${e.op1.string}", ${t(e.op2)})` : `Error(${t(e.op1)}, ${t(e.op2)})` : `Error(${e.ops.map((i) => t(i)).join(", ")})`, LatexString: (e) => `"${e.op1.string ?? ""}"` };
        function Ka(e, t, i) {
          let [r, ...n] = e.ops ?? [], a = [], s, o = [];
          if ((r == null ? void 0 : r.operator) === "Function") {
            o = r.ops.slice(1) ?? [];
            let u = r.op1 ?? r;
            u.operator === "Block" ? s = i(u.op1 ?? u) : s = i(u);
          } else if (r != null && r.symbol) o = [], s = i(r);
          else return "int()";
          let l = t;
          for (let u of n) if (["Range", "Tuple", "Pair", "Single", "Limits"].includes(u.operator) && u.nops !== 0) {
            if (u.nops === 2) u.op1.symbol ? (u.op1.symbol !== "Nothing" && a.push(u.op1), u.op2.symbol !== "Nothing" && (t === "int" ? l += `_${Ke(i(u.op2))}` : l += "_" + Ke(`${u.op1.symbol}=${i(u.op2)}`))) : (u.op1.symbol !== "Nothing" && (l += `_${Ke(i(u.op1))}`), u.op2.symbol !== "Nothing" && (l += `^${Ke(i(u.op2))}`));
            else if (u.nops === 3) {
              let c = "";
              u.op1.symbol !== "Nothing" && (a.push(u.op1), c = u.op1.symbol ?? "");
              let f = u.op2.symbol !== "Nothing" ? u.op2 : null, p = u.op3.symbol !== "Nothing" ? u.op3 : null;
              f ? t === "int" || !c ? l += `_${Ke(i(f))}` : l += "_" + Ke(`${c}=${i(f)}`) : t !== "int" && (l += `_${Ke(i(u.op1))}`), p && (l += `^${Ke(i(p))}`);
            }
          }
          return t === "int" ? l += Ke(s + o.map((u) => ` d${i(u)}`).join(" ")) : l += Ke(s), l;
        }
        function xm(e, t, i) {
          t || (t = "(,)");
          let r = "", n = "", a = "";
          if (t.length === 1 && (r = t), t.length === 2 && (n = t[0], a = t[1]), t.length === 3 && (n = t[0], r = t[1], a = t[2]), !e) return `${n}${a}`;
          let s = [e];
          return e.operator === "Sequence" && (s = e.ops), `${n}${s.map((o) => i(o)).join(r)}${a}`;
        }
        function Ke(e, t = 0, i = -1) {
          return t > i && !/^\(.+\)$/.test(e) ? `(${e})` : e;
        }
        function Tn(e, t = {}) {
          var i;
          return (i = t.symbols) != null && i[e] ? t.symbols[e] : Hl[e] ? Hl[e] : e.startsWith("_") ? e : Wi[e] && typeof Wi[e] == "string" ? Wi[e] : e.length === 1 ? e : `"${e}"`;
        }
        function En(e, t = {}, i = 0) {
          var a, s, o;
          if (e === void 0) return "[undefined]";
          if (e === null) return "[null]";
          if (e.symbol) return Tn(e.symbol, t);
          let r = (l, u = 0) => En(l, t, u);
          if (e.string) return `"${e.string.replace(/"/g, '\\"')}"`;
          let n = e.numericValue;
          if (n !== null) return e.isNaN ? Tn("NaN", t) : e.isFinite === !1 ? e.isNegative !== !0 && e.isPositive !== !0 ? Tn("ComplexInfinity", t) : Tn(e.isNegative ? "NegativeInfinity" : "PositiveInfinity", t) : n.toString();
          if (e.operator) {
            let l = t.operators ? { ...Jl, ...t.operators } : Jl, [u, c] = l[e.operator] ?? [];
            if (u) {
              let p = "";
              if (typeof u == "function") p = u(e, r);
              else {
                if (e.nops === 1) return `${u}${r(e.op1, c + 1)}`;
                p = ((a = e.ops) == null ? void 0 : a.map((g) => r(g, c + 1)).join(` ${u} `)) ?? "";
              }
              return Ke(p, i, c);
            }
            let f = (t.functions ? { ...Wi, ...t.functions } : Wi)[e.operator];
            return typeof f == "function" ? f(e, r) : typeof f == "string" ? `${f}(${((s = e.ops) == null ? void 0 : s.map((p) => r(p)).join(", ")) ?? ""})` : `${e.operator}(${((o = e.ops) == null ? void 0 : o.map((p) => r(p)).join(", ")) ?? ""})`;
          }
          return JSON.stringify(e.json);
        }
        function Xa(e, t) {
          return e ? t ? ((t.startsWith("-") || t.startsWith("+")) && (t = `(${t})`), e.match(/^[-+]?\d+$/) && t.match(/^[a-zA-Z\(]/) ? e + t : `${e} * ${t}`) : e : t;
        }
        function Ql(e, t) {
          return e ? t ? t.startsWith("-") ? `${e} - ${t.substring(1)}` : t.startsWith("+") ? `${e} + ${t.substring(1)}` : `${e} + ${t}` : e : t;
        }
        function Yl(e, t) {
          for (e.isInteger() && t.isInteger(); !t.isZero(); ) [e, t] = [t, e.modulo(t)];
          return e.abs();
        }
        function Nm(e, t) {
          return e.mul(t).div(Yl(e, t));
        }
        function _m(e, t) {
          if (!t.isInteger() || t.isNegative()) return e._BIGNUM_NAN;
          if (t.lessThan(1)) return e._BIGNUM_ONE;
          let i = t;
          for (; t.greaterThan(2); ) t = t.minus(2), i = i.mul(t);
          return i;
        }
        function An(e) {
          return e.isFinite() ? e.d.length > 3 || e.d.length === 3 && e.d[0] >= 90 ? !1 : (e.precision() <= 16, e.e < 308 && e.e > -306) : !0;
        }
        var es = class _c extends $e {
          constructor(i, r) {
            super();
            d(this, "__brand");
            d(this, "decimal");
            d(this, "bignum");
            if (this.bignum = r, typeof i == "number") this.decimal = r(i), this.im = 0;
            else if (i instanceof te) this.decimal = i, this.im = 0;
            else {
              let n = r(i.re ?? 0);
              this.decimal = n, this.im = i.im ?? 0;
            }
            this.decimal.isNaN() && (this.im = NaN), this.decimal.isNaN(), isNaN(this.im);
          }
          get type() {
            return this.isNaN ? "number" : this.isComplexInfinity ? "complex" : this.im !== 0 ? this.decimal.isZero() ? "imaginary" : "finite_complex" : this.decimal.isFinite() ? this.decimal.isInteger() ? "finite_integer" : "finite_real" : "non_finite_number";
          }
          get isExact() {
            return this.im === 0 && this.decimal.isInteger();
          }
          get asExact() {
            if (this.isExact) return this._makeExact(Pe(this.decimal));
          }
          toJSON() {
            return this.isNaN ? "NaN" : this.isPositiveInfinity ? "PositiveInfinity" : this.isNegativeInfinity ? "NegativeInfinity" : this.isComplexInfinity ? "ComplexInfinity" : this.im === 0 ? An(this.decimal) ? this.decimal.toNumber() : { num: In(this.decimal) } : An(this.decimal) ? ["Complex", ut(this.decimal.toNumber()), ut(this.im)] : ["Complex", { num: In(this.decimal) }, ut(this.im)];
          }
          toString() {
            if (this.isZero) return "0";
            if (this.isOne) return "1";
            if (this.isNegativeOne) return "-1";
            if (this.im === 0) return In(this.decimal);
            if (this.decimal.isZero()) return this.im === 1 ? "i" : this.im === -1 ? "-i" : `${rt(this.im)}i`;
            if (this.isComplexInfinity) return "~oo";
            let i = "";
            return this.im === 1 ? i = "+ i" : this.im === -1 ? i = "- i" : this.im > 0 ? i = `+ ${this.im}i` : i = `- ${-this.im}i`, `(${In(this.decimal)} ${i})`;
          }
          clone(i) {
            return new _c(i, this.bignum);
          }
          _makeExact(i) {
            return new Ve(i, (r) => this.clone(r), this.bignum);
          }
          get re() {
            return this.decimal.toNumber();
          }
          get bignumRe() {
            return this.decimal;
          }
          get numerator() {
            return this;
          }
          get denominator() {
            return this._makeExact(1);
          }
          get isNaN() {
            return this.decimal.isNaN();
          }
          get isPositiveInfinity() {
            return this.im === 0 && !this.decimal.isFinite() && !this.decimal.isNaN() && this.decimal.isPositive();
          }
          get isNegativeInfinity() {
            return this.im === 0 && !this.decimal.isFinite() && !this.decimal.isNaN() && this.decimal.isNegative();
          }
          get isComplexInfinity() {
            return !Number.isFinite(this.im) && !Number.isNaN(this.im);
          }
          get isZero() {
            return this.im === 0 && this.decimal.isZero();
          }
          isZeroWithTolerance(i) {
            if (this.im !== 0) return !1;
            let r = typeof i == "number" ? this.bignum(i) : i;
            return this.decimal.abs().lte(r);
          }
          get isOne() {
            return this.im === 0 && this.decimal.eq(1);
          }
          get isNegativeOne() {
            return this.im === 0 && this.decimal.eq(-1);
          }
          sgn() {
            if (this.im === 0) {
              if (this.decimal.isZero()) return 0;
              if (this.decimal.isPositive()) return 1;
              if (this.decimal.isNegative()) return -1;
            }
          }
          N() {
            return this;
          }
          neg() {
            return this.isZero ? this : this.clone({ re: this.decimal.neg(), im: -this.im });
          }
          inv() {
            if (this.isOne) return this;
            if (this.isNegativeOne) return this;
            if (this.im === 0) return this.clone(this.decimal.pow(-1));
            let i = Math.hypot(this.re, this.im), r = this.decimal.mul(this.decimal).add(this.im * this.im).sqrt();
            return this.clone({ re: this.decimal.div(r), im: -this.im / i });
          }
          add(i) {
            return typeof i == "number" ? i === 0 ? this : this.clone({ re: this.decimal.add(i), im: this.im }) : i.isZero ? this : this.isZero ? this.clone(i) : this.clone({ re: this.decimal.add(i.bignumRe ?? i.re), im: this.im + i.im });
          }
          sub(i) {
            return this.add(i.neg());
          }
          mul(i) {
            if (this.isZero) return this;
            if (i === 1) return this;
            if (i === -1) return this.neg();
            if (i === 0) return this.clone(0);
            if (this.isOne) return typeof i == "number" || i instanceof te ? this.clone(i) : this.clone({ re: i.bignumRe ?? i.re, im: i.im });
            if (typeof i == "number") return this.im === 0 ? this.clone(this.decimal.mul(i)) : this.clone({ re: this.decimal.mul(i), im: this.im * i });
            if (i instanceof te) return this.im === 0 ? this.clone(this.decimal.mul(i)) : this.clone({ re: this.decimal.mul(i), im: this.im * i.toNumber() });
            if (this.isNegativeOne) {
              let r = i.neg();
              return this.clone({ re: r.bignumRe ?? r.re, im: r.im });
            }
            return i.isOne ? this : i.isNegativeOne ? this.neg() : i.isZero ? this.clone(0) : this.im === 0 && i.im === 0 ? this.clone(this.decimal.mul(i.bignumRe ?? i.re)) : this.clone({ re: this.decimal.mul(i.bignumRe ?? i.re).sub(this.im * i.im), im: this.re * i.im + this.im * i.re });
          }
          div(i) {
            if (typeof i == "number") return i === 1 ? this : i === -1 ? this.neg() : i === 0 ? this.clone(NaN) : this.clone({ re: this.decimal.div(i), im: this.im / i });
            if (i.isOne) return this;
            if (i.isNegativeOne) return this.neg();
            if (i.isZero) return this.clone(this.isZero ? NaN : 1 / 0);
            if (this.im === 0 && i.im === 0) return this.clone(this.decimal.div(i.bignumRe ?? i.re));
            let [r, n] = [this.re, this.im], [a, s] = [i.re, i.im], o = a * a + s * s, l = i.bignumRe ?? this.bignum(i.re), u = l.mul(l).add(s * s);
            return this.clone({ re: this.decimal.mul(l).add(n * s).div(u), im: (n * a - r * s) / o });
          }
          pow(i) {
            if (this.isNaN) return this;
            if (typeof i == "number" && isNaN(i)) return this.clone(NaN);
            if (i instanceof $e) {
              if (i.isNaN) return this.clone(NaN);
              if (i.isZero) return this.clone(1);
              if (i.isOne) return this;
              i.im ? i = { re: i.re, im: i.im } : i = i.re;
            }
            if (typeof i == "object" && ("re" in i || "im" in i)) {
              let [u, c] = [(i == null ? void 0 : i.re) ?? 0, (i == null ? void 0 : i.im) ?? 0];
              if (Number.isNaN(c) || Number.isNaN(u)) return this.clone(NaN);
              if (c === 0) i = u;
              else {
                if (this.im === 1 / 0) return this.clone(NaN);
                if (this.isNegativeInfinity) return this.clone(0);
                if (this.isPositiveInfinity) return this.clone({ im: 1 / 0 });
                let f = this.pow(u), p = this.decimal.ln().mul(c), g = this.clone({ re: p.cos(), im: Hi(p.sin().toNumber()) });
                return f.mul(g);
              }
            }
            if (this.isPositiveInfinity) {
              if (i === -1) return this.clone(0);
              if (i === 1 / 0) return this.clone(1 / 0);
              if (i === -1 / 0) return this.clone(0);
            } else if (this.isNegativeInfinity && i === 1 / 0) return this.clone(NaN);
            if ((i === 1 / 0 || i === -1 / 0) && (this.isOne || this.isNegativeOne)) return this.clone(NaN);
            if (i === 1) return this;
            if (i === -1) return this.inv();
            if (i === 0) return this.clone(1);
            if (this.isZero) {
              if (i > 0) return this;
              if (i < 0) return this.clone({ im: 1 / 0 });
            }
            if (i < 0) return this.pow(-i).inv();
            if (this.im === 0) return this.clone(this.decimal.pow(i));
            let r = this.decimal, n = this.im, a = r.mul(r).add(n * n).sqrt(), s = te.atan2(n, r), o = a.pow(i), l = s.mul(i);
            return this.clone({ re: o.mul(l.cos()), im: Hi(o.mul(l.sin()).toNumber()) });
          }
          root(i) {
            if (!Number.isInteger(i)) return this._makeExact(NaN);
            if (i === 0) return this._makeExact(NaN);
            if (i === 1) return this;
            if (this.isZero) return this;
            if (this.isOne) return this;
            if (this.isNegativeOne) return this;
            if (this.im === 0) return this.decimal.isNegative() ? this._makeExact(NaN) : i === 2 ? this.clone(this.decimal.sqrt()) : i === 3 ? this.clone(this.decimal.cbrt()) : this.clone(this.decimal.pow(1 / i));
            let r = this.decimal, n = this.im, a = r.mul(r).add(n * n).sqrt(), s = te.atan2(n, r), o = a.pow(1 / i), l = s.div(i);
            return this.clone({ re: o.mul(l.cos()), im: Hi(o.mul(l.sin()).toNumber()) });
          }
          sqrt() {
            if (this.isZero || this.isOne) return this;
            if (this.im !== 0) {
              let i = this.decimal, r = this.im, n = i.mul(i).add(r * r).sqrt(), a = i.add(n).div(2).sqrt(), s = Hi(Math.sign(r) * n.sub(i).div(2).sqrt().toNumber());
              return this.clone({ re: a, im: s });
            }
            return this.decimal.isPositive() ? this.clone(this.decimal.sqrt()) : this.clone({ im: Math.sqrt(-this.re) });
          }
          gcd(i) {
            if (this.isZero) return i;
            if (i.isZero) return this;
            if (this.im !== 0 || i.im !== 0) return this._makeExact(NaN);
            if (!this.decimal.isInteger()) return this._makeExact(1);
            let r = this.bignum(i.bignumRe ?? i.re);
            if (!r.isInteger()) return this._makeExact(1);
            let n = this.decimal;
            for (; !r.isZero(); ) {
              let a = r;
              r = n.mod(r), n = a;
            }
            return this.clone(n.abs());
          }
          abs() {
            return this.im === 0 ? this.decimal.isPositive() ? this : this.clone(this.decimal.neg()) : this.clone(this.decimal.pow(2).add(this.im ** 2).sqrt());
          }
          ln(i) {
            if (this.isZero) return this._makeExact(NaN);
            if (this.isNegativeInfinity) return this._makeExact(NaN);
            if (this.isPositiveInfinity) return this._makeExact(1 / 0);
            if (this.im === 0) return this.decimal.isNegative() ? this._makeExact(NaN) : this.isOne ? this._makeExact(0) : this.isNegativeOne ? this.clone({ im: Math.PI }) : i === void 0 ? this.clone(this.decimal.ln()) : this.clone(this.decimal.log(i));
            let r = this.decimal, n = this.im, a = r.mul(r).add(n * n).sqrt(), s = te.atan2(n, r).toNumber();
            return i === void 0 ? this.clone({ re: a.ln(), im: s }) : this.clone({ re: a.log(i), im: s });
          }
          exp() {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero) return this._makeExact(1);
            if (this.isNegativeInfinity) return this._makeExact(0);
            if (this.isPositiveInfinity) return this._makeExact(1 / 0);
            if (this.im !== 0) {
              let i = this.decimal.exp();
              return this.clone({ re: i.mul(Hi(Math.cos(this.im))), im: Hi(i.mul(Math.sin(this.im)).toNumber()) });
            }
            return this.clone(this.decimal.exp());
          }
          floor() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : this.decimal.isInteger() ? this : this._makeExact(Pe(this.decimal.floor()));
          }
          ceil() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : this.decimal.isInteger() ? this : this._makeExact(Pe(this.decimal.ceil()));
          }
          round() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : this.decimal.isInteger() ? this : this._makeExact(Pe(this.decimal.round()));
          }
          eq(i) {
            return this.isNaN ? !1 : typeof i == "number" ? this.im === 0 && this.decimal.eq(i) : i.isNaN ? !1 : Number.isFinite(this.im) ? this.decimal.eq(i.bignumRe ?? i.re) && this.im - i.im === 0 : !Number.isFinite(i.im);
          }
          lt(i) {
            return this.im, typeof i == "number" ? this.decimal.lt(i) : this.decimal.lt(i.bignumRe ?? i.re);
          }
          lte(i) {
            return this.im, typeof i == "number" ? this.decimal.lte(i) : this.decimal.lte(i.bignumRe ?? i.re);
          }
          gt(i) {
            return this.im, typeof i == "number" ? this.decimal.gt(i) : this.decimal.gt(i.bignumRe ?? i.re);
          }
          gte(i) {
            return this.im, typeof i == "number" ? this.decimal.gte(i) : this.decimal.gte(i.bignumRe ?? i.re);
          }
        };
        function In(e) {
          let t = e.toString();
          if (e.isInteger() && t.includes("e")) {
            let i = e.toFixed(), r = i.match(/0+$/);
            if ((r ? r[0].length : 0) <= 5) return i;
          }
          return t;
        }
        function Hi(e) {
          return Math.abs(e) <= 1e-14 ? 0 : e;
        }
        var ts = class wc extends $e {
          constructor(i, r) {
            super();
            d(this, "__brand");
            d(this, "decimal");
            d(this, "bignum");
            if (this.bignum = r, typeof i == "number") this.decimal = i, this.im = 0;
            else if (i instanceof te) this.decimal = i.toNumber(), this.im = 0;
            else {
              let n = i.re === void 0 ? 0 : i.re instanceof te ? i.re.toNumber() : i.re;
              this.decimal = n, this.im = i.im ?? 0, isFinite(this.im) || (this.decimal = this.im);
            }
            isNaN(this.im);
          }
          _makeExact(i) {
            return new Ve(i, (r) => this.clone(r), this.bignum);
          }
          get type() {
            return this.isNaN ? "number" : this.isComplexInfinity ? "complex" : this.im !== 0 ? this.decimal === 0 ? "imaginary" : "finite_complex" : Number.isFinite(this.decimal) ? Number.isInteger(this.decimal) ? "finite_integer" : "finite_real" : "non_finite_number";
          }
          get isExact() {
            return this.im === 0 && Number.isInteger(this.decimal);
          }
          get asExact() {
            if (this.isExact) return this._makeExact(this.decimal);
          }
          toJSON() {
            return this.isNaN ? "NaN" : this.isPositiveInfinity ? "PositiveInfinity" : this.isNegativeInfinity ? "NegativeInfinity" : this.im === 0 ? ut(this.decimal) : ["Complex", ut(this.decimal), ut(this.im)];
          }
          toString() {
            if (this.isZero) return "0";
            if (this.isOne) return "1";
            if (this.isNegativeOne) return "-1";
            if (this.im === 0) return rt(this.decimal);
            if (this.decimal === 0) return this.im === 1 ? "i" : this.im === -1 ? "-i" : `${rt(this.im)}i`;
            if (this.isComplexInfinity) return "~oo";
            let i = "";
            return this.im === 1 ? i = "+ i" : this.im === -1 ? i = "- i" : this.im > 0 ? i = `+ ${rt(this.im)}i` : i = `- ${rt(-this.im)}i`, `(${rt(this.decimal)} ${i})`;
          }
          clone(i) {
            return new wc(i, this.bignum);
          }
          get re() {
            return this.decimal;
          }
          get bignumRe() {
          }
          get numerator() {
            return this;
          }
          get denominator() {
            return this._makeExact(1);
          }
          get isNaN() {
            return Number.isNaN(this.decimal);
          }
          get isPositiveInfinity() {
            return !Number.isFinite(this.decimal) && this.decimal > 0 && this.im === 0;
          }
          get isNegativeInfinity() {
            return !Number.isFinite(this.decimal) && this.decimal < 0 && this.im === 0;
          }
          get isComplexInfinity() {
            return !Number.isFinite(this.im) && !Number.isNaN(this.im);
          }
          get isZero() {
            return this.im === 0 && this.decimal === 0;
          }
          isZeroWithTolerance(i) {
            if (this.im !== 0) return !1;
            let r = i instanceof te ? i.toNumber() : i;
            return Math.abs(this.decimal) < r;
          }
          get isOne() {
            return this.im === 0 && this.decimal === 1;
          }
          get isNegativeOne() {
            return this.im === 0 && this.decimal === -1;
          }
          sgn() {
            if (!(this.im !== 0 || !Number.isFinite(this.decimal))) return Math.sign(this.decimal);
          }
          N() {
            return this;
          }
          neg() {
            return this.isNaN ? this._makeExact(NaN) : this.isZero ? this : this.clone({ re: -this.decimal, im: -this.im });
          }
          inv() {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isOne) return this;
            if (this.isNegativeOne) return this;
            if (this.im === 0) return this.clone(1 / this.decimal);
            let i = Math.hypot(this.re, this.im);
            return this.clone({ re: this.decimal / i, im: -this.im / i });
          }
          add(i) {
            return this.isNaN ? this._makeExact(NaN) : typeof i == "number" ? i === 0 ? this : this.clone({ re: this.decimal + i, im: this.im }) : i.isZero ? this : this.isZero ? this.clone({ re: i.bignumRe ?? i.re, im: i.im }) : this.clone({ re: this.decimal + i.re, im: this.im + i.im });
          }
          sub(i) {
            return this.add(i.neg());
          }
          mul(i) {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero) return this;
            if (i instanceof te && (i = i.toNumber()), i === 1) return this;
            if (i === -1) return this.neg();
            if (i === 0) return this.clone(0);
            if (this.isOne) return typeof i == "number" || i instanceof te ? this.clone(i) : this.clone({ re: i.bignumRe ?? i.re, im: i.im });
            if (typeof i == "number") return this.im === 0 ? this.clone(this.decimal * i) : this.clone({ re: this.decimal * i, im: this.im * i });
            if (this.isNegativeOne) {
              let r = i.neg();
              return this.clone({ re: r.bignumRe ?? r.re, im: r.im });
            }
            return i.isOne ? this : i.isNegativeOne ? this.neg() : i.isZero ? this.clone(0) : this.im === 0 && i.im === 0 ? this.clone(this.decimal * i.re) : this.clone({ re: this.decimal * i.re - this.im * i.im, im: this.re * i.im + this.im * i.re });
          }
          div(i) {
            if (this.isNaN) return this._makeExact(NaN);
            if (typeof i == "number") return i === 1 ? this : i === -1 ? this.neg() : i === 0 ? this.clone(NaN) : this.clone({ re: this.decimal / i, im: this.im / i });
            if (i.isOne) return this;
            if (i.isNegativeOne) return this.neg();
            if (i.isZero) return this.clone(this.isZero ? NaN : 1 / 0);
            if (this.im === 0 && i.im === 0) return this.clone(this.decimal / i.re);
            let [r, n] = [this.decimal, this.im], [a, s] = [i.re, i.im], o = a * a + s * s;
            return this.clone({ re: (r * a + n * s) / o, im: (n * a - r * s) / o });
          }
          pow(i) {
            if (this.isNaN) return this._makeExact(NaN);
            if (typeof i == "number" && isNaN(i)) return this.clone(NaN);
            if (i instanceof $e) {
              if (i.isNaN) return this.clone(NaN);
              if (i.isZero) return this.clone(1);
              if (i.isOne) return this;
              i.im ? i = { re: i.re, im: i.im } : i = i.re;
            }
            if (typeof i == "object" && ("re" in i || "im" in i)) {
              let [u, c] = [(i == null ? void 0 : i.re) ?? 0, (i == null ? void 0 : i.im) ?? 0];
              if (Number.isNaN(c) || Number.isNaN(u)) return this.clone(NaN);
              if (c === 0) i = u;
              else {
                if (this.im === 1 / 0) return this.clone(NaN);
                if (this.isNegativeInfinity) return this.clone(0);
                if (this.isPositiveInfinity) return this.clone({ im: 1 / 0 });
                let f = this.pow(u).re, p = Math.log(this.decimal) * c;
                return this.clone({ re: Kl(f * Math.cos(p)), im: Kl(f * Math.sin(p)) });
              }
            }
            if (this.isPositiveInfinity) {
              if (i === -1) return this.clone(0);
              if (i === 1 / 0) return this.clone(1 / 0);
              if (i === -1 / 0) return this.clone(0);
            } else if (this.isNegativeInfinity && i === 1 / 0) return this.clone(NaN);
            if ((i === 1 / 0 || i === -1 / 0) && (this.isOne || this.isNegativeOne)) return this.clone(NaN);
            if (i === 1) return this;
            if (i === -1) return this.inv();
            if (i === 0) return this.clone(1);
            if (this.isZero) {
              if (i > 0) return this;
              if (i < 0) return this.clone({ im: 1 / 0 });
            }
            if (i < 0) return this.clone(1 / this.decimal ** -i);
            if (this.im === 0) return this.clone(this.decimal ** i);
            let r = this.decimal, n = this.im, a = Math.sqrt(r * r + n * n), s = Math.atan2(n, r), o = a ** i, l = s ** i;
            return this.clone({ re: o * Math.cos(l), im: o * Math.sin(l) });
          }
          root(i) {
            if (this.isNaN) return this._makeExact(NaN);
            if (i === 0) return this.clone(NaN);
            if (this.isNaN) return this;
            if (this.isZero) return this;
            if (this.isOne) return this;
            if (this.isNegativeOne) return this;
            if (i === 1) return this;
            if (i === 2) return this.sqrt();
            if (i === 3) return this.clone(Math.cbrt(this.decimal));
            if (this.im === 0) return this.decimal < 0 ? i % 2 === 0 ? this.clone(NaN) : this.clone(-Math.pow(-this.decimal, 1 / i)) : this.clone(Math.pow(this.decimal, 1 / i));
            let r = this.decimal, n = this.im, a = Math.hypot(r, n), s = Math.atan2(n, r), o = Math.pow(a, 1 / i), l = s / i;
            return this.clone({ re: o * Math.cos(l), im: o * Math.sin(l) });
          }
          sqrt() {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero || this.isOne) return this;
            if (this.im !== 0) {
              let i = this.decimal, r = this.im, n = Math.sqrt(i * i + r * r), a = Math.sqrt((i + n) / 2), s = Math.sign(r) * Math.sqrt((n - i) / 2);
              return this.clone({ re: a, im: s });
            }
            return this.decimal > 0 ? this.clone(Math.sqrt(this.decimal)) : this.clone({ im: Math.sqrt(-this.decimal) });
          }
          gcd(i) {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero) return i;
            if (i.isZero) return this;
            if (this.im !== 0 || i.im !== 0) return this._makeExact(NaN);
            if (!Number.isInteger(this.decimal)) return this._makeExact(1);
            let r = i.re;
            if (!Number.isInteger(r)) return this._makeExact(1);
            let n = this.decimal;
            for (; r !== 0; ) {
              let a = r;
              r = n % r, n = a;
            }
            return this.clone(Math.abs(n));
          }
          abs() {
            return this.isNaN ? this._makeExact(NaN) : this.im === 0 ? this.decimal > 0 ? this : this.clone(-this.decimal) : this.clone(Math.sqrt(this.decimal ** 2 + this.im ** 2));
          }
          ln(i) {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero) return this._makeExact(NaN);
            if (this.isNegativeInfinity) return this._makeExact(NaN);
            if (this.isPositiveInfinity) return this._makeExact(1 / 0);
            if (this.im === 0) return this.decimal < 0 ? this._makeExact(NaN) : this.isOne ? this._makeExact(0) : this.isNegativeOne ? this.clone({ im: Math.PI }) : i === void 0 ? this.clone(Math.log(this.decimal)) : this.clone(Math.log(this.decimal) / Math.log(i));
            let r = this.decimal, n = this.im, a = Math.hypot(r, n), s = Math.atan2(n, r), o = i === void 0 ? Math.log(a) : Math.log(a) / Math.log(i);
            return this.clone({ re: o, im: s });
          }
          exp() {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero) return this._makeExact(1);
            if (this.isNegativeInfinity) return this._makeExact(0);
            if (this.isPositiveInfinity) return this._makeExact(1 / 0);
            if (this.im !== 0) {
              let i = Math.exp(this.decimal);
              return this.clone({ re: i * Math.cos(this.im), im: i * Math.sin(this.im) });
            }
            return this.clone(Math.exp(this.decimal));
          }
          floor() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : Number.isInteger(this.decimal) ? this : this._makeExact(Math.floor(this.decimal));
          }
          ceil() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : Number.isInteger(this.decimal) ? this : this._makeExact(Math.ceil(this.decimal));
          }
          round() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : Number.isInteger(this.decimal) ? this : this._makeExact(Math.round(this.decimal));
          }
          eq(i) {
            return this.isNaN ? !1 : typeof i == "number" ? this.im === 0 && this.decimal - i === 0 : i.isNaN ? !1 : Number.isFinite(this.im) ? this.decimal - i.re === 0 && this.im - i.im === 0 : !Number.isFinite(i.im);
          }
          lt(i) {
            return this.im, typeof i == "number" ? this.decimal < i : this.decimal < i.re;
          }
          lte(i) {
            return this.im, typeof i == "number" ? this.decimal <= i : this.decimal <= i.re;
          }
          gt(i) {
            return this.im, typeof i == "number" ? this.decimal > i : this.decimal > i.re;
          }
          gte(i) {
            return this.im, typeof i == "number" ? this.decimal >= i : this.decimal >= i.re;
          }
        };
        function Kl(e) {
          return Math.abs(e) <= 1e-14 ? 0 : e;
        }
        var Xl = class {
          constructor(e, t) {
            d(this, "engine");
            d(this, "terms", []);
            this.engine = e;
            let i = 0, r = 0, n = [];
            for (let a of t) {
              if (a.type.is("complex") && a.isInfinity) {
                this.terms = [{ term: e.ComplexInfinity, coef: [] }];
                return;
              }
              if (a.isNaN || a.symbol === "Undefined") {
                this.terms = [{ term: e.NaN, coef: [] }];
                return;
              }
              let [s, o] = a.toNumericValue();
              s.isPositiveInfinity ? i += 1 : s.isNegativeInfinity && (r += 1), o.is(1) ? s.isZero || n.push(s) : this.add(s, o);
            }
            if (i > 0 && r > 0) {
              this.terms = [{ term: e.NaN, coef: [] }];
              return;
            }
            if (i > 0) {
              this.terms = [{ term: e.PositiveInfinity, coef: [] }];
              return;
            }
            if (r > 0) {
              this.terms = [{ term: e.NegativeInfinity, coef: [] }];
              return;
            }
            n.length === 1 ? this.add(n[0], e.One) : n.length > 0 && eu(e, n).forEach((a) => this.add(a, e.One));
          }
          add(e, t) {
            if (t.is(0) || e.isZero) return;
            if (t.is(1)) {
              let r = this.engine;
              this.terms.push({ coef: [], term: r.number(e) });
              return;
            }
            if (t.operator === "Add") {
              for (let r of t.ops) {
                let [n, a] = r.toNumericValue();
                this.add(e.mul(n), a);
              }
              return;
            }
            if (t.operator === "Negate") {
              this.add(e.neg(), t.op1);
              return;
            }
            let i = this.find(t);
            if (i >= 0) {
              this.terms[i].coef.push(e);
              return;
            }
            t.numericValue === null || t.is(1), this.terms.push({ coef: [e], term: t });
          }
          find(e) {
            return this.terms.findIndex((t) => t.term.isSame(e));
          }
          N() {
            let e = this.engine, t = this.terms;
            if (t.length === 0) return e.Zero;
            let i = [], r = [];
            for (let { coef: a, term: s } of t) if (a.length === 0) s.isNumberLiteral ? typeof s.numericValue == "number" ? r.push(e._numericValue(s.numericValue)) : r.push(s.numericValue) : i.push(s);
            else {
              let o = a.reduce((l, u) => l.add(u)).N();
              if (o.isZero) continue;
              o.eq(1) ? i.push(s.N()) : o.eq(-1) ? i.push(s.N().neg()) : i.push(s.N().mul(e.box(o)));
            }
            let n = wm(e, r);
            if (!n.isZero) {
              if (i.length === 0) return e.box(n);
              i.push(e.box(n));
            }
            return Jt(e, i);
          }
          asExpression() {
            let e = this.engine, t = this.terms;
            return t.length === 0 ? e.Zero : Jt(e, t.map(({ coef: i, term: r }) => {
              if (i.length === 0) return r;
              let n = eu(e, i);
              if (n.length === 0) return r;
              if (n.length > 1) return Xe(e, [Jt(e, n.map((s) => e.box(s))), r]);
              let a = n[0];
              return a.isNaN ? e.NaN : a.isZero ? e.Zero : a.eq(1) ? r : a.eq(-1) ? r.neg() : r.is(1) ? e.box(a) : r.mul(e.box(a));
            }));
          }
        };
        function eu(e, t) {
          let i = (a) => e.bignum(a), r = (a) => new Ve(a, n, i), n = e.precision > Ni ? (a) => new es(a, i) : (a) => new ts(a, r);
          return Ve.sum(t, n, i);
        }
        function wm(e, t) {
          let i = (s) => e.bignum(s), r = (s) => new Ve(s, n, i), n = e.precision > Ni ? (s) => new es(s, i) : (s) => new ts(s, r), a = Ve.sum(t, n, i);
          return a.length === 0 ? r(0) : a.length === 1 ? a[0].N() : a.reduce((s, o) => s.add(o).N());
        }
        function Jt(e, t) {
          var r;
          if (t = Me(t, "Add"), t = t.filter((n) => n.numericValue === null || !n.is(0)), t.length === 0) return e.Zero;
          if (t.length === 1 && !t[0].isIndexedCollection) return t[0];
          let i = [];
          for (let n = 0; n < t.length; n++) {
            let a = t[n];
            if (a.isNumberLiteral) {
              let s = a.numericValue;
              if (typeof s == "number" || I(s.type, "real") && !s.isExact || I(s.type, "integer")) {
                let o = t[n + 1];
                if (o) {
                  let l = (r = Cn(o)) == null ? void 0 : r.numericValue;
                  if (l !== void 0) {
                    let u = typeof l == "number" ? l : l == null ? void 0 : l.re;
                    if (u !== 0) {
                      let c = typeof s == "number" ? s : s.re;
                      i.push(e.number(e._numericValue({ re: c, im: u ?? 0 }))), n++;
                      continue;
                    }
                  }
                }
              }
            }
            i.push(a);
          }
          return i.length === 1 ? i[0] : e._fn("Add", [...i].sort(Da));
        }
        function km(e) {
          return e.length === 0 ? "finite_integer" : e.length === 1 ? e[0].type : Qe(...e.map((t) => t.type.type));
        }
        function qe(...e) {
          return e.length > 0, e.every((t) => t.isValid) ? new Xl(e[0].engine, e).asExpression() : e[0].engine._fn("Add", e);
        }
        function Sm(...e) {
          return e.length > 0, e.every((t) => t.isValid) ? (e = e.map((t) => t.isNumberLiteral ? t.evaluate() : t.N()), new Xl(e[0].engine, e).N()) : e[0].engine._fn("Add", e);
        }
        function qt(e, t) {
          if (e.operator === "Negate" && t.operator === "Negate") return qt(e.op1, t.op1);
          let i = e.engine;
          if (e.operator === "Negate") return qt(e.op1, t).neg();
          if (t.operator === "Negate") return qt(e, t.op1).neg();
          if (e.operator === "Divide" && t.operator === "Divide") {
            let r = e.op2.mul(t.op2);
            return qt(e.op1, t.op1).div(r);
          }
          return e.operator === "Divide" ? qt(e.op1, t).div(e.op2) : t.operator === "Divide" ? qt(e, t.op1).div(t.op2) : e.operator === "Add" ? qe(...e.ops.map((r) => qt(r, t))) : t.operator === "Add" ? qe(...t.ops.map((r) => qt(e, r))) : new Qt(i, [e, t]).asExpression();
        }
        function Mn(e, t) {
          if (t.length === 0) return null;
          if (t.length === 1) return t[0];
          if (t.length === 2) return qt(t[0], t[1]);
          let i = Mn(e, t.slice(1));
          return i === null ? null : qt(t[0], i);
        }
        var Tr = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1], [1, 6, 15, 20, 15, 6, 1], [1, 7, 21, 35, 35, 21, 7, 1], [1, 8, 28, 56, 70, 56, 28, 8, 1]];
        function tu(e, t) {
          for (; e >= Tr.length; ) {
            let i = Tr.length, r = [1], n = Tr[i - 1];
            for (let a = 1; a < i; a++) r[a] = n[a - 1] + n[a];
            r[i] = 1, Tr.push(r);
          }
          return Tr[e][t];
        }
        function Tm(e) {
          let t = e.reduce((r, n) => r + n, 0), i = 1;
          for (let r = 0; r < e.length; r += 1) i *= tu(t, e[r]), t -= e[r];
          return i;
        }
        function* iu(e, t) {
          if (e === 1) {
            yield [t];
            return;
          }
          for (let i = 0; i <= t; i += 1) for (let r of iu(e - 1, t - i)) yield [i, ...r];
        }
        function is(e, t) {
          let i = e.engine;
          if (t < 0) {
            let s = is(e, -t);
            return s ? s.inv() : null;
          }
          if (t === 0) return i.One;
          if (t === 1) return Dt(e);
          if (e.operator === "Negate" && Number.isInteger(t)) {
            let s = t % 2 === 0 ? 1 : -1, o = is(e.op1, t);
            return o === null ? null : s > 0 ? o : o.neg();
          }
          if (e.operator, e.operator !== "Add") return null;
          let r = e.ops, n = iu(r.length, t), a = [];
          for (let s of n) {
            let o = [i.number(Tm(s))];
            for (let l = 0; l < s.length; l += 1) s[l] !== 0 && (s[l] === 1 ? o.push(r[l]) : o.push(r[l].pow(s[l])));
            a.push(st(...o));
          }
          return qe(...a);
        }
        function Em(e, t, i) {
          var n;
          let r = null;
          if (t === "Divide") {
            let a = Dt(i[0]);
            return a === null ? null : a.operator === "Add" ? qe(...a.ops.map((s) => s.div(i[1]))) : e._fn("Divide", [a, i[1]]);
          }
          if (t === "Multiply") return Mn(e, i);
          if (t === "Negate") return ((n = Dt(i[0])) == null ? void 0 : n.neg()) ?? null;
          if (t === "Add") return qe(...i.map((a) => Dt(a) ?? a));
          if (t === "Power") {
            let a = we(i[1]);
            r = a !== null ? is(i[0], a) : null;
          }
          return r;
        }
        function Dt(e) {
          return e = e == null ? void 0 : e.canonical, !e || typeof e.operator != "string" ? null : wi(e.operator) ? e.engine._fn(e.operator, e.ops.map((t) => Dt(t) ?? t)) : Em(e.engine, e.operator, e.ops ?? []);
        }
        function rs(e) {
          if (!e.operator || !e.ops) return null;
          let t = e.ops.map((r) => rs(r) ?? r), i = e.engine.function(e.operator, t);
          return Dt(i) ?? i;
        }
        function Am(e) {
          let t = -1;
          for (; e.operator === "Negate"; ) e = e.op1, t = -t;
          return t === 1 ? e : e.isNumberLiteral ? e.neg() : e.engine._fn("Negate", [e]);
        }
        function Er(e) {
          let t = -1;
          for (; e.operator === "Negate"; ) e = e.op1, t = -t;
          if (t === 1) return e;
          if (e.numericValue !== null) return e.neg();
          let i = e.engine;
          return e.operator === "Subtract" ? e.op2.sub(e.op1) : e.operator === "Add" ? qe(...e.ops.map((r) => Er(r))) : e.operator === "Multiply" ? ru(i, e.ops) : e.operator === "Divide" ? Er(e.op1).div(e.op2) : i._fn("Negate", [e]);
        }
        function ru(e, t) {
          if (t.length === 0) return e.NegativeOne;
          if (t.length === 1) return Er(t[0]);
          let i = [], r = !1;
          for (let n of t) !r && n.operator === "Negate" ? (r = !0, n.op1.is(1) || i.push(n.op1)) : i.push(n);
          if (!r) {
            i = [];
            for (let n of t) r || n.numericValue === null && !n.isInteger ? i.push(n) : (r = !0, n.is(-1) || i.push(n.neg()));
          }
          if (r) return e._fn("Multiply", i.sort(Be));
          if (!r) {
            i = [];
            for (let n of t) r || n.numericValue === null || !n.isNumber ? i.push(n) : (r = !0, n.is(-1) || i.push(n.neg()));
          }
          return r ? e._fn("Multiply", i.sort(Be)) : e._fn("Negate", [e._fn("Multiply", [...t].sort(Be))]);
        }
        function pi(e, t) {
          let i = e.engine;
          if (!e.isValid || !t.isValid) return i._fn("Divide", [e, t]);
          if (e.isNaN || t.isNaN) return i.NaN;
          if (t.is(0)) return e.is(0) ? i.NaN : i.ComplexInfinity;
          if (e.is(0)) return i.Zero;
          if (t.is(0) === !1 && (e.symbol !== null && e.symbol === t.symbol && e.isConstant || e.isSame(t))) return i.One;
          if (e.operator === "Negate" && t.operator === "Negate" && (e = e.op1, t = t.op1), e.operator === "Divide" && t.operator === "Divide") return pi(Xe(i, [e.op1, t.op2]), Xe(i, [e.op2, t.op1]));
          if (e.operator === "Divide") return pi(e.op1, Xe(i, [e.op2, t]));
          if (t.operator === "Divide") return pi(Xe(i, [e, t.op2]), t.op1);
          if (t.is(1)) return e;
          if (t.is(-1)) return e.neg();
          if (e.is(1)) return t.inv();
          if (t.isInfinity) return e.isInfinity ? i.NaN : i.Zero;
          if (e.operator === "Sqrt" && t.operator === "Sqrt") {
            let c = we(e.op1), f = we(t.op1);
            if (c !== null && f !== null) return i.number(i._numericValue({ radical: c * f, rational: [1, f] }));
          } else if (e.operator === "Sqrt") {
            let c = we(e.op1), f = we(t);
            if (c !== null && f !== null) return i.number(i._numericValue({ radical: c, rational: [1, f] }));
          } else if (t.operator === "Sqrt") {
            let c = we(e), f = we(t.op1);
            if (c !== null && f !== null) return i.number(i._numericValue({ radical: f, rational: [c, f] }));
          }
          let r = e.numericValue, n = t.numericValue;
          if (r !== null && n !== null) {
            if (typeof r != "number" && r.im !== 0 || typeof n != "number" && n.im !== 0) return i._fn("Divide", [e, t]);
            if (typeof r == "number" && Number.isInteger(r) && typeof n == "number" && Number.isInteger(n)) return i.number([r, n]);
            if (typeof r == "number" && Number.isInteger(r)) {
              if (r === 0) return i.Zero;
              if (typeof n != "number" && I(n.type, "integer")) {
                let c = n.bignumRe;
                if (c !== void 0) {
                  if (c.isInteger()) return i.number([Pe(r), Pe(c)]);
                } else {
                  let f = n.re;
                  if (Number.isInteger(f)) return i.number([r, f]);
                }
              }
            }
            return i._fn("Divide", [e, t]);
          }
          let [a, s] = e.toNumericValue();
          if (a.isZero) return i.Zero;
          let [o, l] = t.toNumericValue();
          if (o.isZero) return i.NaN;
          let u = a.div(o);
          return u.isOne ? l.is(1) ? s : i._fn("Divide", [s, l]) : u.isNegativeOne ? l.is(1) ? s.neg() : i._fn("Divide", [s.neg(), l]) : u.isExact ? s.is(1) && l.is(1) ? i.number(u) : l.is(1) ? Xe(i, [i.number(u), s]) : i._fn("Divide", [Xe(i, [i.number(u.numerator), s]), Xe(i, [i.number(u.denominator), l])]) : i._fn("Divide", [e, t]);
        }
        function ns(e, t) {
          let i = e.engine;
          if (e = e.canonical, typeof t != "number" && (t = t.canonical), e.isNaN) return i.NaN;
          if (typeof t == "number") {
            if (isNaN(t)) return i.NaN;
            if (e.is(0)) return t === 0 || !isFinite(t) ? i.NaN : e;
            if (t === 1) return e;
            if (t === -1) return e.neg();
            if (t === 0) return i.NaN;
            if (e.isNumberLiteral) {
              let n = e.numericValue;
              if (typeof n == "number") {
                if (Number.isInteger(n) && Number.isInteger(t)) return i.number(i._numericValue({ rational: [n, t] }));
              } else if (n.isExact && Number.isInteger(t)) return i.number(n.asExact.div(t));
            }
          } else {
            if (t.isNaN) return i.NaN;
            if (e.is(0)) return t.is(0) || t.isFinite === !1 ? i.NaN : i.Zero;
            if (t.is(1)) return e;
            if (t.is(-1)) return e.neg();
            if (t.is(0)) return i.NaN;
            if (e.isNumberLiteral && t.isNumberLiteral) {
              let n = e.numericValue, a = t.numericValue;
              if (typeof n == "number" && typeof a == "number" && Number.isInteger(n) && Number.isInteger(a)) return i.number(i._numericValue({ rational: [n, a] }));
              if (typeof n == "number" && Number.isInteger(n) && typeof a != "number") {
                if (a.isExact) return i.number(i._numericValue(n).div(a.asExact));
              } else if (typeof a == "number" && Number.isInteger(a) && typeof n != "number") {
                if (n.isExact) return i.number(n.asExact.div(a));
              } else if (typeof n != "number" && typeof a != "number" && n.isExact && a.isExact) return i.number(n.asExact.div(a.asExact));
            }
          }
          let r = new Qt(i, [e]);
          return r.div(typeof t == "number" ? i._numericValue(t) : t), r.asRationalExpression();
        }
        function Xe(e, t) {
          let i = 1, r = [];
          for (let a of t) {
            let [s, o] = Im(a);
            i *= o, r.push(s);
          }
          r = r.filter((a) => !a.is(1));
          let n = [];
          for (let a = 0; a < r.length; a++) {
            let s = r[a];
            if (a + 1 >= r.length) {
              n.push(s);
              continue;
            }
            let o = r[a + 1];
            if (s.isNumberLiteral) {
              if (o.operator === "Sqrt" && o.op1.isNumberLiteral && o.op1.type.matches("finite_integer")) {
                let l = o.op1.numericValue;
                if (typeof l != "number" && (l = l.re), l >= ie) {
                  n.push(s);
                  continue;
                }
                if (s.type.matches("finite_rational")) {
                  let u = s.numericValue, [c, f] = typeof u == "number" ? [u, 1] : [u.numerator.re, u.denominator.re];
                  n.push(e.number(e._numericValue({ rational: [c, f], radical: l }))), a++;
                  continue;
                }
              } else if (o.isNumberLiteral && o.numericValue instanceof $e) {
                let l = o.numericValue;
                if (l instanceof Ve && lt(l.rational) && l.radical !== 1) {
                  let u = ui(s);
                  if (u) {
                    n.push(e.number(e._numericValue({ rational: u, radical: l.radical }))), a++;
                    continue;
                  }
                } else if (l.im === 1) {
                  let u = s.numericValue;
                  if (typeof u == "number") {
                    n.push(e.number(e.complex(0, u))), a++;
                    continue;
                  } else if (u.im === 0) {
                    if (Number.isInteger(u.re)) {
                      n.push(e.number(e.complex(0, u.re))), a++;
                      continue;
                    } else if (!u.isExact) {
                      n.push(e.number(e.complex(0, u.re))), a++;
                      continue;
                    }
                  }
                }
              }
            }
            n.push(s);
          }
          return i < 0 ? n.length === 0 ? e.number(-1) : n.length === 1 ? n[0].neg() : ru(e, n) : n.length === 0 ? e.number(1) : n.length === 1 ? n[0] : e._fn("Multiply", [...n].sort(Be));
        }
        function Im(e) {
          let t = 1;
          for (; e.operator === "Negate"; ) t = -t, e = e.op1;
          return e.isNumberLiteral && e.isNegative && (t = -t, e = e.neg()), [e, t];
        }
        function st(...e) {
          if (e.length > 0, e.length === 1) return e[0];
          let t = e[0].engine, i = Mn(t, e);
          if (i) {
            if (i.operator !== "Multiply") return i;
            e = i.ops;
          }
          return new Qt(t, e).asRationalExpression();
        }
        function Mm(...e) {
          e.length > 0;
          let t = e[0].engine;
          e = e.map((r) => r.N());
          let i = Mn(t, e);
          if (i) {
            if (i.operator !== "Multiply") return i;
            e = i.ops;
          }
          return new Qt(t, e).asExpression({ numericApproximation: !0 });
        }
        var Qt = class kc {
          constructor(t, i, r) {
            d(this, "engine");
            d(this, "coefficient");
            d(this, "terms", []);
            d(this, "_isCanonical", !0);
            if (this.options = r, r = r ? { ...r } : {}, "canonical" in r || (r.canonical = !0), this._isCanonical = r.canonical, this.engine = t, this.coefficient = t._numericValue(1), i) for (let n of i) this.mul(n);
          }
          static from(t) {
            return new kc(t.engine, [t]);
          }
          mul(t, i) {
            if (t.isCanonical || t.isStructural, this.coefficient.isNaN) return;
            if (t.isNaN) {
              this.coefficient = this.engine._numericValue(NaN);
              return;
            }
            if (t.operator === "Multiply") {
              for (let a of t.ops) this.mul(a, i);
              return;
            }
            if (t.operator === "Negate") {
              this.mul(t.op1, i), this.coefficient = this.coefficient.neg();
              return;
            }
            if (this._isCanonical) {
              if (t.symbol === "Nothing") return;
              i ?? (i = [1, 1]);
              let a = t.numericValue;
              if (a !== null) {
                if (t.is(1)) return;
                if (t.is(0)) {
                  this.coefficient = this.engine._numericValue(li(i) ? NaN : 0);
                  return;
                }
                if (t.is(-1)) {
                  lt(i) ? this.coefficient = this.coefficient.neg() : this.coefficient = this.coefficient.mul(this.engine._numericValue(-1).pow(this.engine._numericValue(i)));
                  return;
                }
                if (t.isInfinity) {
                  lt(i) ? this.coefficient = this.engine._numericValue(t.isNegative ? -1 / 0 : 1 / 0) : this.terms.push({ term: t, exponent: i });
                  return;
                }
                lt(i) ? this.coefficient = this.coefficient.mul(a) : this.coefficient = this.coefficient.mul(this.engine._numericValue(a).pow(this.engine._numericValue(i)));
                return;
              }
              let s = Nl(t);
              if (s !== null) {
                this.coefficient = this.coefficient.mul(this.engine._numericValue({ radical: s[0] * s[1], rational: [1, Number(s[1])] }).pow(this.engine._numericValue(i)));
                return;
              }
              if (!t.symbol) {
                let o;
                [o, t] = t.toNumericValue(), i && !lt(i) && (o = o.pow(this.engine._numericValue(i))), this.coefficient = this.coefficient.mul(o);
              }
            }
            if (t.is(1) && (!i || lt(i)) || t.is(0) === !1 && i && li(i)) return;
            if (t.is(0)) {
              i && li(i) ? this.coefficient = this.engine._numericValue(NaN) : this.coefficient = this.engine._numericValue(0);
              return;
            }
            let r = i ?? [1, 1];
            if (t.operator === "Power") {
              let a = ui(t.op2);
              if (a) {
                this.mul(t.op1, Vi(r, a));
                return;
              }
            }
            if (t.operator === "Sqrt") {
              this.mul(t.op1, Vi(r, [1, 2]));
              return;
            }
            if (t.operator === "Root") {
              let a = ui(t.op2);
              if (a) {
                this.mul(t.op1, Vi(r, Mh(a)));
                return;
              }
            }
            if (t.operator === "Divide") {
              this.mul(t.op1, r), this.mul(t.op2, yn(r));
              return;
            }
            let n = !1;
            for (let a of this.terms) if (a.term.isSame(t)) {
              a.exponent = xr(a.exponent, r), n = !0;
              break;
            }
            n || this.terms.push({ term: t, exponent: r });
          }
          div(t) {
            t instanceof $e ? this.coefficient = this.coefficient.div(t) : this.mul(t, [-1, 1]);
          }
          groupedByDegrees(t) {
            t ?? (t = {}), "mode" in t || (t.mode = "expression");
            let i = t.mode;
            if (i === "numeric" && (this.coefficient.isNegativeInfinity || this.coefficient.isPositiveInfinity)) return [];
            if (this.coefficient.isZero) return [];
            let r = this.engine;
            if (this.terms.length === 0) if (i === "numeric") {
              let a = this.coefficient.N();
              return [{ exponent: [1, 1], terms: [r.number(a)] }];
            } else return [{ exponent: [1, 1], terms: [r.number(this.coefficient)] }];
            let n = [];
            if (!this.coefficient.isOne) if (i === "rational" && this.coefficient.type === "finite_rational") {
              let a = this.coefficient.numerator;
              a.isOne || n.push({ exponent: [1, 1], terms: [r.number(a)] });
              let s = this.coefficient.denominator;
              s.isOne || n.push({ exponent: [-1, 1], terms: [r.number(s)] });
            } else if (i === "numeric") {
              let a = this.coefficient.N();
              n.push({ exponent: [1, 1], terms: [r.number(a)] });
            } else n.push({ exponent: [1, 1], terms: [r.number(this.coefficient)] });
            for (let a of this.terms) {
              let s = Ca(a.exponent);
              if (s[0] === 0) continue;
              let o = !1;
              for (let l of n) if (s[0] === l.exponent[0] && s[1] === l.exponent[1]) {
                l.terms.push(a.term), o = !0;
                break;
              }
              o || n.push({ exponent: s, terms: [a.term] });
            }
            return n;
          }
          asExpression(t = { numericApproximation: !1 }) {
            let i = this.engine, r = this.coefficient;
            if (r.isNaN) return i.NaN;
            if (r.isPositiveInfinity) return i.PositiveInfinity;
            if (r.isNegativeInfinity) return i.NegativeInfinity;
            if (r.isZero) return i.Zero;
            let n = r.isNegativeOne;
            n && (this.coefficient = i._numericValue(1));
            let a = this.groupedByDegrees({ mode: t.numericApproximation ? "numeric" : "expression" });
            if (a === null) return i.NaN;
            if (n) {
              let s = $n(i, a).neg();
              return this.coefficient = i._numericValue(-1), s;
            }
            return $n(i, a);
          }
          asNumeratorDenominator() {
            let t = this.engine, i = this.coefficient;
            if (i.isZero) return [t.Zero, t.One];
            if (i.isPositiveInfinity || i.isNegativeInfinity) return this.terms.length === 0 ? [i.isPositiveInfinity ? t.PositiveInfinity : t.NegativeInfinity, t.One] : [t.NaN, t.NaN];
            let r = i.isNegativeOne;
            r && (this.coefficient = t._numericValue(1));
            let n = this.groupedByDegrees({ mode: "rational" });
            if (this.coefficient = i, n === null) return [t.NaN, t.NaN];
            let a = n.filter((l) => l.exponent[0] >= 0), s = n.filter((l) => l.exponent[0] < 0).map((l) => ({ exponent: yn(l.exponent), terms: l.terms })), o = $n(t, a);
            return [r ? o.neg() : o, $n(t, s)];
          }
          asRationalExpression() {
            let [t, i] = this.asNumeratorDenominator();
            return pi(t, i);
          }
        };
        function $m(e, t) {
          let i = e.engine, r = e.coefficient.gcd(t.coefficient);
          if (r.isOne) return [i._numericValue(1), i.One];
          let n = [];
          for (let a of e.terms) {
            let s = t.terms.find((l) => a.term.isSame(l.term));
            if (!s) continue;
            let o = dl(a.exponent, s.exponent);
            if (lt(o)) n.push(a.term);
            else {
              let [l, u] = $h(o);
              u === 1 ? n.push(a.term.pow(l)) : l === 1 ? n.push(a.term.root(u)) : n.push(a.term.pow(l).root(u));
            }
          }
          return [r, n.length === 0 ? i.One : st(...n)];
        }
        function $n(e, t) {
          let i = t.map(({ terms: r, exponent: n }) => {
            let a = Me(r, "Multiply"), s = a.length <= 1 ? a[0] : e._fn("Multiply", [...a].sort(Be));
            return lt(n) ? s : s.pow(e.number(n));
          });
          return i = Me(i, "Multiply"), i.length === 0 ? e.One : i.length === 1 ? i[0] : e._fn("Multiply", i.sort(Be));
        }
        function nu(e, t, i, r, n) {
          if (t.numericValue !== null && t.isNegative) {
            let a = t.numericValue;
            if (typeof a == "number") return j(e, "Subtract", [i, e.number(-a)], r, n);
            if (t.type.matches("rational")) return j(e, "Subtract", [i, e.number(a.neg())], r, n);
          }
          return t.operator === "Negate" && i.operator !== "Negate" ? j(e, "Subtract", [i, t.op1], r, n) : null;
        }
        function Cm(e, t, i, r, n) {
          var s, o, l, u, c;
          let a = r.exclude;
          if (t === "Add" && i.length === 2 && !a.includes("Subtract")) {
            let f = nu(e, i[0], i[1], r, n) ?? nu(e, i[1], i[0], r, n);
            if (f) return f;
          }
          if (t === "Divide" && i.length === 2 && a.includes("Divide")) return j(e, "Multiply", [i[0], e._fn("Power", [i[1], e.NegativeOne])], r, n);
          if (t === "Multiply" && !a.includes("Negate") && i[0].im === 0 && i[0].re === -1) return i.length === 2 ? j(e, "Negate", [i[1]], r) : j(e, "Negate", [e._fn("Multiply", [...i.slice(1)].sort(Be))], r, n);
          if (t === "Multiply" && !a.includes("Divide")) {
            let f = new Qt(e, i, { canonical: !1 }).asRationalExpression();
            if (f.operator === "Divide") return j(e, f.operator, f.ops, r, n);
          }
          if (t === "Power") {
            if (!a.includes("Exp") && ((s = i[0]) == null ? void 0 : s.symbol) === "ExponentialE") return j(e, "Exp", [i[1]], r, n);
            if (((o = i[1]) == null ? void 0 : o.numericValue) !== null) {
              let f = we(i[1]);
              if (f === 2 && !a.includes("Square")) return j(e, "Square", [i[0]], r, n);
              if (f !== null && f < 0 && !a.includes("Divide")) return j(e, "Divide", [e.One, f === -1 ? i[0] : i[0].pow(-f)], r, n);
              let p = i[1].re;
              if (!a.includes("Sqrt") && p === 0.5) return j(e, "Sqrt", [i[0]], r, n);
              if (!a.includes("Sqrt") && p === -0.5) return j(e, "Divide", [e.One, e._fn("Sqrt", [i[0]])], r, n);
              if (Ri(p)) {
                let g = Eh(p), x = Ah(p);
                if (g === 1) {
                  if (!a.includes("Sqrt") && x === 2) return j(e, "Sqrt", [i[0]], r, n);
                  if (!a.includes("Root")) return j(e, "Root", [i[0], e.number(p[1])], r, n);
                }
                if (g === -1) {
                  if (!a.includes("Sqrt") && x === 2) return j(e, "Divide", [e.One, e._fn("Sqrt", [i[0]])], r, n);
                  if (!a.includes("Root")) return j(e, "Divide", [e.One, e._fn("Root", [i[0], e.number(p[1])])], r, n);
                }
              }
            }
          }
          if (t === "Add" && i.length === 2 && !a.includes("Subtract")) {
            if (((l = i[1]) == null ? void 0 : l.numericValue) !== null) {
              let f = we(i[1]);
              if (f !== null && f < 0) return j(e, "Subtract", [i[0], e.number(-f)], r, n);
            }
            if (((u = i[1]) == null ? void 0 : u.operator) === "Negate") return j(e, "Subtract", [i[0], i[1].op1], r, n);
          }
          if (t === "Tuple") {
            if (i.length === 1 && !a.includes("Single")) return j(e, "Single", i, r, n);
            if (i.length === 2 && !a.includes("Pair")) return j(e, "Pair", i, r, n);
            if (i.length === 3 && !a.includes("Triple")) return j(e, "Triple", i, r, n);
          }
          if (t === "Function" && i.length > 0 && i[0].operator === "Block") {
            let f = i[0];
            if (f.nops === 1) {
              let p = i.slice(1);
              return p.every((g) => /_\d?/.test(g.symbol)) ? (c = f.op1.ops) != null && c.every((g, x) => {
                var _;
                return g.symbol === ((_ = p[x]) == null ? void 0 : _.symbol);
              }) ? j(e, "Function", [e.symbol(f.op1.operator, { canonical: !1 })], r, n) : j(e, "Function", [f.op1], r, n) : j(e, "Function", [f.op1, ...i.slice(1)], r, n);
            }
          }
          return j(e, t, i, r, n);
        }
        function j(e, t, i, r, n) {
          var l, u;
          let a = r.exclude;
          if (t === "Negate" && i.length === 1) {
            let c = (l = i[0]) == null ? void 0 : l.numericValue;
            if (c !== null) {
              if (typeof c == "number") return vt(e, -c, r);
              if (c instanceof te || c instanceof Y) return vt(e, c.neg(), r);
              if (Ri(c)) return vt(e, yn(c), r);
            }
          }
          if (typeof t == "string" && a.includes(t)) {
            if (t === "Rational" && i.length === 2) return j(e, "Divide", i, r, n);
            if (t === "Complex" && i.length === 2) return j(e, "Add", [i[0], e._fn("Multiply", [i[1] ?? e.symbol("Undefined"), e.I])], r, n);
            if (t === "Sqrt" && i.length === 1) return j(e, "Power", [i[0], a.includes("Half") ? e.number([1, 2]) : e.Half], r, n);
            if (t === "Root" && i.length === 2 && ((u = i[1]) == null ? void 0 : u.numericValue) !== null) {
              let c = we(i[1]);
              if (c === 2) return j(e, "Sqrt", [i[0]], r);
              if (c !== null) return c < 0 ? j(e, "Divide", [e.One, e._fn("Power", [i[0] ?? e.symbol("Undefined"), e.number([1, -c])])], r, n) : j(e, "Power", [i[0], e.number([1, -c])], r, n);
            }
            if (t === "Square" && i.length === 1) return j(e, "Power", [i[0], e.number(2)], r, n);
            if (t === "Exp" && i.length === 1) return j(e, "Power", [e.E, i[0]], r, n);
            if (t === "Pair" || t == "Single" || t === "Triple") return j(e, "Tuple", i, r, n);
            if (t === "Subtract" && i.length === 2) return j(e, "Add", [i[0], e._fn("Negate", [i[1] ?? e.symbol("Undefined")])], r, n);
            if (t === "Subtract" && i.length === 1) return j(e, "Negate", i, r, n);
          }
          let s = [t, ...i.map((c) => c ? su(e, c, r) : "Undefined")], o = { ...n ?? {} };
          return r.metadata.includes("latex") ? o.latex = o.latex ?? e.box({ fn: s }).latex : o.latex = "", r.metadata.includes("wikidata") || (o.wikidata = ""), !o.latex && !o.wikidata && r.shorthands.includes("function") ? s : o.latex && o.wikidata ? { fn: s, latex: o.latex, wikidata: o.wikidata } : o.latex ? { fn: s, latex: o.latex } : o.wikidata ? { fn: s, wikidata: o.wikidata } : { fn: s };
        }
        function qm(e, t) {
          return e = e, t.shorthands.includes("string") ? si(e) || Rt(e) ? `'${e}'` : e : { str: e };
        }
        function hi(e, t, i, r) {
          if (t === "Half" && i.exclude.includes("Half")) return vt(e, [1, 2], i, r);
          if (r = { ...r }, i.metadata.includes("latex") ? (r.latex = r.latex ?? e.box({ sym: t }).latex, r.latex !== void 0 && (r.latex = r.latex)) : r.latex = void 0, i.metadata.includes("wikidata")) {
            if (r.wikidata === void 0) {
              let n = e.lookupDefinition(t);
              if (n) {
                let a = Te(n) ? n.operator.wikidata : n.value.wikidata;
                a !== void 0 && (r.wikidata = a);
              }
            }
          } else r.wikidata = void 0;
          return t = t, r.latex === void 0 && r.wikidata === void 0 && i.shorthands.includes("symbol") ? Rt(t) ? t : `\`${t}\`` : r.latex !== void 0 && r.wikidata !== void 0 ? { sym: t, latex: r.latex, wikidata: r.wikidata } : r.latex !== void 0 ? { sym: t, latex: r.latex } : r.wikidata !== void 0 ? { sym: t, wikidata: r.wikidata } : { sym: t };
        }
        function au(e, t) {
          if (!t.repeatingDecimal) return e;
          let [i, r, n, a] = e.match(/^(.*)\.([0-9]+)([e|E][-+]?[0-9]+)?$/) ?? [];
          if (!n) return e.toLowerCase();
          let s = n[n.length - 1];
          n = n.slice(0, -1);
          let o = 16, l = "";
          for (let u = 0; u < n.length - o; u++) {
            l = n.substring(0, u);
            for (let c = 0; c <= o; c++) {
              let f = n.substring(u, u + c + 1), p = Math.floor((n.length - l.length) / f.length);
              if (p < 3) break;
              if ((l + f.repeat(p + 1)).startsWith(n)) return f === "0" ? s === "0" ? r + "." + l + (a ?? "") : e : r + "." + l + "(" + f + ")" + (a ?? "");
            }
          }
          for (n += s; n.endsWith("0"); ) n = n.slice(0, -1);
          return typeof t.fractionalDigits == "number" && (n = n.slice(0, t.fractionalDigits)), a ? `${r}.${n}${a.toLowerCase()}` : `${r}.${n}`;
        }
        function vt(e, t, i, r) {
          r = { ...r }, i.metadata.includes("latex") || (r.latex = void 0);
          let n = r.latex === void 0 && r.wikidata === void 0 && !i.metadata.includes("latex") && i.shorthands.includes("number"), a = i.exclude;
          if (t instanceof $e) {
            if (t.isNaN) return hi(e, "NaN", i, r);
            if (t.isPositiveInfinity) return hi(e, "PositiveInfinity", i, r);
            if (t.isNegativeInfinity) return hi(e, "NegativeInfinity", i, r);
            if (t.isComplexInfinity) return hi(e, "ComplexInfinity", i, r);
            if (n) {
              if (t.isZero) return 0;
              if (t.isOne) return 1;
              if (t.isNegativeOne) return -1;
            }
            if (t instanceof Ve) {
              t.im;
              let l = (u) => vr(u) ? vt(e, t.rational[0], i) : ["Rational", vt(e, t.rational[0], i), vt(e, t.rational[1], i)];
              return t.radical === 1 ? l(t.rational) : lt(t.rational) ? ["Sqrt", t.radical] : $a(t.rational) ? ["Negate", ["Sqrt", t.radical]] : t.rational[0] == 1 ? ["Divide", ["Sqrt", t.radical], vt(e, t.rational[1], i)] : t.rational[0] == -1 ? ["Negate", ["Divide", ["Sqrt", t.radical], vt(e, t.rational[1], i)]] : ["Multiply", l(t.rational), ["Sqrt", t.radical]];
            }
            if (t.im === 0) {
              let l = t.bignumRe ?? t.re;
              return vt(e, l, i, r);
            }
            return Number.isFinite(t.im) ? j(e, "Complex", [e.number(t.bignumRe ?? t.re), e.number(t.im)], i, { ...r, wikidata: "Q11567" }) : hi(e, "ComplexInfinity", i, r);
          }
          let s = "";
          if (t instanceof te) {
            let l;
            if (t.isNaN()) l = "NaN";
            else if (!t.isFinite()) l = t.isPositive() ? "PositiveInfinity" : "NegativeInfinity";
            else {
              if (n && An(t)) return t.toNumber();
              if (t.isInteger() && t.e < t.precision() + 4) s = t.toFixed(0);
              else {
                let u = i.fractionalDigits, c;
                if (u === "max" ? c = t.toString() : u === "auto" ? c = t.toPrecision(e.precision) : c = t.toDecimalPlaces(u).toString(), s = au(c, i), n) {
                  let f = t.toNumber();
                  if (f.toString() === s) return f;
                }
              }
            }
            return i.metadata.includes("latex") && (r.latex = r.latex ?? e.box(l ?? { num: s }).latex), l ? r.latex !== void 0 ? { sym: l, latex: r.latex } : n ? l : { sym: l } : r.latex !== void 0 ? { num: s, latex: r.latex } : n ? s : { num: s };
          }
          if (t instanceof Y) return t.isInfinite() ? hi(e, "ComplexInfinity", i, r) : t.isNaN() ? (s = "NaN", i.metadata.includes("latex") && (r.latex = r.latex ?? e.box({ num: s }).latex), r.latex !== void 0 ? { num: s, latex: r.latex } : { num: s }) : j(e, "Complex", [e.number(t.re), e.number(t.im)], i, { ...r, wikidata: "Q11567" });
          if (Ri(t)) {
            let l = !a.includes("Rational");
            return n && i.shorthands.includes("function") && Ne(t) ? t[0] === 1 && t[1] === 2 && !a.includes("Half") ? hi(e, "Half", i, r) : [l ? "Rational" : "Divide", t[0], t[1]] : j(e, l ? "Rational" : "Divide", [e.number(t[0]), e.number(t[1])], i, { ...r });
          }
          if (typeof t == "bigint") if (t >= Number.MIN_SAFE_INTEGER && t <= Number.MAX_SAFE_INTEGER) t = Number(t);
          else return i.metadata.includes("latex") && (r.latex = r.latex ?? e.box({ num: t.toString() }).latex), r.latex !== void 0 ? { num: t.toString(), latex: r.latex } : n ? ut(t, i.fractionalDigits) : { num: rt(t, i.fractionalDigits) };
          let o;
          return Number.isNaN(t) ? o = "NaN" : Number.isFinite(t) ? s = au(t.toString(), i) : o = t > 0 ? "PositiveInfinity" : "NegativeInfinity", i.metadata.includes("latex") && (r.latex = r.latex ?? e.box({ num: s }).latex), o ? r.latex !== void 0 ? { sym: o, latex: r.latex } : n ? o : { sym: o } : r.latex !== void 0 ? { num: s, latex: r.latex } : n && s === t.toString() ? t : { num: s };
        }
        function su(e, t, i) {
          let r = t.wikidata;
          return t.numericValue !== null ? vt(e, t.numericValue, i, { latex: t.verbatimLatex }) : t.rank > 0 ? t.json : t.string !== null ? qm(t.string, i) : t.symbol !== null ? hi(e, t.symbol, i, { latex: t.verbatimLatex, wikidata: r }) : t.ops ? t.isValid && (t.isCanonical || t.isStructural) && i.prettify ? Cm(e, t.operator, t.structural.ops, i, { latex: t.verbatimLatex, wikidata: r }) : j(e, t.operator, t.structural.ops, i, { latex: t.verbatimLatex, wikidata: r }) : t.json;
        }
        var De = class {
          constructor(e, t) {
            d(this, "engine");
            d(this, "verbatimLatex");
            this.engine = e, (t == null ? void 0 : t.latex) !== void 0 && (this.verbatimLatex = t.latex);
          }
          valueOf() {
            var e;
            try {
              return this.symbol === "True" ? !0 : this.symbol === "False" ? !1 : this.symbol === "NaN" ? NaN : this.symbol === "PositiveInfinity" ? 1 / 0 : this.symbol === "NegativeInfinity" ? -1 / 0 : this.symbol === "ComplexInfinity" ? "~oo" : this.isInfinity ? this.isPositive ? 1 / 0 : this.isNegative ? -1 / 0 : "~oo" : typeof this.string == "string" ? this.string : typeof this.symbol == "string" ? ((e = this.value) == null ? void 0 : e.valueOf()) ?? this.symbol : En(this);
            } catch (t) {
              if (t instanceof ci) {
                let i = t.message ?? "<canceled>";
                return t.cause ? `${i}: ${t.cause}` : `${i}`;
              }
              return t.message ? t.message : "<error>";
            }
          }
          [Symbol.toPrimitive](e) {
            if (e === "number") {
              let t = this.valueOf();
              return typeof t == "number" ? t : null;
            }
            return this.toString();
          }
          toString() {
            try {
              if (this.isLazyCollection) {
                let e = this.evaluate({ materialization: !0 });
                if (!e.isLazyCollection) return En(e);
              }
              return En(this);
            } catch (e) {
              if (e instanceof ci) {
                let t = e.message ?? "<canceled>";
                return e.cause ? `${t}: ${e.cause}` : `${t}`;
              }
              return e.message ? e.message : "<error>";
            }
          }
          toLatex(e) {
            if (this.isLazyCollection) {
              let r = this.evaluate({ materialization: (e == null ? void 0 : e.materialization) ?? !0 });
              if (!r.isLazyCollection) return r.toLatex(e);
            }
            let t = this.toMathJson({ prettify: (e == null ? void 0 : e.prettify) ?? !0 }), i = { imaginaryUnit: "\\imaginaryI", positiveInfinity: "\\infty", negativeInfinity: "-\\infty", notANumber: "\\operatorname{NaN}", decimalSeparator: this.engine.decimalSeparator, digitGroupSeparator: "\\,", exponentProduct: "\\cdot", beginExponentMarker: "10^{", endExponentMarker: "}", digitGroup: 3, truncationMarker: "\\ldots", repeatingDecimal: "vinculum", fractionalDigits: "max", notation: "auto", avoidExponentsInRange: [-7, 20], prettify: !0, materialization: !1, invisibleMultiply: "", invisiblePlus: "", multiply: "\\times", missingSymbol: "\\blacksquare", applyFunctionStyle: Tp, groupStyle: Ep, rootStyle: Ap, fractionStyle: Ip, logicStyle: Mp, powerStyle: $p, numericSetStyle: Cp };
            return (e == null ? void 0 : e.fractionalDigits) === "auto" ? i.fractionalDigits = -this.engine.precision : i.fractionalDigits = (e == null ? void 0 : e.fractionalDigits) ?? "max", typeof i.fractionalDigits == "number" && i.fractionalDigits > this.engine.precision && (i.fractionalDigits = this.engine.precision), i = { ...i, ...e ?? {}, fractionalDigits: i.fractionalDigits }, !i.prettify && this.verbatimLatex ? this.verbatimLatex : vm(t, this.engine._indexedLatexDictionary, i);
          }
          get latex() {
            return this.toLatex();
          }
          toJSON() {
            return this.json;
          }
          toMathJson(e) {
            var r, n;
            let t = { exclude: [], shorthands: ["function", "symbol", "string", "number"], metadata: [], fractionalDigits: "max", repeatingDecimal: !0, prettify: !0 };
            e && ((typeof e.shorthands == "string" && e.shorthands === "all" || (r = e.shorthands) != null && r.includes("all")) && (t.shorthands = ["function", "symbol", "string", "number"]), Array.isArray(e.shorthands) && (t.shorthands = e.shorthands), (typeof e.metadata == "string" && e.metadata === "all" || (n = e.metadata) != null && n.includes("all")) && (t.metadata = ["latex", "wikidata"]), e.fractionalDigits === "auto" && (t.fractionalDigits = -this.engine.precision), typeof e.fractionalDigits == "number" && (t.fractionalDigits = e.fractionalDigits));
            let i = { ...t, ...e, fractionalDigits: t.fractionalDigits, shorthands: t.shorthands, metadata: t.metadata };
            return su(this.engine, this, i);
          }
          print() {
            let e = console.info;
            e == null || e(this.toString());
          }
          get isStructural() {
            return !0;
          }
          get canonical() {
            return this;
          }
          get structural() {
            return this;
          }
          get isValid() {
            return !0;
          }
          get isPure() {
            return !1;
          }
          get isConstant() {
            return !0;
          }
          get isNumberLiteral() {
            return !1;
          }
          get numericValue() {
            return null;
          }
          toNumericValue() {
            return [this.engine._numericValue(1), this];
          }
          get isEven() {
          }
          get isOdd() {
          }
          get re() {
            return NaN;
          }
          get im() {
            return NaN;
          }
          get bignumRe() {
          }
          get bignumIm() {
          }
          get sgn() {
          }
          get isPositive() {
          }
          get isNonNegative() {
          }
          get isNegative() {
          }
          get isNonPositive() {
          }
          neg() {
            return this.engine.NaN;
          }
          inv() {
            return this.engine.NaN;
          }
          abs() {
            return this.engine.NaN;
          }
          add(e) {
            return this.engine.NaN;
          }
          sub(e) {
            return this.add(e.neg());
          }
          mul(e) {
            return this.engine.NaN;
          }
          div(e) {
            return this.engine.NaN;
          }
          pow(e) {
            return this.engine.NaN;
          }
          root(e) {
            return this.engine.NaN;
          }
          sqrt() {
            return this.engine.NaN;
          }
          ln(e) {
            return this.engine.NaN;
          }
          get numerator() {
            return this;
          }
          get denominator() {
            return this.engine.One;
          }
          get numeratorDenominator() {
            return [this, this.engine.One];
          }
          is(e) {
            var t, i, r;
            return typeof e == "number" || typeof e == "bigint" || e == null ? !1 : typeof e == "boolean" ? e === !0 ? ((t = this.value) == null ? void 0 : t.symbol) === "True" : e === !1 ? ((i = this.value) == null ? void 0 : i.symbol) === "False" : !1 : typeof e == "string" ? ((r = this.value) == null ? void 0 : r.string) === e : yr(this, this.engine.box(e));
          }
          isSame(e) {
            return yr(this, e);
          }
          isEqual(e) {
            return fl(this, e);
          }
          isLess(e) {
            let t = gn(this, e);
            if (t !== void 0) return t === "<";
          }
          isLessEqual(e) {
            let t = gn(this, e);
            if (t !== void 0) return t === "<=" || t === "<" || t === "=";
          }
          isGreater(e) {
            let t = gn(this, e);
            if (t !== void 0) return t === ">";
          }
          isGreaterEqual(e) {
            let t = gn(this, e);
            if (t !== void 0) return t === ">=" || t === ">" || t === "=";
          }
          get symbol() {
            return null;
          }
          get tensor() {
            return null;
          }
          get string() {
            return null;
          }
          getSubexpressions(e) {
            return ou(this, e);
          }
          get subexpressions() {
            return this.getSubexpressions("");
          }
          get symbols() {
            let e = /* @__PURE__ */ new Set();
            return lu(this, e), Array.from(e).sort();
          }
          get unknowns() {
            let e = /* @__PURE__ */ new Set();
            return uu(this, e), Array.from(e).sort();
          }
          get errors() {
            return this.getSubexpressions("Error");
          }
          get isFunctionExpression() {
            return !1;
          }
          get ops() {
            return null;
          }
          get isScoped() {
            return !1;
          }
          get localScope() {
          }
          get nops() {
            return 0;
          }
          get op1() {
            return this.engine.Nothing;
          }
          get op2() {
            return this.engine.Nothing;
          }
          get op3() {
            return this.engine.Nothing;
          }
          get isNaN() {
          }
          get isInfinity() {
          }
          get isFinite() {
          }
          get shape() {
            return [];
          }
          get rank() {
            return 0;
          }
          subs(e, t) {
            return (t == null ? void 0 : t.canonical) === !0 ? this.canonical : this;
          }
          map(e, t) {
            if (!this.ops) return e(this);
            let i = (t == null ? void 0 : t.canonical) ?? this.isCanonical, r = (t == null ? void 0 : t.recursive) ?? !0, n = this.ops.map((a) => r ? a.map(e, t) : e(a));
            return e(this.engine.function(this.operator, n, { canonical: i }));
          }
          solve(e) {
            return null;
          }
          replace(e) {
            return null;
          }
          has(e) {
            return !1;
          }
          get description() {
            if (this.baseDefinition && this.baseDefinition.description) return typeof this.baseDefinition.description == "string" ? [this.baseDefinition.description] : this.baseDefinition.description;
          }
          get url() {
            var e;
            return ((e = this.baseDefinition) == null ? void 0 : e.url) ?? void 0;
          }
          get wikidata() {
            var e;
            return ((e = this.baseDefinition) == null ? void 0 : e.wikidata) ?? void 0;
          }
          get complexity() {
          }
          get baseDefinition() {
          }
          get valueDefinition() {
          }
          get operatorDefinition() {
          }
          infer(e, t) {
            return !1;
          }
          bind() {
          }
          reset() {
          }
          get value() {
          }
          set value(e) {
            throw new Error(`Can't change the value of \\(${this.toString()}\\)`);
          }
          get type() {
            return O.unknown;
          }
          set type(e) {
            throw new Error(`Can't change the type of \\(${this.toString()}\\)`);
          }
          get isNumber() {
          }
          get isInteger() {
          }
          get isRational() {
          }
          get isReal() {
          }
          simplify(e) {
            return this;
          }
          expand() {
            return Dt(this) ?? this;
          }
          evaluate(e) {
            return this.simplify();
          }
          evaluateAsync(e) {
            return Promise.resolve(this.evaluate());
          }
          N() {
            return this.evaluate({ numericApproximation: !0 });
          }
          compile(e) {
            try {
              if (e != null && e.to && e.to !== "javascript") throw new Error(`Unexpected compilation target "${e.to}"`);
              return e ?? (e = {}), lm(this, e.functions, e.vars, e.imports, e.preamble);
            } catch (t) {
              if ((e == null ? void 0 : e.fallback) ?? !0) return Sh(this);
              throw t;
            }
          }
          get isCollection() {
            return !1;
          }
          get isIndexedCollection() {
            return !1;
          }
          get isLazyCollection() {
            return !1;
          }
          xcontains(e) {
          }
          subsetOf(e, t) {
          }
          get xsize() {
          }
          get isEmptyCollection() {
            if (!this.isCollection) return;
            let e = this.xsize;
            if (e !== void 0) return e === 0;
          }
          get isFiniteCollection() {
            if (!this.isCollection) return;
            let e = this.xsize;
            if (e !== void 0) return Number.isFinite(e);
          }
          each() {
            return (function* () {
            })();
          }
          at(e) {
          }
          get(e) {
          }
          indexWhere(e) {
          }
        };
        function ou(e, t) {
          let i = !t || e.operator === t ? [e] : [];
          if (e.ops) for (let r of e.ops) i.push(...ou(r, t));
          return i;
        }
        function lu(e, t) {
          if (e.symbol) {
            t.add(e.symbol);
            return;
          }
          if (e.ops) for (let i of e.ops) lu(i, t);
        }
        function uu(e, t) {
          var i;
          if (e.symbol) {
            let r = e.symbol;
            if (r === "Unknown" || r === "Undefined" || r === "Nothing" || (i = e.valueDefinition) != null && i.isConstant || e.operatorDefinition) return;
            e.engine._getSymbolValue(r) === void 0 && t.add(r);
            return;
          }
          if (e.ops) for (let r of e.ops) uu(r, t);
        }
        var Ji = class {
          constructor(e, t, i) {
            d(this, "name");
            d(this, "wikidata");
            d(this, "description");
            d(this, "url");
            d(this, "_engine");
            d(this, "_defValue");
            d(this, "_value");
            d(this, "_type");
            d(this, "inferredType");
            d(this, "_isConstant", !1);
            d(this, "holdUntil", "evaluate");
            d(this, "eq");
            d(this, "neq");
            d(this, "cmp");
            d(this, "collection");
            if (this._engine = e, this.name = t, i.wikidata && (this.wikidata = i.wikidata), i.description && (this.description = i.description), i.url && (this.url = i.url), i.holdUntil && (this.holdUntil = i.holdUntil), i.isConstant && (this._isConstant = i.isConstant, this._defValue = i.value), i.type) {
              let r = i.type instanceof O ? i.type : K(i.type);
              if (!Kr(r)) throw new Error([`Symbol "${this.name}"`, `The type "${i.type}" is invalid `].join(`
|   `));
              this._type = new O(r, e._typeResolver), this.inferredType = i.inferred ?? !1, e.listenToConfigurationChange(this);
            }
            if (this._value = cu(this._engine, i.value), this._value) {
              if (!this._type || this._type.isUnknown) this.isConstant ? (this._type = this._value.type, this.inferredType = !1) : (this._type = Dm(e, this._value), this.inferredType = !0);
              else if (!this._value.type.matches(this._type)) throw new Error([`Symbol "${this.name}"`, `The value "${this._value.toString()}" of type "${this._value.type}" is not compatible with the type "${this._type}"`].join(`
|   `));
            }
            if (i.eq && (this.eq = i.eq), i.neq && (this.neq = i.neq), i.cmp && (this.cmp = i.cmp), i.collection && (this.collection = ul(i.collection)), this.holdUntil === "never" && !this.isConstant) throw new Error([`Symbol "${this.name}"`, 'The "holdUntil" property cannot be "never" for a non-constant symbol'].join(`
|   `));
          }
          toJSON() {
            let e = { name: this.name, isConstant: this._isConstant };
            return this.wikidata && (e.wikidata = this.wikidata), this.description && (e.description = this.description), this.url && (e.url = this.url), this._type && (e.type = this._type.toString()), e.inferredType = this.inferredType, e.holdUntil = this.holdUntil, this.collection && (e.collection = this.collection), e;
          }
          get isConstant() {
            return this._isConstant;
          }
          get value() {
            return this._value === null && (this._value = cu(this._engine, this._defValue)), this._value;
          }
          get type() {
            var e;
            return this._type ?? ((e = this._value) == null ? void 0 : e.type) ?? O.unknown;
          }
          set type(e) {
            if (this._isConstant) throw new Error(`The type of the constant "${this.name}" cannot be changed`);
            this._type = e instanceof O ? e : new O(e, this._engine._typeResolver), this._type.isUnknown && (this._defValue = void 0, this._value = void 0);
          }
          onConfigurationChange() {
            this.isConstant && (this._value = null);
          }
        };
        function cu(e, t) {
          if (t !== void 0) return xa(t) ? e.parse(t) ?? e.symbol("Undefined") : typeof t == "function" ? e.box(t(e) ?? "Undefined") : t instanceof De ? t : e.box(t);
        }
        function Dm(e, t) {
          return t ? t.type.matches("integer") ? e.type("integer") : t.type.matches("rational") || t.type.matches("real") ? e.type("real") : t.type.matches("complex") ? e.type("number") : t.type : e.type("unknown");
        }
        function Pm(e) {
          return e != null && e instanceof De && e.type.matches("dictionary");
        }
        function Qi(e) {
          return e instanceof De;
        }
        function Le(e) {
          return e.precision > Ni;
        }
        function Yi(e) {
          let t = 0;
          for (let i = 0; i < e.length; i++) t = Math.imul(31, t) + e.charCodeAt(i) | 0;
          return Math.abs(t);
        }
        function as(e) {
          return e == null ? [] : typeof e == "string" ? [e] : Qi(e) ? as(e.symbol) : typeof e[Symbol.iterator] == "function" ? Array.from(e).map((t) => typeof t == "string" ? t : t.symbol) : [];
        }
        function ss(e) {
          return e.symbol === "Numbers" ? "number" : e.symbol === "ComplexNumbers" ? "complex" : e.symbol === "ImaginaryNumbers" ? "imaginary" : e.symbol === "RealNumbers" ? "real" : e.symbol === "RationalNumbers" ? "rational" : e.symbol === "Integers" ? "integer" : "unknown";
        }
        function Fm(e) {
          if (!e) return e;
          let t = e.engine, i = t.angularUnit;
          return i === "rad" || (i === "deg" && (e = e.mul(t.Pi).div(180)), i === "grad" && (e = e.mul(t.Pi).div(200)), i === "turn" && (e = e.mul(t.Pi).mul(2))), e;
        }
        function fu(e) {
          if (!e) return e;
          let t = Fm(e);
          if (!t) return;
          if (t.N().im !== 0) return t;
          let i = t.engine, [r, n] = Ai(t);
          if (r.isZero) return i.number(n);
          let a = i._numericValue(r.bignumRe ? r.bignumRe.mod(2) : r.re % 2);
          return i.number(n.add(i.Pi.mul(a).N().numericValue));
        }
        function Cn(e) {
          var i, r;
          if (typeof e == "number") return;
          let t = e.engine;
          if (e.symbol === "ImaginaryUnit") return t.One;
          if (e.re === 0) return t.number(e.im);
          if (e.operator === "Negate") return (i = Cn(e.op1)) == null ? void 0 : i.neg();
          if (e.operator === "Complex") return e.op1.is(0) && !isNaN(e.op2.re) ? t.number(e.op2.re) : void 0;
          if (e.operator === "Multiply" && e.nops === 2) {
            let [n, a] = e.ops;
            if (n.symbol === "ImaginaryUnit") return a;
            if (a.symbol === "ImaginaryUnit") return n;
            if (a.isNumberLiteral && a.re === 0 && a.im !== 0) return n.mul(a.im);
            if (n.isNumberLiteral && n.re === 0 && n.im !== 0) return a.mul(n.im);
          }
          if (e.operator === "Divide") {
            let n = e.op2;
            return n.is(0) || (r = Cn(e.op1)) == null ? void 0 : r.div(n);
          }
        }
        function os(e) {
          let { engine: t } = e;
          return e === t.I ? !0 : e.isNumberLiteral ? e.re === 0 && e.im === 1 : e.symbol !== null ? e.canonical.isSame(t.I) : !1;
        }
        function Ai(e) {
          let t = e.engine;
          if (e.symbol === "Pi") return [t._numericValue(1), t._numericValue(0)];
          if (e.operator === "Negate") {
            let [i, r] = Ai(e.ops[0]);
            return [i.neg(), r.neg()];
          }
          if (e.operator === "Add" && e.nops === 2) {
            let [i, r] = Ai(e.op1), [n, a] = Ai(e.op2);
            return [i.add(n), r.add(a)];
          }
          if (e.operator === "Multiply" && e.nops === 2) {
            if (e.op1.isNumberLiteral) {
              let [i, r] = Ai(e.op2), n = e.op1.numericValue;
              return [i.mul(n), r.mul(n)];
            }
            if (e.op2.isNumberLiteral) {
              let [i, r] = Ai(e.op1), n = e.op2.numericValue;
              return [i.mul(n), r.mul(n)];
            }
          }
          if (e.operator === "Divide" && e.op2.isNumberLiteral) {
            let [i, r] = Ai(e.op1), n = e.op2.numericValue;
            return [i.div(n), r.div(n)];
          }
          return [t._numericValue(0), t._numericValue(e.N().numericValue ?? 0)];
        }
        function ls(e) {
          if (e == null || typeof e != "object" || Qi(e)) return !1;
          if (("signature" in e || "complexity" in e) && "constant" in e) throw new Error("Operator definition cannot have a `constant` field and value definition cannot have a `signature` field.");
          if (!("evaluate" in e) && !("signature" in e) && !("sgn" in e) && !("complexity" in e) && !("canonical" in e)) return !1;
          if ("type" in e && e.type !== void 0 && typeof e.type != "function") throw new Error("The `type` field of an operator definition should be a function");
          if ("sgn" in e && e.sgn !== void 0 && typeof e.sgn != "function") throw new Error("The `sgn` field of an operator definition should be a function");
          return !0;
        }
        function us(e) {
          if (e == null || typeof e != "object" || Qi(e)) return !1;
          if ("value" in e || "constant" in e || "inferred" in e) {
            if ("type" in e && typeof e.type == "function") return !1;
            if ("signature" in e) throw new Error("Value definition cannot have a `signature` field. Use a `type` field instead.");
            if ("sgn" in e) throw new Error("Value definition cannot have a `sgn` field. Use a `flags.sgn` field instead.");
            return !0;
          }
          if ("type" in e && e.type !== void 0 && typeof e.type != "function") return !0;
          if ("description" in e) throw new Error("Definitions should have a `type` or `value` field.");
          return !1;
        }
        function Se(e) {
          return e !== void 0 && "value" in e;
        }
        function Te(e) {
          return e !== void 0 && "operator" in e;
        }
        function qn(e, t, i, r) {
          r instanceof Ji ? (delete i.operator, i.value = r.value) : us(r) ? (delete i.operator, i.value = new Ji(e, t, r)) : r instanceof La ? (delete i.value, i.operator = r) : ls(r) && (delete i.value, i.operator = new La(e, t, r));
        }
        function Yt(e, t, i) {
          if (t = Me(t), !e.strict || t.length === i) return t;
          let r = [...t.slice(0, i)], n = Math.min(i, t.length);
          for (; n < i; ) r.push(e.error("missing")), n += 1;
          for (; n < t.length; ) r.push(e.error("unexpected-argument", t[n].toString())), n += 1;
          return r;
        }
        function ct(e, t, i) {
          var o, l, u, c;
          let r = typeof i == "number" ? i : i == null ? void 0 : i.count, n = typeof i == "number" || i == null ? void 0 : i.flatten;
          if (t = Me(t, n), !e.strict) {
            let f = "real";
            for (let p of t) if (I("complex", p.type.type)) {
              f = "number";
              break;
            }
            for (let p of t) We(p) || p.infer(f);
            return t;
          }
          let a = !0;
          r ?? (r = t.length);
          let s = [];
          for (let f = 0; f <= Math.max(r - 1, t.length - 1); f++) {
            let p = t[f];
            if (f > r - 1) a = !1, s.push(e.error("unexpected-argument", p.toString()));
            else if (p === void 0) a = !1, s.push(e.error("missing"));
            else if (!p.isValid) a = !1, s.push(p);
            else if (p.isNumber) s.push(p);
            else if (p.symbol && !e.lookupDefinition(p.symbol)) s.push(p);
            else if (p.type.isUnknown) s.push(p);
            else if (We(p)) {
              for (let g of p.each()) if (!g.isNumber) {
                a = !1;
                break;
              }
              a ? s.push(p) : s.push(e.typeError("number", p.type, p));
            } else (o = p.valueDefinition) != null && o.inferredType && I("number", p.type.type) || (l = p.operatorDefinition) != null && l.inferredSignature && I("number", p.type.type) || p.operator === "Hold" || ((c = (u = p.valueDefinition) == null ? void 0 : u.value) == null ? void 0 : c.operator) === "Hold" ? s.push(p) : (a = !1, s.push(e.typeError("number", p.type, p)));
          }
          if (a) {
            let f = "real";
            for (let p of s) if (I("complex", p.type.type)) {
              f = "number";
              break;
            }
            for (let p of s) if (We(p)) for (let g of p.each()) g.infer(f);
            else p.infer(f);
          }
          return s;
        }
        function Ze(e, t, i) {
          return t == null ? e.error("missing") : i === void 0 ? e.error("unexpected-argument", t.toString()) : (t = t.canonical, !t.isValid || t.type.matches(i) ? t : e.typeError(i, t.type, t));
        }
        function cs(e, t, i) {
          if (t.length === i.length && t.every((n, a) => n.type.matches(i[a]))) return t;
          let r = [];
          for (let n = 0; n <= i.length - 1; n++) r.push(Ze(e, t[n], i[n]));
          for (let n = i.length; n <= t.length - 1; n++) r.push(e.error("unexpected-argument", t[n].toString()));
          return r;
        }
        function Dn(e, t, i, r, n) {
          var p, g, x, _, E, q, R, F;
          if (!e.strict || typeof i == "string" || i.kind !== "signature") return null;
          let a = [], s = !0, o = ((p = i.args) == null ? void 0 : p.map((P) => P.type)) ?? [], l = ((g = i.optArgs) == null ? void 0 : g.map((P) => P.type)) ?? [], u = (x = i.variadicArg) == null ? void 0 : x.type, c = i.variadicMin ?? 0, f = 0;
          for (let P of o) {
            let M = t[f++];
            if (!M) {
              a.push(e.error("missing")), s = !1;
              continue;
            }
            if (r) {
              a.push(M);
              continue;
            }
            if (!M.isValid) {
              a.push(M), s = !1;
              continue;
            }
            if (M.type.isUnknown) {
              a.push(M);
              continue;
            }
            if (n && We(M)) {
              a.push(M);
              continue;
            }
            if ((_ = M.valueDefinition) != null && _.inferredType && M.type.matches(P)) {
              a.push(M);
              continue;
            }
            if ((E = M.operatorDefinition) != null && E.inferredSignature && M.type.matches(P)) {
              a.push(M);
              continue;
            }
            if (!M.type.matches(P)) {
              a.push(e.typeError(P, M.type, M)), s = !1;
              continue;
            }
            a.push(M);
          }
          for (let P of l) {
            let M = t[f];
            if (!M) break;
            if (r) {
              a.push(M), f += 1;
              continue;
            }
            if (!M.isValid) {
              a.push(M), s = !1, f += 1;
              continue;
            }
            if (M.type.isUnknown) {
              a.push(M), f += 1;
              continue;
            }
            if (n && We(M)) {
              a.push(M), f += 1;
              continue;
            }
            if ((q = M.valueDefinition) != null && q.inferredType && M.type.matches(P)) {
              a.push(M), f += 1;
              continue;
            }
            if (!M.type.matches(P)) {
              a.push(e.typeError(P, M.type, M)), s = !1, f += 1;
              continue;
            }
            a.push(M), f += 1;
          }
          if (u) {
            let P = 0;
            for (let M of t.slice(f)) {
              if (f += 1, P += 1, r) {
                a.push(M);
                continue;
              }
              if (!M.isValid) {
                a.push(M), s = !1;
                continue;
              }
              if (M.type.isUnknown) {
                a.push(M);
                continue;
              }
              if (n && We(M)) {
                a.push(M);
                continue;
              }
              if ((R = M.valueDefinition) != null && R.inferredType && M.type.matches(u)) {
                a.push(M);
                continue;
              }
              if (!M.type.matches(u)) {
                a.push(e.typeError(u, M.type, M)), s = !1;
                continue;
              }
              a.push(M);
            }
            P < c && (a.push(e.error("missing")), s = !1);
          }
          if (f < t.length) for (let P of t.slice(f)) a.push(e.error("unexpected-argument", P.toString())), s = !1;
          if (!s) return a;
          f = 0;
          for (let P of o) r || (!n || !We(t[f])) && t[f].infer(P), f += 1;
          for (let P of l) {
            if (!t[f]) break;
            (!n || !We(t[f])) && ((F = t[f]) == null || F.infer(P)), f += 1;
          }
          if (u) for (let P of t.slice(f)) r || (!n || !We(P)) && P.infer(u), f += 1;
          return null;
        }
        function pu(e) {
          let t = {}, i = zm(e.engine), r = Lm(e.engine);
          if (e.symbol && !t[e.symbol] && !e.symbol.startsWith("_")) {
            if (!i.includes(e.symbol)) {
              let n = pa(e.symbol, i);
              n && (t[e.symbol] = n);
            }
          } else if (e.ops && !t[e.operator] && !e.operator.startsWith("_")) {
            let n = e.operator;
            if (!r.includes(n)) {
              let a = pa(n, r);
              a && (t[n] = a);
            }
            for (let a of e.ops) t = { ...t, ...pu(a) };
          }
          return t;
        }
        function Lm(e) {
          let t = [], i = e.context.lexicalScope;
          for (; i; ) {
            for (let r of i.bindings.keys()) {
              let n = i.bindings.get(r);
              Te(n) && t.push(r);
            }
            i = i.parent;
          }
          return t;
        }
        function zm(e) {
          let t = [], i = e.context.lexicalScope;
          for (; i; ) {
            for (let r of i.bindings.keys()) {
              let n = i.bindings.get(r);
              Se(n) && t.push(r);
            }
            i = i.parent;
          }
          return t;
        }
        function Pt(e) {
          let t = pu(e);
          if (Object.keys(t).length === 0) return "";
          if (Object.keys(t).length === 1) {
            let [r, n] = Object.entries(t)[0];
            return `Unknown symbol "${r}". Did you mean "${n}"?`;
          }
          let i = [];
          for (let [r, n] of Object.entries(t)) i.push(`- "${r}" -> "${n}"?`);
          return `Unknown symbols found:
${i.join(`
`)}`;
        }
        function fs(e) {
          if (e !== void 0) return isNaN(e) ? "unsigned" : e > 0 ? "positive" : e < 0 ? "negative" : "zero";
        }
        function ps(e) {
          return e === "positive" ? "negative" : e === "non-negative" ? "non-positive" : e === "negative" ? "positive" : e === "non-positive" ? "non-negative" : e;
        }
        function Ki(e) {
          if (e.isGreater(1)) return "positive";
          if (e.isGreaterEqual(1)) return "non-negative";
          if (e.isLessEqual(1) && e.isGreaterEqual(0)) return "non-positive";
          if (e.isLess(1) && e.isGreaterEqual(0)) return "negative";
          if (e.is(1)) return "zero";
          if (e.isNegative || e.isReal === !1) return "unsigned";
        }
        var Om = [{ Abs: { wikidata: "Q3317982", broadcastable: !0, idempotent: !0, complexity: 1200, signature: "(number) -> number", type: ([e]) => e.type, sgn: ([e]) => e.is(0) ? "zero" : e.isNumberLiteral ? "positive" : "non-negative", evaluate: ([e]) => Rm(e) }, Add: { wikidata: "Q32043", associative: !0, commutative: !0, commutativeOrder: Da, broadcastable: !0, idempotent: !0, complexity: 1300, lazy: !0, signature: "(number+) -> number", type: km, sgn: (e) => {
          if (e.some((t) => t.isNaN)) return "unsigned";
          if (e.every((t) => t.is(0))) return "zero";
          if (e.every((t) => t.isNonNegative)) return e.some((t) => t.isPositive) ? "positive" : "non-negative";
          if (e.every((t) => t.isNonPositive)) return e.some((t) => t.isNegative) ? "negative" : "non-positive";
        }, evaluate: (e, { numericApproximation: t }) => t ? Sm(...e) : qe(...e.map((i) => i.evaluate())) }, Ceil: { description: "Rounds a number up to the next largest integer", complexity: 1250, broadcastable: !0, signature: "(real) -> integer", sgn: ([e]) => {
          if (e.isLessEqual(-1)) return "negative";
          if (e.isPositive) return "positive";
          if (e.isNonNegative) return "non-negative";
          if (e.isNonPositive && e.isGreater(-1)) return "zero";
          if (e.isNonPositive) return "non-positive";
          if (e.isReal == !1 && e.isNumberLiteral) return e.im > 0 || e.im <= -1 ? "unsigned" : fs(e.re);
        }, evaluate: ([e]) => de(e, Math.ceil, (t) => t.ceil(), (t) => t.ceil(0)) }, Chop: { associative: !0, broadcastable: !0, idempotent: !0, complexity: 1200, signature: "(number) -> number", type: ([e]) => e.type, evaluate: (e) => {
          let t = e[0], i = t.engine;
          return de(t, (r) => i.chop(r), (r) => i.chop(r), (r) => i.complex(i.chop(r.re), i.chop(r.im)));
        } }, Divide: { wikidata: "Q1226939", complexity: 2500, broadcastable: !0, signature: "(number, number+) -> number", type: ([e, t]) => t.is(1) ? e.type : t.isNaN || e.isNaN ? "number" : t.isFinite === !1 || e.isFinite === !1 ? "non_finite_number" : t.isInteger && e.isInteger ? "finite_rational" : t.isReal && e.isReal ? "finite_real" : "finite_number", sgn: (e) => {
          let [t, i] = [e[0], e[1]];
          if (i.is(0)) return "unsigned";
          if (i.isPositive) return t.sgn;
          if (i.isNegative) return ps(t.sgn);
          let r = i.sgn;
          if (t.is(0) && r === "not-zero" || t.isFinite && i.isInfinity) return "zero";
          if (t.sgn === "not-zero" && r === "not-zero") return "not-zero";
        }, canonical: (e, { engine: t }) => {
          let i = t;
          e = ct(i, e);
          let r = e[0];
          if (r === void 0) return i.error("missing");
          if (e.length < 2) return r;
          let n = e.slice(1);
          for (let a of n) r = pi(r, a);
          return r;
        }, evaluate: ([e, t]) => e.div(t) }, Exp: { wikidata: "Q168698", broadcastable: !0, complexity: 3500, signature: "(number) -> number", canonical: (e, { engine: t }) => (e = ct(t, e, 1), t.function("Power", [t.E, ...e])) }, Factorial: { description: "Factorial function: the product of all positive integers less than or equal to n", wikidata: "Q120976", broadcastable: !0, complexity: 9e3, signature: "(integer) -> integer", sgn: ([e]) => e.isNonNegative ? "positive" : e.isNegative || e.isReal === !1 ? "unsigned" : void 0, canonical: (e, { engine: t }) => {
          let i = e[0];
          return i.isNumberLiteral && i.isNegative ? t._fn("Factorial", [i.neg()]).neg() : t._fn("Factorial", [i]);
        }, evaluate: ([e]) => {
          let t = e.engine;
          if (e.im !== 0 && e.im !== void 0) return t.number(t.complex(e.re, e.im).add(1));
          if (e.isFinite) {
            if (e.isNegative) return t.number(ji(1 + e.re));
            try {
              return t.number(xn(Ma(BigInt((e.bignumRe ?? e.re).toFixed())), t._timeRemaining));
            } catch {
              return;
            }
          }
        }, evaluateAsync: async ([e], { signal: t }) => {
          let i = e.engine;
          if (e.im !== 0 && e.im !== void 0) return i.number(i.complex(e.re, e.im).add(1));
          if (e.isFinite) {
            if (e.isNegative) return i.number(ji(1 + e.re));
            try {
              return i.number(await vn(Ma(BigInt((e.bignumRe ?? e.re).toFixed())), (i._deadline ?? 1 / 0) - Date.now(), t));
            } catch {
              return;
            }
          }
        } }, Factorial2: { description: "Double Factorial Function", complexity: 9e3, broadcastable: !0, signature: "(integer) -> integer", sgn: ([e]) => e.isNonNegative ? "positive" : e.isNegative || e.isReal === !1 ? "unsigned" : void 0, evaluate: (e) => {
          let t = e[0], i = Q(t);
          if (i === null) return;
          let r = t.engine;
          return Le(r) ? r.number(_m(r, r.bignum(i))) : r.number(up(i));
        } }, Floor: { wikidata: "Q56860783", complexity: 1250, broadcastable: !0, signature: "(number) -> integer", sgn: ([e]) => {
          if (e.isNegative) return "negative";
          if (e.isGreaterEqual(1)) return "positive";
          if (e.isNonNegative && e.isLess(1)) return "zero";
          if (e.isNonNegative) return "non-negative";
          if (e.isReal == !1 && e.isNumberLiteral) return e.im < 0 || e.im >= 1 ? "unsigned" : fs(e.re);
        }, evaluate: ([e]) => de(e, Math.floor, (t) => t.floor(), (t) => t.floor(0)) }, Gamma: { wikidata: "Q190573", complexity: 8e3, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => e.isPositive ? "positive" : e.is(0) ? "zero" : void 0, evaluate: ([e], { numericApproximation: t, engine: i }) => t ? de(e, (r) => ji(r), (r) => Pl(i, r), (r) => r) : void 0 }, GammaLn: { complexity: 8e3, broadcastable: !0, signature: "(number) -> number", evaluate: (e, { numericApproximation: t, engine: i }) => t ? de(e[0], (r) => wn(r), (r) => Dl(i, r), (r) => r) : void 0 }, Ln: { description: "Natural Logarithm", wikidata: "Q204037", complexity: 4e3, broadcastable: !0, signature: "(number, base: number?) -> number", sgn: ([e]) => Ki(e), evaluate: ([e], { numericApproximation: t, engine: i }) => t ? de(e, (r) => r === 0 ? -1 / 0 : r >= 0 ? Math.log(r) : i.complex(r).log(), (r) => r.isZero() ? -1 / 0 : r.isNeg() ? i.complex(r.toNumber()).log() : r.ln(), (r) => r.isZero() ? NaN : r.log()) : e.ln() }, Log: { description: "Log(z, b = 10) = Logarithm of base b", wikidata: "Q11197", complexity: 4100, broadcastable: !0, signature: "(number, base: number?) -> number", sgn: ([e, t]) => {
          if (!t) return Ki(e);
          if (t.is(1) || t.isReal == !1) return "unsigned";
          if (t.isGreater(1)) return Ki(e);
          if (t.isLess(1)) return ps(Ki(e));
        }, evaluate: (e, { numericApproximation: t, engine: i }) => {
          var n;
          if (!t) return ((n = e[0]) == null ? void 0 : n.ln(e[1] ?? 10)) ?? void 0;
          let r = i;
          return e[1] === void 0 ? de(e[0], (a) => a === 0 ? -1 / 0 : a >= 0 ? Math.log10(a) : r.complex(a).log().div(Math.LN10), (a) => a.isZero() ? -1 / 0 : a.isNeg() ? r.complex(a.toNumber()).log().div(Math.LN10) : te.log10(a), (a) => a.isZero() ? NaN : a.log().div(Math.LN10)) : Si(e[0], e[1], (a, s) => Math.log(a) / Math.log(s), (a, s) => a.log(s), (a, s) => a.log().div(typeof s == "number" ? Math.log(s) : s.log()));
        } }, Lb: { description: "Base-2 Logarithm", wikidata: "Q581168", complexity: 4100, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => Ki(e), canonical: ([e], { engine: t }) => t._fn("Log", [e, t.number(2)]) }, Lg: { description: "Base-10 Logarithm", wikidata: "Q966582", complexity: 4100, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => Ki(e), canonical: ([e], { engine: t }) => t._fn("Log", [e]) }, Mod: { description: "Modulo", wikidata: "Q1799665", complexity: 2500, broadcastable: !0, signature: "(number, number) -> number", sgn: (e) => {
          var i;
          let t = e[1];
          if (!(t === void 0 || t.isReal == !1)) {
            if (t.is(0)) return "unsigned";
            if (e[0].isNumberLiteral && t.isNumberLiteral) return ((i = Si(e[0], t, (r, n) => (r % n + n) % n, (r, n) => r.modulo(n))) == null ? void 0 : i.sgn) ?? void 0;
          }
        }, evaluate: ([e, t]) => Si(e, t, (i, r) => (i % r + r) % r, (i, r) => i.modulo(r)) }, Multiply: { wikidata: "Q40276", associative: !0, commutative: !0, idempotent: !0, complexity: 2100, broadcastable: !0, lazy: !0, signature: "(number*) -> number", type: (e) => e.length === 0 ? "finite_integer" : e.length === 1 ? e[0].type : e.some((t) => t.isNaN) ? "number" : e.some((t) => t.isFinite === !1) ? "non_finite_number" : e.every((t) => t.isInteger) ? "finite_integer" : e.every((t) => t.isReal) ? "finite_real" : e.every((t) => t.isRational) ? "finite_rational" : "finite_number", sgn: (e) => {
          if (!e.some((t) => t.sgn === void 0 || t.isReal === !1)) {
            if (e.some((t) => t.is(0))) return e.every((t) => t.isFinite) ? "zero" : e.some((t) => t.isFinite === !1) ? "unsigned" : void 0;
            if (!(e.some((t) => t.isFinite === !1 || t.isFinite === void 0) && e.some((t) => {
              t.sgn;
            }))) {
              if (e.every((t) => t.isPositive || t.isNegative)) {
                let t = 0;
                return e.forEach((i) => {
                  i.isNegative && t++;
                }), t % 2 === 0 ? "positive" : "negative";
              }
              if (e.every((t) => t.isNonPositive || t.isNonNegative)) {
                let t = 0;
                return e.forEach((i) => {
                  i.isNonPositive && t++;
                }), t % 2 === 0 ? "non-positive" : "non-negative";
              }
              if (e.every((t) => t.sgn === "not-zero" || t.sgn === "positive" || t.sgn === "negative")) return "not-zero";
            }
          }
        }, evaluate: (e, { numericApproximation: t }) => t ? Mm(...e) : st(...e.map((i) => i.evaluate())) }, Negate: { description: "Additive Inverse", wikidata: "Q715358", complexity: 2e3, broadcastable: !0, signature: "(number) -> number", type: ([e]) => e.type, sgn: ([e]) => ps(e.sgn), canonical: (e, { engine: t }) => (e = ct(t, e), e.length === 0 ? t.error("missing") : e[0].neg()), evaluate: ([e]) => e.neg() }, PlusMinus: { description: "Plus or Minus", wikidata: "Q120812", complexity: 1200, signature: "(value, value) -> tuple", canonical: (e, { engine: t }) => (e = ct(t, e, 2), e.length === 0 ? t.error("missing") : t._fn("PlusMinus", [e[0], e[1].abs()])), type: ([e, t]) => K(`tuple<${e.type}, ${t.type}>`), evaluate: ([e, t], { engine: i }) => i.tuple(e.add(t.neg()), e.add(t)) }, Power: { wikidata: "Q33456", broadcastable: !0, complexity: 3500, signature: "(number, number) -> number", type: ([e, t]) => e.isNaN || t.isNaN ? "number" : t.isFinite ? e.isInteger && t.isInteger ? "finite_integer" : e.isRational && t.isInteger ? "finite_rational" : e.isReal && t.isReal ? "finite_real" : "finite_number" : "non_finite_number", canonical: (e, { engine: t }) => {
          if (e = ct(t, e, 2), e.length !== 2) return t._fn("Power", e);
          let [i, r] = e;
          return Zi(i, r);
        }, sgn: ([e, t]) => {
          let i = e.sgn, r = t.sgn;
          if (!(e.isReal === !1 || t.isReal === !1 || e.isNaN || t.isNaN || i === void 0 || r === void 0)) {
            if (e.is(0)) return t.isNonPositive ? "unsigned" : t.isPositive ? "zero" : void 0;
            if (e.is(0) && t.is(0)) return "unsigned";
            if (e.isNonNegative || t.numerator.isOdd && t.denominator.isOdd) return e.sgn;
            if (t.numerator.isEven && t.denominator.isOdd) {
              if (e.isReal) {
                let n = e.sgn;
                return n === "positive" || n === "not-zero" || n === "negative" ? "positive" : "non-negative";
              }
              return e.type.matches("complex") ? "negative" : e.is(0) ? void 0 : "not-zero";
            }
            if (t.isRational === !1 || t.numerator.isOdd && t.denominator.isEven && e.isNonPositive) return "unsigned";
          }
        }, evaluate: ([e, t], { numericApproximation: i }) => Ye(e, t, { numericApproximation: i ?? !1 }) }, Rational: { complexity: 2400, signature: "(number, integer?) -> rational", sgn: ([e]) => e.sgn, canonical: (e, { engine: t }) => {
          let i = t;
          return e = Me(e), e.length === 0 ? i._fn("Rational", [i.error("missing")]) : e.length === 1 ? i._fn("Rational", [Ze(i, e[0], "real")]) : (e = cs(i, e, ["integer", "integer"]), e.length !== 2 || !e[0].isValid || !e[1].isValid ? i._fn("Rational", e) : e[0].div(e[1]));
        }, evaluate: (e, { numericApproximation: t, engine: i }) => {
          let r = i;
          if (e.length === 1) {
            let s = e[0].N();
            return s.numericValue === null || s.im !== 0 ? void 0 : r.number(Ch(s.re));
          }
          if (t) return Si(e[0], e[1], (s, o) => s / o, (s, o) => s.div(o), (s, o) => s.div(o));
          let [n, a] = [we(e[0]), we(e[1])];
          if (n !== null && a !== null) return r.number([n, a]);
        } }, Root: { complexity: 3200, broadcastable: !0, signature: "(number, number) -> number", type: ([e, t]) => e.isNaN || t.isNaN ? "number" : e.isFinite === !1 || t.isFinite === !1 ? "non_finite_number" : t.is(0) ? "finite_integer" : t.is(1) ? e.type : e.isReal && t.isReal && e.isPositive === !0 ? "finite_real" : "finite_number", sgn: ([e, t]) => {
          if (e.isReal === !1 || t.isReal === !1) return "unsigned";
          if (e.is(0)) {
            if (t.isNonPositive) return "unsigned";
            if (t.isPositive) return "zero";
          }
          if (e.isPositive === !0) return "positive";
          if (e.isNonNegative === !0) return "non-negative";
          if (t.isOdd === !0 || t.numerator.isOdd && t.denominator.isOdd) return e.sgn;
          if (e.isNegative && t.isOdd === !1) return "unsigned";
        }, canonical: (e, { engine: t }) => {
          e = ct(t, e, 2);
          let [i, r] = e;
          return Nr(i, r);
        }, evaluate: ([e, t], { numericApproximation: i }) => qa(e, t, { numericApproximation: i }) }, Round: { complexity: 1250, broadcastable: !0, signature: "(number) -> integer", type: ([e]) => e.isNaN ? "number" : e.isFinite === !1 || e.isReal === !1 ? "non_finite_number" : "finite_integer", sgn: ([e]) => {
          if (e.isNaN) return "unsigned";
          if (e.isNumberLiteral) return e.im >= 0.5 || e.im <= -0.5 ? "unsigned" : fs(Math.round(e.re));
          if (e.isGreaterEqual(0.5)) return "positive";
          if (e.isLessEqual(-0.5)) return "negative";
          if (e.isLess(0.5) && e.isGreater(-0.5)) return "zero";
          if (e.isNonNegative) return "non-negative";
          if (e.isNonPositive) return "non-positive";
        }, evaluate: ([e]) => de(e, Math.round, (t) => t.round(), (t) => t.round(0)) }, Sign: { complexity: 1200, broadcastable: !0, signature: "(number) -> integer", sgn: ([e]) => e.sgn, evaluate: ([e], { engine: t }) => {
          if (e.is(0)) return t.Zero;
          if (e.isPositive) return t.One;
          if (e.isNegative) return t.NegativeOne;
        } }, Sqrt: { description: "Square Root", wikidata: "Q134237", complexity: 3e3, broadcastable: !0, signature: "(number) -> number", type: ([e]) => e.isNaN ? "number" : e.isFinite === !1 ? "non_finite_number" : e.isReal ? e.isNegative ? "complex" : "finite_real" : "finite_number", sgn: ([e]) => {
          if (e.isPositive) return "positive";
          if (e.isNegative) return "unsigned";
          if (e.isNonNegative) return "non-negative";
          if (e.sgn === "not-zero") return "not-zero";
        }, evaluate: ([e], { numericApproximation: t, engine: i }) => {
          if (!t) return e.sqrt();
          let [r, n] = e.toNumericValue();
          return n.is(1) ? i.number(r.sqrt().N()) : i.number(r.sqrt().N()).mul(n);
        } }, Square: { wikidata: "Q3075175", complexity: 3100, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => {
          if (e.is(0)) return "zero";
          if (e.isReal) {
            let t = e.sgn;
            return t === "not-zero" || t === "positive" || t === "negative" ? "positive" : "non-negative";
          }
          if (e.type.matches("complex")) return "negative";
          if (e.isReal == !1 || e.isNaN) return "unsigned";
        }, canonical: (e, { engine: t }) => {
          let i = t;
          return e = Me(e), e.length !== 1 ? i._fn("Square", e) : i._fn("Power", [e[0], i.number(2)]).canonical;
        } }, Subtract: { wikidata: "Q40754", complexity: 1350, broadcastable: !0, signature: "(number+) -> number", canonical: (e, { engine: t }) => {
          if (e = ct(t, e), e.length === 0) return t.error("missing");
          let i = e[0], r = e.slice(1);
          return Jt(t, [i, ...r.map((n) => n.neg())]);
        } } }, { ImaginaryUnit: { type: "imaginary", isConstant: !0, holdUntil: "never", wikidata: "Q193796", value: (e) => e.I }, i: { type: "imaginary", isConstant: !0, holdUntil: "never", value: (e) => e.I }, ExponentialE: { type: "finite_real", wikidata: "Q82435", isConstant: !0, holdUntil: "N", value: (e) => e.number(Le(e) ? e._BIGNUM_ONE.exp() : Math.exp(1)) }, e: { type: "finite_real", isConstant: !0, holdUntil: "never", value: "ExponentialE" }, ComplexInfinity: { type: "complex", isConstant: !0, holdUntil: "never", value: (e) => e.ComplexInfinity }, PositiveInfinity: { type: "non_finite_number", isConstant: !0, holdUntil: "never", value: 1 / 0 }, NegativeInfinity: { type: "non_finite_number", isConstant: !0, holdUntil: "never", value: -1 / 0 }, NaN: { type: "number", isConstant: !0, holdUntil: "never", value: (e) => e.NaN }, ContinuationPlaceholder: { description: "This symbol indicates that some elements in a collection have been omitted, for example in a long list of numbers, or in an infinite set", type: "unknown", isConstant: !0 }, MachineEpsilon: { type: "finite_real", holdUntil: "N", isConstant: !0, value: { num: Number.EPSILON.toString() } }, Half: { type: "finite_rational", isConstant: !0, holdUntil: "never", value: ["Rational", 1, 2] }, GoldenRatio: { type: "finite_real", wikidata: "Q41690", isConstant: !0, holdUntil: "N", value: ["Divide", ["Add", 1, ["Sqrt", 5]], 2] }, CatalanConstant: { type: "finite_real", wikidata: "Q855282", isConstant: !0, holdUntil: "N", value: { num: `0.91596559417721901505460351493238411077414937428167
                  21342664981196217630197762547694793565129261151062
                  48574422619196199579035898803325859059431594737481
                  15840699533202877331946051903872747816408786590902
                  47064841521630002287276409423882599577415088163974
                  70252482011560707644883807873370489900864775113225
                  99713434074854075532307685653357680958352602193823
                  23950800720680355761048235733942319149829836189977
                  06903640418086217941101917532743149978233976105512
                  24779530324875371878665828082360570225594194818097
                  53509711315712615804242723636439850017382875977976
                  53068370092980873887495610893659771940968726844441
                  66804621624339864838916280448281506273022742073884
                  31172218272190472255870531908685735423498539498309
                  91911596738846450861515249962423704374517773723517
                  75440708538464401321748392999947572446199754961975
                  87064007474870701490937678873045869979860644874974
                  64387206238513712392736304998503539223928787979063
                  36440323547845358519277777872709060830319943013323
                  16712476158709792455479119092126201854803963934243
                  ` } }, EulerGamma: { type: "finite_real", wikidata: "Q273023", holdUntil: "N", isConstant: !0, value: { num: `0.57721566490153286060651209008240243104215933593992359880576723488486772677766
          467093694706329174674951463144724980708248096050401448654283622417399764492353
          625350033374293733773767394279259525824709491600873520394816567085323315177661
          152862119950150798479374508570574002992135478614669402960432542151905877553526
          733139925401296742051375413954911168510280798423487758720503843109399736137255
          306088933126760017247953783675927135157722610273492913940798430103417771778088
          154957066107501016191663340152278935867965497252036212879226555953669628176388
          792726801324310104765059637039473949576389065729679296010090151251959509222435
          014093498712282479497471956469763185066761290638110518241974448678363808617494
          551698927923018773910729457815543160050021828440960537724342032854783670151773
          943987003023703395183286900015581939880427074115422278197165230110735658339673` } } }, { PreIncrement: { signature: "(number) -> number" }, PreDecrement: { signature: "(number) -> number" } }, { IsPrime: { description: "`IsPrime(n)` returns `True` if `n` is a prime number", wikidata: "Q49008", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = hs(e);
          if (i !== void 0) return t.symbol(i ? "True" : "False");
        } }, IsComposite: { description: "`IsComposite(n)` returns `True` if `n` is not a prime number", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", canonical: (e, { engine: t }) => t.box(["Not", ["IsPrime", ...e]]) }, IsOdd: { description: "`IsOdd(n)` returns `True` if `n` is an odd number", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", evaluate: (e, { engine: t }) => {
          let i = !1, r = e.every((n) => {
            if (n.im !== 0) return !1;
            let a = Bi(n);
            if (a !== null) return a % BigInt(2) !== BigInt(0);
            let s = n.re;
            return Number.isInteger(s) ? s % 2 !== 0 : (i = !0, !1);
          });
          if (!i) return t.symbol(r ? "True" : "False");
        } }, IsEven: { description: "Even Number", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", canonical: (e, { engine: t }) => t.box(["Not", ["IsOdd", ...e]]) } }, { GCD: { description: "Greatest Common Divisor", complexity: 1200, broadcastable: !1, signature: "(any*) -> integer", sgn: () => "positive", evaluate: (e) => mu(e, "GCD") }, LCM: { description: "Least Common Multiple", complexity: 1200, broadcastable: !1, signature: "(any*) -> integer", sgn: () => "positive", evaluate: (e) => mu(e, "LCM") }, Numerator: { description: "Numerator of an expression", complexity: 1200, broadcastable: !0, lazy: !0, signature: "(number) -> number | nothing", canonical: (e, { engine: t }) => {
          if (e.length === 0) return t.Nothing;
          let i = e[0];
          return i.operator === "Rational" || i.operator === "Divide" ? i.op1 : t._fn("Numerator", Ht(t, e));
        }, sgn: ([e]) => e.sgn, evaluate: (e, { engine: t }) => {
          let i = t;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return r.operator === "Rational" || r.operator === "Divide" ? r.op1.evaluate() : r.numerator;
        } }, Denominator: { description: "Denominator of an expression", complexity: 1200, broadcastable: !0, lazy: !0, signature: "(number) -> number | nothing", canonical: (e, { engine: t }) => {
          if (e.length === 0) return t.Nothing;
          let i = e[0];
          if (i.operator === "Rational" || i.operator === "Divide") return i.op2;
          let r = ui(i);
          return r !== void 0 ? t.number(r[1]) : t._fn("Denominator", Ht(t, e));
        }, sgn: () => "positive", evaluate: (e, { engine: t }) => {
          let i = t;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return r.operator === "Rational" || r.operator === "Divide" ? r.op2.evaluate() : r.denominator;
        } }, NumeratorDenominator: { description: "Sequence of Numerator and Denominator of an expression", complexity: 1200, broadcastable: !0, lazy: !0, signature: "(number) -> tuple<number, number> | nothing", canonical: (e, { engine: t }) => {
          if (e.length === 0) return t.Nothing;
          let i = e[0];
          if (i.operator === "Rational" || i.operator === "Divide") return t.tuple(...i.ops);
          let r = ui(i.evaluate());
          return r !== void 0 ? t.tuple(t.number(r[0]), t.number(r[1])) : t._fn("NumeratorDenominator", e.map((n) => n.evaluate()));
        }, evaluate: (e, { engine: t }) => {
          let i = t;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return r.operator === "Rational" || r.operator === "Divide" ? i.tuple(...r.ops) : i.tuple(...r.numeratorDenominator);
        } } }, { Max: { description: "Maximum of two or more numbers", complexity: 1200, broadcastable: !1, signature: "(value*) -> number | list", sgn: (e) => {
          if (e.some((t) => t.isReal == !1 || t.isNaN)) return "unsigned";
          if (!e.some((t) => t.isReal == !1 || t.isNaN !== !1)) {
            if (e.some((t) => t.isPositive)) return "positive";
            if (e.every((t) => t.isNonPositive)) return e.some((t) => t.is(0)) ? "zero" : "non-positive";
            if (e.some((t) => t.isNonNegative)) return "non-negative";
            if (e.every((t) => t.isNegative)) return "negative";
            if (e.some((t) => !t.is(0))) return "not-zero";
          }
        }, evaluate: (e, { engine: t }) => Pn(t, e, "Max") }, Min: { description: "Minimum of two or more numbers", complexity: 1200, broadcastable: !1, signature: "(value+) -> number | list", sgn: (e) => {
          if (e.some((t) => t.isReal == !1 || t.isNaN)) return "unsigned";
          if (!e.some((t) => t.isReal == !1 || t.isNaN !== !1)) {
            if (e.some((t) => t.isNegative)) return "negative";
            if (e.every((t) => t.isNonNegative)) return e.some((t) => t.is(0)) ? "zero" : "non-negative";
            if (e.some((t) => t.isNonPositive)) return "non-positive";
            if (e.every((t) => t.isPositive)) return "positive";
          }
        }, evaluate: (e, { engine: t }) => Pn(t, e, "Min") }, Supremum: { description: "Like Max, but defined for open sets", complexity: 1200, broadcastable: !1, signature: "(value*) -> number | list", evaluate: (e, { engine: t }) => Pn(t, e, "Supremum") }, Infimum: { description: "Like Min, but defined for open sets", complexity: 1200, broadcastable: !1, signature: "(value*) -> number | list", evaluate: (e, { engine: t }) => Pn(t, e, "Infimum") }, Product: { description: "`Product(f, a, b)` computes the product of `f` from `a` to `b`", wikidata: "Q901718", complexity: 1e3, broadcastable: !1, scoped: !0, lazy: !0, signature: "((number+) -> number, (tuple<integer>|tuple<integer, integer>)+) -> number", canonical: ([e, ...t], { scope: i }) => $l("Product", e, t, i), evaluate: (e, t) => {
          let i = (n, a) => (a = a.evaluate(t), a.isNumberLiteral ? n.mul(a.numericValue) : null), r = xn(Nn(e[0], e.slice(1), i, t.engine._numericValue(1)), t.engine._timeRemaining);
          return t.engine.number(r ?? NaN);
        }, evaluateAsync: async (e, t) => {
          let i = (n, a) => (a = a.evaluate(t), a.isNumberLiteral ? n.mul(a.numericValue) : null), r = await vn(Nn(e[0], e.slice(1), i, t.engine._numericValue(1)), t.engine._timeRemaining, t.signal);
          return t.engine.number(r ?? NaN);
        } }, Sum: { description: "`Sum(f, [a, b])` computes the sum of `f` from `a` to `b`", wikidata: "Q218005", complexity: 1e3, broadcastable: !1, scoped: !0, lazy: !0, signature: "((number) -> number, bounds:tuple+) -> number", canonical: ([e, ...t], { scope: i }) => $l("Sum", e, t, i), evaluate: ([e, ...t], { engine: i }) => i.number(xn(Nn(e, t, (r, n) => (n = n.evaluate(), n.isNumberLiteral ? r.add(n.numericValue) : null), i._numericValue(0)), i._timeRemaining)), evaluateAsync: async (e, { engine: t, signal: i }) => t.number(await vn(Nn(e[0], e.slice(1), (r, n) => (n = n.evaluate(), n.isNumberLiteral ? r.add(n.numericValue) : null), t._numericValue(0)), t._timeRemaining, i)) } }];
        function Rm(e) {
          let t = e.engine, i = e.numericValue;
          if (i !== null) return typeof i == "number" ? t.number(Math.abs(i)) : t.number(i.abs());
          if (e.isNonNegative) return e;
          if (e.isNegative) return e.neg();
        }
        function hu(e, t) {
          let i = e.engine, r = t === "Max" || t === "Supremum";
          if (e.operator === "Interval") {
            let n = r ? e.op2 : e.op1;
            return !n.isNumber || n.numericValue === null ? [void 0, [e]] : [n, []];
          }
          if (e.operator === "Range") if (r) {
            let n = bt(e), a = Oh(n);
            return [i.number(Math.max(n[0], a)), []];
          } else return [i.number(bt(e)[0]), []];
          if (e.operator === "Linspace") return e.nops === 1 ? e = r ? e.op1 : i.One : r ? e = e.op2 : e = e.op1, [e, []];
          if (e.isCollection) {
            let n, a = [];
            for (let s of e.each()) {
              let [o, l] = hu(s, t);
              o && (n ? (r && o.isGreater(n) || !r && o.isLess(n)) && (n = o) : n = o), a.push(...l);
            }
            return [n, a];
          }
          return !e.isNumber || e.numericValue === null ? [void 0, [e]] : [e, []];
        }
        function Pn(e, t, i) {
          let r = i === "Max" || i === "Supremum";
          if (t = Me(t), t.length === 0) return r ? e.NegativeInfinity : e.PositiveInfinity;
          let n, a = [];
          for (let s of t) {
            let [o, l] = hu(s, i);
            o && (n ? (r && o.isGreater(n) || !r && o.isLess(n)) && (n = o) : n = o), a.push(...l);
          }
          return a.length > 0 ? e.box(n ? [i, n, ...a] : [i, ...a]) : n ?? (r ? e.NegativeInfinity : e.PositiveInfinity);
        }
        function mu(e, t) {
          let i = e[0].engine, r = t === "LCM" ? Nm : Yl, n = [];
          if (Le(i)) {
            let a = null;
            for (let s of e) if (a === null) a = yl(s), (a === null || !a.isInteger()) && n.push(s);
            else {
              let o = yl(s);
              o && o.isInteger() ? a = r(a, o) : n.push(s);
            }
            return n.length === 0 ? a === null ? i.One : i.number(a) : a === null ? i._fn(t, n) : i._fn(t, [i.number(a), ...n]);
          }
          for (let a of e) a.isInteger && n.push(a);
          return n.length === 0 ? i.One : i._fn(t, n);
        }
        function hs(e) {
          if (!e.isInteger || e.isNegative || e.numericValue === null) return;
          let t = Q(e);
          if (t !== null) return wo(t);
          let i = Bi(e);
          if (i !== null) return rp(i);
        }
        var Vm = { Sin: ["Cos", "_"], Cos: ["Negate", ["Sin", "_"]], Tan: ["Power", ["Sec", "_"], 2], Sec: ["Multiply", ["Tan", "_"], ["Sec", "_"]], Csc: ["Multiply", ["Negate", ["Cot", "_"]], ["Csc", "_"]], Cot: ["Negate", ["Power", ["Csc", "_"], 2]], Arcsin: ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]], Arccos: ["Negate", ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]]], Arctan: ["Power", ["Add", 1, ["Power", "_", 2]], -1], Arcsec: ["Multiply", ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]], ["Negate", ["Power", "_", 2]]], Arccsc: ["Multiply", ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]], ["Negate", ["Power", "_", 2]]], Arccot: ["Negate", ["Power", ["Add", 1, ["Power", "_", 2]], -1]], Sinh: ["Cosh", "_"], Cosh: ["Sinh", "_"], Tanh: ["Power", ["Sech", "_"], 2], Sech: ["Multiply", ["Tanh", "_"], "Sech"], Csch: ["Multiply", ["Coth", "_"], "Csch"], Coth: ["Negate", ["Power", ["Csch", "_"], 2]], Arcsinh: ["Power", ["Add", ["Power", "_", 2], 1], ["Negate", "Half"]], Arccosh: ["Power", ["Subtract", ["Power", "_", 2], 1], ["Negate", "Half"]], Arctanh: ["Power", ["Subtract", 1, ["Power", "_", 2]], -1], Arcsech: ["Negate", ["Power", ["Multiply", "2", "Subtract", ["Power", "_", 2]], ["Negate", "Half"]]], Arccsch: ["Negate", ["Power", ["Multiply", "2", "Add", ["Power", "_", 2]], ["Negate", "Half"]]], Arccoth: ["Negate", ["Power", ["Subtract", 1, ["Power", "_", 2]], -1]], Ln: ["Divide", 1, "_"], Log: ["Power", ["Multiply", "_", ["Ln", "10"]], -1], Sqrt: ["Multiply", ["Power", "_", ["Negate", "Half"]], "Half"], Abs: ["Which", ["Equal", "_", 0], NaN, ["Less", "_", 0], -1, ["Greater", "_", 0], 1, "True", ["D", ["Abs", "_"], "_"]], Erf: ["Multiply", ["Divide", "2", ["Sqrt", "Pi"]], ["Exp", ["Negate", ["Square", "_"]]]], Gamma: ["Multiply", ["Gamma", "_"], ["Digamma", "_"]], Digamma: ["Add", ["Multiply", ["Digamma", "_"], ["Gamma", "_"]], ["Multiply", ["Power", "_", -1], ["Gamma", "_"]]], Zeta: ["Multiply", ["Multiply", -1, ["Zeta", "_"]], ["Digamma", "_"]], PolyGamma: ["Add", ["Multiply", ["PolyGamma", "_"], ["Gamma", "_"]], ["Multiply", ["Power", "_", -1], ["Gamma", "_"]]], Beta: ["Multiply", ["Add", ["Multiply", ["Beta", "_"], ["Digamma", "_"]], ["Multiply", ["Power", "_", -1], ["Beta", "_"]]], ["Beta", "_"]], Erfc: ["Multiply", ["Negate", ["Erfc", "_"]], ["Exp", ["Negate", ["Power", "_", 2]]], ["Power", "_", -1]], LambertW: ["Multiply", ["Power", "_", -1], ["Multiply", ["Add", "_", ["LambertW", "_"]], ["Add", ["LambertW", "_"], 1]]], AiryAi: ["Multiply", ["AiryAi", "_"], ["AiryBi", "_"]], AiryBi: ["Multiply", ["AiryAi", "_"], ["AiryBi", "_"]], BesselJ: ["Multiply", ["BesselJ", "_"], ["BesselY", "_"]], BesselY: ["Multiply", ["BesselJ", "_"], ["BesselY", "_"]], BesselI: ["Multiply", ["BesselI", "_"], ["BesselK", "_"]], BesselK: ["Multiply", ["BesselI", "_"], ["BesselK", "_"]], FresnelS: ["Multiply", ["FresnelS", "_"], ["FresnelC", "_"]], FresnelC: ["Multiply", ["FresnelS", "_"], ["FresnelC", "_"]], Erfi: ["Multiply", ["Erfi", "_"], ["Erf", "_"]] };
        function Bm(e, t) {
          var a;
          if (t === 0) return e;
          let i = e.engine, r = "_";
          e.symbol && e.operatorDefinition && (e = ki(i.symbol(e.symbol), [i.symbol("_")])), e.operator === "Function" && (r = ((a = e.ops[1]) == null ? void 0 : a.symbol) ?? "_", e = e.ops[0]);
          let n = e;
          for (; t-- > 0 && n; ) n = xt(n, r);
          return n;
        }
        function xt(e, t) {
          let i = e.engine;
          if (e.string) return;
          if (e.isNumberLiteral) return e.engine.Zero;
          if (e.symbol === t) return e.engine.One;
          if (e.symbol) return e.engine.Zero;
          if (!e.operator) return;
          if (e.operator === "Negate") {
            let s = xt(e.op1, t);
            return s ? s.neg() : i._fn("D", [e.op1, i.symbol(t)]).neg();
          }
          if (e.operator === "Add") {
            let s = e.ops.map((o) => xt(o, t));
            return s.some((o) => o === void 0) ? void 0 : qe(...s).evaluate();
          }
          if (e.operator === "Multiply") {
            let s = e.ops.map((o, l) => {
              let u = e.ops.slice();
              u.splice(l, 1);
              let c = st(...u);
              return (xt(o, t) ?? i._fn("D", [o, i.symbol(t)])).mul(c);
            });
            return s.some((o) => o === void 0) ? void 0 : qe(...s).evaluate();
          }
          if (e.operator === "Power") {
            let [s, o] = e.ops;
            if (s.symbol === t) return o.mul(s.pow(o.add(i.NegativeOne))).evaluate();
            let l = s, u = o, c = xt(l, t) ?? i._fn("D", [l, i.symbol(t)]), f = (xt(u, t) ?? i._fn("D", [u, i.symbol(t)])).mul(l.ln()), p = u.mul(c).div(l);
            return e.mul(f.add(p)).evaluate();
          }
          if (e.operator === "Divide") {
            let [s, o] = e.ops, l = xt(s, t) ?? i._fn("D", [s, i.symbol(t)]), u = xt(o, t) ?? i._fn("D", [o, i.symbol(t)]);
            return l.mul(o).sub(u.mul(s)).div(o.pow(2)).evaluate();
          }
          let r = Vm[e.operator];
          if (!r) {
            if (e.nops > 1) return;
            let s = i._fn("Derivative", [i.symbol(e.operator), i.One]);
            if (!s.isValid) return;
            let o = e.ops[0], l = xt(o, t) ?? i._fn("D", [o, i.symbol(t)]);
            return l.isValid ? i._fn("Apply", [s, o]).mul(l) : void 0;
          }
          if (e.nops > 1) return i._fn("D", [e, i.symbol(t)]);
          let n = e.ops[0], a = xt(n, t) ?? i._fn("D", [n, i.symbol(t)]);
          return ki(i.box(r), [n]).mul(a);
        }
        var gu = { boolean: (e) => e.type.matches("boolean"), string: (e) => e.string !== null, number: (e) => e.isNumberLiteral, symbol: (e) => e.symbol !== null, expression: (e) => !0, numeric: (e) => {
          let [t, i] = e.toNumericValue();
          return i.is(1);
        }, integer: (e) => e.isInteger, rational: (e) => e.isRational, irrational: (e) => e.isRational === !1, real: (e) => e.isReal, notreal: (e) => !e.isReal, complex: (e) => e.type.matches("complex"), imaginary: (e) => e.type.matches("imaginary"), positive: (e) => e.isPositive, negative: (e) => e.isNegative, nonnegative: (e) => e.isNonNegative, nonpositive: (e) => e.isNonPositive, even: (e) => e.isEven, odd: (e) => e.isOdd, prime: (e) => hs(e) === !0, composite: (e) => hs(e) === !1, notzero: (e) => e.is(0) === !1, notone: (e) => e.is(1) === !1, finite: (e) => e.isFinite, infinite: (e) => e.isFinite === !1, constant: (e) => {
          var t;
          return ((t = e.valueDefinition) == null ? void 0 : t.isConstant) ?? !1;
        }, variable: (e) => {
          var t;
          return !(((t = e.valueDefinition) == null ? void 0 : t.isConstant) ?? !0);
        }, function: (e) => e.operatorDefinition !== void 0, relation: (e) => wi(e.operator), equation: (e) => e.operator === "Equal", inequality: (e) => Li(e.operator), collection: (e) => e.isCollection, list: (e) => e.operator === "List", set: (e) => e.operator === "Set", tuple: (e) => e.operator === "Tuple" || e.operator === "Single" || e.operator === "Pair" || e.operator === "Triple", single: (e) => e.operator === "Single", pair: (e) => e.operator === "Pair", triple: (e) => e.operator === "Triple", scalar: (e) => e.rank === 0, tensor: (e) => e.rank > 0, vector: (e) => e.rank === 1, matrix: (e) => e.rank === 2, unit: (e) => e.operator === "Unit", dimension: (e) => e.operator === "Dimension", angle: (e) => e.operator === "Angle", polynomial: (e) => e.unknowns.length === 1 };
        function Zm(e, t) {
          for (let i of t) if (gu[i](e) !== !0) return !1;
          return !0;
        }
        function Gm(e) {
          let t = /\\[a-zA-Z]+|[{}]|[\d]+|[+\-*/^_=()><,.;]|[a-zA-Z]/g, i = e.match(t);
          return i ? i.filter((r) => !/^[ \f\n\r\t\v\xA0\u2028\u2029]+$/.test(r)) : [];
        }
        function jm(e) {
          let t = e.peek, i = null;
          if (t === "\\mathrm") e.nextToken(), i = e.parseStringGroup();
          else if (/^[a-z]$/.test(t)) for (i = e.nextToken(); /^[a-z]$/.test(e.peek); ) i += e.nextToken();
          else {
            let r = { ">0": "positive", "\\gt0": "positive", "<0": "negative", "\\lt0": "negative", ">=0": "nonnegative", "\\geq0": "nonnegative", "<=0": "nonpositive", "\\leq0": "nonpositive", "!=0": "notzero", "\\neq0": "notzero", "\\neq1": "notone", "!=1": "notone", "\\in\\R": "real", "\\in\\mathbb{R}": "real", "\\in\\C": "complex", "\\in\\mathbb{C}": "complex", "\\in\\Q": "rational", "\\in\\mathbb{Q}": "rational", "\\in\\Z^+": "integer,positive", "\\in\\Z^-": "intger,negative", "\\in\\Z^*": "nonzero", "\\in\\R^+": "positive", "\\in\\R^-": "negative", "\\in\\R^*": "real,nonzero", "\\in\\Z": "integer", "\\in\\mathbb{Z}": "integer", "\\in\\N": "integer,nonnegative", "\\in\\mathbb{N}": "integer,nonnegative", "\\in\\N^*": "integer,positive", "\\in\\N_0": "integer,nonnegative", "\\in\\R\\backslash\\Q": "irrational" };
            for (let n in r) if (e.matchAll(Gm(n))) {
              i = r[n];
              break;
            }
          }
          if (!i) return null;
          if (!Object.keys(gu).includes(i)) throw new Error(`Unexpected condition "${i}" in a rule`);
          return i;
        }
        function du(e) {
          let t = [];
          do {
            let i = jm(e);
            if (!i) break;
            t.push(i);
          } while (e.match(","));
          return t.join(",");
        }
        function ms(e) {
          let t = null;
          if (e.match(":")) t = du(e);
          else if (e.matchAll(["_", "<{>"]) && (t = du(e), !e.match("<}>"))) return null;
          return t;
        }
        function yu(e, t, i) {
          if (!(t === void 0 || typeof t == "function")) {
            if (typeof t == "string") {
              let r = e.parse(t, { canonical: (i == null ? void 0 : i.canonical) ?? !1 });
              return r = r.map((n) => n.symbol && n.symbol.length === 1 ? e.symbol("_" + n.symbol) : n, { canonical: !1 }), r;
            }
            return e.box(t, { canonical: (i == null ? void 0 : i.canonical) ?? !1 });
          }
        }
        function Um(e, t, i) {
          let r = (g) => ({ kind: "symbol", latexTrigger: g, parse: (x, _) => {
            a[g] || (a[g] = `_${g}`);
            let E = ms(x);
            return E !== null && (s[g] ? s[g] += "," + E : s[g] = E), a[g];
          } }), n = e.latexDictionary, a = {}, s = {};
          e.latexDictionary = [...n, { kind: "prefix", precedence: 100, latexTrigger: "...", parse: (g, x) => {
            let _ = g.nextToken();
            if (!"abcfghjklmnopqrstuvwxyz".includes(_)) return null;
            let E = "__";
            if (g.match("?") && (E = "___"), a[_] && a[_] !== `${E}${_}`) throw new Error(`Duplicate wildcard "${_}"`);
            a[_] || (a[_] = `${E}${_}`);
            let q = ms(g);
            return q === null ? null : (s[_] ? s[_] += "," + q : s[_] = q, `${E}${_}`);
          } }, ..."abcfghjklmnopqrstuvwxyz".split("").map(r), { kind: "infix", precedence: 100, latexTrigger: "->", parse: (g, x, _) => {
            let E = g.parseExpression({ ..._, minPrec: 20 });
            if (E === null) return null;
            let q = null;
            if (g.match(";")) {
              let P = !1, M = g.index;
              do {
                g.skipSpace();
                let Ge = g.nextToken();
                if (a[Ge]) {
                  let St = ms(g);
                  if (St === null || !St) {
                    P = !0, g.index = M;
                    break;
                  }
                  s[Ge] ? s[Ge] += "," + St : s[Ge] = St;
                }
              } while (!P && !g.atEnd);
              q = g.parseExpression(_);
            }
            let R = [];
            for (let P in s) {
              let M = s[P].split(",");
              M.length !== 0 && (M.length === 1 ? R.push(["Condition", a[P], M[0]]) : R.push(["Condition", a[P], ["And", ...M]]));
            }
            let F;
            return q && R.length > 0 ? F = ["And", q, ...R] : q ? F = q : R.length === 1 ? F = R[0] : R.length > 1 && (F = ["And", ...R]), F ? ["Rule", x, E, F] : ["Rule", x, E];
          } }];
          let o = (i == null ? void 0 : i.canonical) ?? !1, l = e.parse(t);
          if (e.latexDictionary = n, !l.isValid || l.operator !== "Rule") throw new Error(`Invalid rule "${t}"
|   ${Ln(l).toString()}
|   A rule should be of the form:
|   <match> -> <replace>; <condition>`);
          let [u, c, f] = l.ops;
          if (o && (u = u.canonical, c = c.canonical), !vu(c, u)) throw new Error(`Invalid rule "${t}"
|   The replace expression contains wildcards not present in the match expression`);
          if (u.isSame(c)) throw new Error(`Invalid rule "${t}"
|   The match and replace expressions are the same.
|   This may be because the rule is not necessary due to canonical simplification`);
          let p;
          if (f !== void 0) {
            if (!vu(f, u)) throw new Error(`Invalid rule "${t}"
|   The condition expression contains wildcards not present in the match expression`);
            p = (g) => {
              var x;
              return ((x = f.subs(g).canonical.evaluate()) == null ? void 0 : x.symbol) === "True";
            };
          }
          return bu(e, { match: u, replace: c, condition: p, id: t }, i);
        }
        function bu(e, t, i) {
          if (t == null) throw new Error("Expected a rule, not " + t);
          if (Hm(t)) return t;
          if (typeof t == "string") return Um(e, t, i);
          if (typeof t == "function") return { _tag: "boxed-rule", match: void 0, replace: t, condition: void 0, id: t.toString().replace(/\n/g, " ") };
          let { match: r, replace: n, condition: a, id: s, onMatch: o, onBeforeMatch: l } = t;
          if (n === void 0) throw new Error(`Invalid rule "${s ?? JSON.stringify(t, void 0, 4)}"
|   A rule must include at least a replace property`);
          let u;
          if (typeof a == "string") {
            let p = mr(a);
            if (p) {
              let g = e.parse(p, { canonical: (i == null ? void 0 : i.canonical) ?? !1 });
              u = (x, _) => {
                var E;
                return ((E = g.subs(x).evaluate()) == null ? void 0 : E.symbol) === "True";
              };
            }
          } else {
            if (a !== void 0 && typeof a != "function") throw new Error(`Invalid rule ${s ?? JSON.stringify(t, void 0, 4)}
|   condition is not a valid function`);
            u = a;
          }
          if (typeof r == "function") throw new Error(`Invalid rule ${s ?? JSON.stringify(t, void 0, 4)}
|   match is not a valid expression.
|   Use a replace function instead to validate and replace the expression`);
          e.pushScope();
          let c = yu(e, r, i), f = yu(e, n, i);
          if (e.popScope(), s || (typeof r == "string" ? s = r : s = JSON.stringify(r, void 0, 4), n && (s += " -> ", typeof n == "string" ? s += n : typeof n == "function" ? s += n == null ? void 0 : n.toString().replace(/\n/g, " ") : s = JSON.stringify(n, void 0, 4)), typeof a == "string" ? s += `; ${a}` : typeof a == "function" && (s += `; ${a.toString().replace(/\n/g, " ")}`)), c && !c.isValid) throw new Error(`Invalid rule ${s}
|   the match expression is not valid: ${c.toString()}`);
          if (f && !f.isValid) throw new Error(`Invalid rule ${s ?? JSON.stringify(t, void 0, 4)}
|   The replace expression is not valid: ${f == null ? void 0 : f.toString()}`);
          if (!f && typeof n != "function") throw new Error(`Invalid rule ${s ?? JSON.stringify(t, void 0, 4)}
|   The replace expression could not be parsed`);
          return { _tag: "boxed-rule", match: c, replace: f ?? n, condition: u, useVariations: t.useVariations, id: s, onMatch: o, onBeforeMatch: l };
        }
        function Fn(e, t, i) {
          if (!t) return { rules: [] };
          if (typeof t == "object" && "rules" in t) return t;
          Array.isArray(t) || (t = [t]);
          let r = [];
          for (let n of t) try {
            r.push(bu(e, n, i));
          } catch (a) {
            throw new Error(`
${a.message}
|   Skipping rule ${JSON.stringify(n, void 0, 4)}

`);
          }
          return { rules: r };
        }
        function gs(e, t, i, r) {
          let n = (r == null ? void 0 : r.canonical) ?? (t.isCanonical || t.isStructural), a = !1;
          if (t.ops && (r != null && r.recursive)) {
            let E = t.ops.map((q) => {
              let R = gs(e, q, {}, r);
              return R ? (a = !0, R.value) : q;
            });
            a && (t = t.engine.function(t.operator, E, { canonical: n }));
          }
          let { match: s, replace: o, condition: l, id: u, onMatch: c, onBeforeMatch: f } = e, p = u ?? "";
          if (n && s) {
            let E = Mr(s), q = s;
            s = s.canonical;
            let R = Mr(s);
            if (!E.every((F) => R.includes(F))) throw new Error(`
|   Invalid rule "${e.id}"
|   The canonical form of ${Ln(q).toString()} is "${Ln(s).toString()}" and it does not contain all the wildcards of the original match.
|   This could indicate that the match expression in canonical form is already simplified and this rule may not be necessary`);
          }
          let g = e.useVariations ?? (r == null ? void 0 : r.useVariations) ?? !1;
          f == null || f(e, t);
          let x = s ? t.match(s, { substitution: i, ...r, useVariations: g }) : {};
          if (x === null) return a ? { value: t, because: p } : null;
          if (typeof l == "function") {
            let E = { ...Object.fromEntries(Object.entries(x).map(([q, R]) => [q.slice(1), R])), ...x };
            try {
              if (!l(E, t.engine)) return a ? { value: t, because: p } : null;
            } catch (q) {
              return console.error(`
|   Rule "${e.id}"
|   Error while checking condition
|    ${q.message}`), null;
            }
          }
          let _ = typeof o == "function" ? o(t, x) : o.subs(x, { canonical: n });
          return _ ? (c == null || c(e, t, _), Wm(_) ? n ? { ..._, value: _.value.canonical } : _ : { value: n ? _.canonical : _, because: p }) : null;
        }
        function Ar(e, t, i) {
          if (!t) throw new Error("replace(): Expected one or more rules");
          let r = (i == null ? void 0 : i.iterationLimit) ?? 1, n = 0, a = (i == null ? void 0 : i.once) ?? !1, s;
          typeof t == "object" && "rules" in t ? s = t.rules : s = e.engine.rules(Array.isArray(t) ? t : [t]).rules;
          let o = !1, l = [];
          for (; !o && n < r; ) {
            o = !0;
            for (let u of s) try {
              let c = gs(u, e, {}, i);
              if (c !== null && c.value !== e && !c.value.isSame(e)) {
                if (a) return [c];
                if (l.some((f) => f.value.isSame(c.value))) return l;
                l.push(c), o = !1, e = c.value;
              }
            } catch (c) {
              return console.error(`
${e.toString()}
${u.id}
${c.message}`), l;
            }
            n += 1;
          }
          return l;
        }
        function Ir(e, t, i, r) {
          let n = [];
          for (let a of t.rules) {
            let s = gs(a, e, i, r);
            s !== null && !n.some((o) => o.isSame(s.value)) && n.push(s.value);
          }
          return n;
        }
        function Ln(e) {
          let t = e.symbol;
          if (t && t.startsWith("_")) return e.engine.symbol(t.slice(1));
          if (e.ops) {
            let i = e.ops.map((r) => Ln(r));
            return e.engine.function(e.operator, i, { canonical: !1 });
          }
          return e;
        }
        function Mr(e) {
          let t = [];
          return e.symbol && e.symbol.startsWith("_") && t.push(e.symbol), e.ops && e.ops.forEach((i) => t.push(...Mr(i))), t;
        }
        function vu(e, t) {
          let i = Mr(e), r = Mr(t);
          return i.every((n) => r.includes(n));
        }
        function Wm(e) {
          return e && typeof e == "object" && "because" in e && "value" in e;
        }
        function Hm(e) {
          return e && typeof e == "object" && e._tag === "boxed-rule";
        }
        function ee(e) {
          for (let [t, i] of Object.entries(e)) if (t !== "x" && t !== "_x" && i.has("_x")) return !1;
          return !0;
        }
        var Jm = [{ match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], "_n"], replace: ["Divide", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Add", "_n", 1]], ["Multiply", "_a", ["Add", "_n", 1]]], condition: (e) => ee(e) && !e._n.is(-1) }, { match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 1 / 2], replace: ["Divide", ["Multiply", 2, ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 3]], ["Multiply", 3, "_a"]], condition: (e) => ee(e) && e._a.isNumberLiteral }, { match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 1 / 3], replace: ["Divide", ["Multiply", 3, ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 4]], ["Multiply", 4, "_a"]], condition: (e) => ee(e) && e._a.isNumberLiteral }, { match: ["Power", "__a", "_x"], replace: ["Divide", ["Power", "__a", "_x"], ["Ln", ["Abs", "__a"]]], condition: (e) => ee(e) && e._x.isNumberLiteral }, { match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], -1], replace: ["Divide", ["Ln", ["Abs", ["Add", ["Multiply", "_a", "_x"], "__b"]]], "_a"], condition: ee }, { match: ["Divide", 1, ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Add", ["Multiply", "_a", "_x"], "__b"]]], "_a"], condition: ee }, { match: ["Ln", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Subtract", ["Multiply", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Ln", "_x"]], ["Subtract", ["Multiply", "_a", "_x"], "__b"]], condition: ee }, { match: ["Exp", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Exp", ["Add", ["Multiply", "_a", "_x"], "__b"]], "_a"], condition: ee }, { match: ["Power", ["Sech", ["Add", ["Multiply", "_a", "_x"], "__b"]], 2], replace: ["Divide", ["Tanh", ["Add", ["Multiply", "_a", "_x"], "__b"]], "_a"], condition: ee }, { match: ["Power", ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]], 2], replace: ["Divide", ["Add", "_x", ["Divide", ["Sin", ["Multiply", 2, "_a", "_x"]], 2]], 2], condition: ee }, { match: ["Power", ["Cos", ["Add", ["Multiply", "_a", "_x"], "__b"]], 2], replace: ["Divide", ["Add", "_x", ["Divide", ["Sin", ["Multiply", 2, "_a", "_x"]], 2]], 2], condition: ee }, { match: ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Cos", ["Add", ["Multiply", "_a", "_x"], "__b"]]], "_a"], condition: ee }, { match: ["Cos", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]], "_a"], condition: ee }, { match: ["Tan", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: ee }, { match: ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Add", ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Tan", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: ee }, { match: ["Csc", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Add", ["Csc", ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Cot", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]]], "_a"], condition: ee }, { match: ["Cot", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: ee }, { match: ["Sinh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Cosh", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: ee }, { match: ["Cosh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Sinh", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: ee }, { match: ["Tanh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Sech", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: ee }, { match: ["Sech", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Tanh", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: ee }, { match: ["Csch", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Coth", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: ee }, { match: ["Coth", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Csch", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: ee }, { match: ["Arcsinh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Add", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]], "_a"], condition: ee }, { match: ["Arccosh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]], "_a"], condition: ee }, { match: ["Arctanh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Divide", ["Add", 1, ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Subtract", 1, ["Add", ["Multiply", "_a", "_x"], "__b"]]]], ["Multiply", 2, "_a"]], condition: ee }, { match: ["Arcsech", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: ee }, { match: ["Arccsch", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Add", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: ee }, { match: ["Arccoth", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Divide", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], 1], ["Subtract", ["Add", ["Multiply", "_a", "_x"], "__b"], 1]]], ["Multiply", 2, "_a"]], condition: ee }, { match: ["Arccsch", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Add", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: ee }, { match: ["Arccoth", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: ee }, { match: ["Arctan", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Tan", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: ee }, { match: ["Arccos", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]], "_a"], condition: ee }, { match: ["Arcsin", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", 1, ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2]]]]], "_a"], condition: ee }];
        function Xi(e, t) {
          if (e.operator === "Function" || e.operator === "Block" || e.operator === "Delimiter") return Xi(e.op1, t);
          let i = e.engine;
          if (e.symbol === t) return i.box(["Divide", ["Power", e, 2], 2]);
          if (!e.has(t)) return i.box(["Multiply", e, i.symbol(t)]);
          if (e.operator === "Add") {
            let s = e.ops.map((o) => Xi(o, t));
            return qe(...s).evaluate();
          }
          if (e.operator === "Negate") return Xi(e.op1, t).neg();
          if (e.operator === "Multiply") {
            let s = e.ops.map((o, l) => {
              let u = e.ops.slice();
              u.splice(l, 1);
              let c = st(...u);
              return Xi(o, t).mul(c);
            });
            return qe(...s).evaluate();
          }
          if (e.operator === "Divide") {
            if (!e.op2.has(t)) {
              let s = Xi(e.op1, t);
              return e.engine.box(["Divide", s, e.op2]);
            }
            return xu(e, t);
          }
          let r = i.rules(Jm), n = (rs(e) ?? e).subs({ [t]: "_x" }, { canonical: !0 }), a = Ir(n, r, { _x: i.symbol("_x") }, { useVariations: !0, canonical: !0 });
          return a && a[0] ? a[0].subs({ _x: t }) : xu(e, t);
        }
        function xu(e, t) {
          let i = e.engine;
          return i.function("Integrate", [e, i.symbol(t, { canonical: !1 })]);
        }
        var Qm = [{ Derivative: { broadcastable: !1, lazy: !0, signature: "(function, order:number?) -> function", canonical: (e, { engine: t }) => {
          var n;
          let i = He(e[0].canonical);
          if (!i) return null;
          if (!e[1]) return t._fn("Derivative", [i]);
          let r = Ze(t, (n = e[1]) == null ? void 0 : n.canonical, "number");
          return t._fn("Derivative", [i, r]);
        }, evaluate: (e) => {
          var r;
          let t = e[0].evaluate(), i = Math.floor((r = e[1]) == null ? void 0 : r.N().re);
          return Bm(t, isNaN(i) ? 1 : i);
        } }, D: { broadcastable: !1, scoped: !0, lazy: !0, signature: "(expression, variable:symbol, variables:symbol+) -> expression", canonical: (e, { engine: t, scope: i }) => {
          let r = dn(t, e);
          return r ? t._fn("D", [r, ...e.slice(1)], { scope: i }) : null;
        }, evaluate: (e, { engine: t }) => {
          let i = e[0].canonical;
          i = i.evaluate();
          let r = e.slice(1);
          r.length === 0 && (i = void 0);
          for (let n of r) {
            if (!n.symbol) {
              i = void 0;
              break;
            }
            if (i && i.operator === "Function" && (i = i.op1), i = xt(i, n.symbol), i === void 0) break;
          }
          return i = i == null ? void 0 : i.canonical, (i == null ? void 0 : i.operator) === "D" ? i : i == null ? void 0 : i.evaluate();
        } }, ND: { broadcastable: !1, lazy: !0, signature: "(function, at:number) -> number", canonical: (e, { engine: t }) => {
          var n;
          let i = He(e[0]);
          if (!i) return null;
          let r = Ze(t, (n = e[1]) == null ? void 0 : n.canonical, "number");
          return t._fn("ND", [i, r]);
        }, evaluate: ([e, t], { engine: i }) => {
          let r = t.N().re;
          if (!isNaN(r)) return i.number(cp(e.compile(), r));
        } }, Integrate: { wikidata: "Q80091", broadcastable: !1, lazy: !0, signature: "(function, limits+) -> number", canonical: (e, { engine: t }) => {
          if (!e[0]) return null;
          let i = He(e[0]);
          if (!i) return null;
          let r = Hh(e.slice(1), { engine: t });
          return t._fn("Integrate", [i, ...r]);
        }, evaluate: (e, { engine: t, numericApproximation: i }) => {
          var s, o;
          if (i) {
            let l = e[0], u = e[1], [c, f] = [u.op2.N().re, u.op3.N().re];
            if (isNaN(c) || isNaN(f)) return;
            let p = l.compile(), g = _n(p, c, f, p.isCompiled ? 1e7 : 1e4);
            return t.box(["PlusMinus", t.number(g.estimate), t.number(g.error)]);
          }
          let r = e[0], n = ((o = (s = r.ops) == null ? void 0 : s.slice(1)) == null ? void 0 : o.map((l) => l.symbol)) ?? [], a = e.slice(1);
          if (a.length !== 0) {
            for (let l = a.length - 1; l >= 0; l--) {
              let [u, c, f] = a[l].ops, p = u.symbol;
              (!p || p === "Nothing") && l < n.length && (p = n[l]), p || (p = "x");
              let g = Xi(r, p);
              if (g.operator !== "Integrate") {
                let x = g;
                if (c.symbol === "Nothing" && f.symbol === "Nothing") r = x;
                else {
                  let _ = t.box(["Function", g, p]);
                  r = t.box(["EvaluateAt", _, c, f]);
                }
              } else if (c.symbol === "Nothing" && f.symbol === "Nothing") r = g;
              else {
                let x = t.box(["Function", g, p]);
                r = t.box(["EvaluateAt", x, c, f]);
              }
            }
            return r.operator !== "Integrate" ? r.evaluate({ numericApproximation: i }) : r;
          }
        } }, NIntegrate: { broadcastable: !1, lazy: !0, signature: "(function, limits:(tuple|symbol)?) -> number", canonical: (e, { engine: t }) => {
          let [i, r, n] = e, a = He(i);
          return !a || !r || !n ? null : t._fn("NIntegrate", [a, r.canonical, n.canonical]);
        }, evaluate: ([e, t, i], { engine: r }) => {
          let [n, a] = [t.N().re, i.N().re];
          if (isNaN(n) || isNaN(a)) return;
          let s = e.compile();
          return r.number(_n(s, n, a, s.isCompiled ? 1e7 : 1e4).estimate);
        } }, Limits: { description: "Limits of a function", complexity: 5e3, broadcastable: !1, lazy: !0, signature: "(index:symbol, lower:number, upper:number) -> tuple", canonical: (e, { engine: t }) => Ei(e, { engine: t }) ?? null } }, { Limit: { description: "Limit of a function", complexity: 5e3, broadcastable: !1, lazy: !0, signature: "(function, point:number, direction:number?) -> number", canonical: ([e, t, i], { engine: r }) => {
          let n = He(e);
          return !n || !t ? null : i === void 0 ? r._fn("Limit", [n, t.canonical]) : r._fn("Limit", [n, t.canonical, i.canonical]);
        }, evaluate: ([e, t, i], { engine: r, numericApproximation: n }) => {
          if (n) {
            let a = t.N().re;
            if (Number.isNaN(a)) return;
            let s = e.compile();
            return r.number(Pi(s, a, i ? i.re : 1));
          }
        } }, NLimit: { description: "Numerical approximation of the limit of a function", complexity: 5e3, broadcastable: !1, lazy: !0, signature: "(function, point:number, direction:number?) -> number", canonical: ([e, t, i], { engine: r }) => {
          let n = He(e);
          return !n || !t ? null : i === void 0 ? r._fn("NLimit", [n, t.canonical]) : r._fn("NLimit", [n, t.canonical, i.canonical]);
        }, evaluate: ([e, t, i], { engine: r }) => {
          let n = t.N().re;
          if (Number.isNaN(n)) return;
          let a = e.compile();
          return r.number(Pi(a, n, i ? i.re : 1));
        } } }], Ym = [{ Block: { lazy: !0, scoped: !0, signature: "(unknown*) -> unknown", type: (e) => e.length === 0 ? "nothing" : e[e.length - 1].type, canonical: eg, evaluate: Xm }, Condition: { lazy: !0, signature: "(value, symbol) -> boolean", evaluate: ([e, t], { engine: i }) => {
          let r = [];
          return t.symbol ? r = [t.symbol] : t.operator === "And" && (r = t.ops.map((n) => n.symbol ?? "")), Zm(e, r) ? i.True : i.False;
        } }, If: { lazy: !0, signature: "(expression, expression, expression) -> any", type: ([e, t, i]) => Qe(t.type.type, i.type.type), canonical: ([e, t, i], { engine: r }) => r._fn("If", [e.canonical, t.canonical, i.canonical]), evaluate: ([e, t, i], { engine: r }) => {
          let n = e.evaluate().symbol;
          if (n === "True") return (t == null ? void 0 : t.evaluate()) ?? r.Nothing;
          if (n === "False") return (i == null ? void 0 : i.evaluate()) ?? r.Nothing;
          throw new Error(`Condition must evaluate to "True" or "False". ${Pt(e)}`);
        } }, Loop: { lazy: !0, signature: "(body:expression, collection:expression) -> any", type: ([e]) => e.type, evaluate: ([e, t], { engine: i }) => xn(Nu(e, t, i), i._timeRemaining), evaluateAsync: async ([e, t], { engine: i, signal: r }) => vn(Nu(e, t, i), i._timeRemaining, r) }, Which: { lazy: !0, signature: "(expression+) -> unknown", type: (e) => e.length % 2 !== 0 ? "nothing" : Qe(...e.filter((t, i) => i % 2 === 1).map((t) => t.type.type)), canonical: (e, t) => e.length % 2 !== 0 ? t.engine.Nothing : t.engine._fn("Which", e.map((i) => i.canonical)), evaluate: (e, t) => Km(e, t) }, FixedPoint: { lazy: !0, signature: "(any) -> unknown" } }];
        function Km(e, t) {
          let i = 0;
          for (; i < e.length - 1; ) {
            let r = e[i].evaluate().symbol;
            if (r === "True") return e[i + 1] ? e[i + 1].evaluate(t) : t.engine.symbol("Undefined");
            if (r !== "False") throw new Error(`Condition must evaluate to "True" or "False". ${Pt(e[i])}`);
            i += 2;
          }
          return t.engine.symbol("Undefined");
        }
        function Xm(e, { engine: t }) {
          if (e.length === 0) return t.Nothing;
          let i;
          for (let r of e) {
            let n = r.operator;
            if (n === "Return") {
              i = r.op1.evaluate();
              break;
            }
            if (n === "Break" || n === "Continue") {
              i = t.box([n, r.op1.evaluate()]);
              break;
            }
            i = r.evaluate();
          }
          return i ?? t.Nothing;
        }
        function eg(e, t) {
          let { engine: i, scope: r } = t;
          return e.length === 0 ? null : i._fn("Block", i._inScope(r, () => e.map((n) => n.canonical)), { scope: r });
        }
        function* Nu(e, t, i) {
          if (e ?? (e = i.Nothing), e.symbol === "Nothing") return e;
          if (t != null && t.isCollection) {
            let n, a = _e(e), s = 0;
            for (let o of t.each()) {
              if (n = a([o]) ?? i.Nothing, n.operator === "Break") return n.op1;
              if (n.operator === "Return") return n;
              if (s += 1, s % 1e3 === 0 && (yield n), s > i.iterationLimit) throw new ci({ cause: "iteration-limit-exceeded" });
            }
            return n;
          }
          let r = 0;
          for (; ; ) {
            let n = e.evaluate();
            if (n.operator === "Break") return n.op1;
            if (n.operator === "Return") return n;
            if (r += 1, r % 1e3 === 0 && (yield n), r > i.iterationLimit) throw new ci({ cause: "iteration-limit-exceeded" });
          }
        }
        var tg = [{ Choose: { complexity: 1200, signature: "(n:number, m:number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re, r = e[1].re;
          if (!(!Number.isFinite(i) || !Number.isFinite(r))) return i < 0 || r < 0 || r > i ? t.NaN : t.number(tu(i, r));
        } } }, { Fibonacci: { description: "Compute the nth Fibonacci number.", wikidata: "Q47577", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null) return;
          if (i < 0n) return t.function("Negate", ["Fibonacci", t.number(-i)]);
          if (i === 0n) return t.Zero;
          if (i === 1n) return t.One;
          let r = 0n, n = 1n;
          for (let a = 2n; a <= i; a++) {
            let s = r + n;
            r = n, n = s;
          }
          return t.number(n);
        } }, Binomial: { description: "Compute the binomial coefficient C(n, k) = n! / (k! (n-k)!).", wikidata: "Q209875", signature: "(integer, integer) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = Ce(e), n = Ce(t);
          if (r === null || n === null) return;
          if (n < 0n || n > r) return i.number(0);
          if (n === 0n || n === r) return i.number(1);
          let a = 1n;
          for (let s = 1n; s <= n; s++) a *= r - (n - s), a /= s;
          return i.number(a);
        } }, CartesianProduct: { description: "Return the Cartesian product of input sets.", wikidata: "Q173740", signature: "(set+) -> set", collection: { contains: (e, t) => {
          let i = e.ops;
          return !t.isCollection || t.ops.length !== i.length ? !1 : i.every((r, n) => r.xcontains(t.ops[n]) ?? !1);
        }, count: (e) => {
          let t = e.ops.map((i) => i.xsize);
          return t.includes(1 / 0) ? 1 / 0 : t.reduce((i, r) => i * r, 1);
        }, iterator: ig } }, PowerSet: { description: "Return the power set of a set (set of all subsets).", wikidata: "Q205170", signature: "(set) -> set", collection: { contains: (e, t) => {
          let i = e.ops[0];
          return t.isCollection ? t.ops.every((r) => i.xcontains(r) ?? !1) : !1;
        }, count: (e) => {
          let t = e.ops[0];
          return t.isEmptyCollection ? 1 : t.isFiniteCollection === !1 ? 1 / 0 : 2 ** t.xsize;
        }, iterator: rg } }, Permutations: { description: "Return all permutations of length k (default full length) of a collection.", signature: "(collection, integer?) -> list<list>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()), n = t ? Q(t) : r.length;
          if (n === null || n < 0 || n > r.length) return;
          function* a(s, o) {
            if (s.length === n) {
              yield s;
              return;
            }
            for (let l = 0; l < o.length; l++) {
              let u = o.slice(), [c] = u.splice(l, 1);
              yield* a([...s, c], u);
            }
          }
          return i.function("List", [...a([], r)].map((s) => i.function("List", s)));
        } }, Combinations: { description: "Return all k-element combinations of a collection.", wikidata: "Q193606", signature: "(collection, integer) -> list<list>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()), n = Q(t);
          if (n === null || n < 0 || n > r.length) return;
          function* a(s, o) {
            if (o.length === n) {
              yield o;
              return;
            }
            for (let l = s; l < r.length; l++) yield* a(l + 1, [...o, r[l]]);
          }
          return i.function("List", [...a(0, [])].map((s) => i.function("List", s)));
        } }, Multinomial: { description: "Compute the multinomial coefficient for multiple integers.", wikidata: "Q20820114", signature: "(integer+) -> integer", evaluate: (e, { engine: t }) => {
          let i = e.map(Q);
          if (i.some((a) => a === null || a < 0)) return;
          let r = i.reduce((a, s) => a + (s ?? 0), 0), n = 1;
          for (let a = 1; a <= r; a++) n *= a;
          for (let a of i) for (let s = 1; s <= a; s++) n /= s;
          return t.number(n);
        } }, Subfactorial: { description: "Compute the number of derangements (subfactorial) of n items.", wikidata: "Q2361661", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Q(e);
          if (i === null || i < 0) return;
          let r = 1;
          for (let n = 1; n <= i; n++) r = Math.round(r * n * (1 - 1 / n));
          return t.number(r);
        } }, BellNumber: { description: "Compute the Bell number B(n), the number of partitions of a set of n elements.", wikidata: "Q816063", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Q(e);
          if (i === null || i < 0) return;
          let r = [1];
          for (let n = 1; n <= i; n++) {
            let a = 0;
            for (let s = 0; s < n; s++) a += ng(n - 1, s) * r[s];
            r[n] = a;
          }
          return t.number(r[i]);
        } } }];
        function* ig(e) {
          let t = e.ops, i = t.map((a) => [...a.each()]), r = i.map((a) => a.length);
          if (r.some((a) => a === 0)) return;
          let n = Array(t.length).fill(0);
          for (; ; ) {
            let a = n.map((o, l) => i[l][o]);
            yield e.engine._fn("Tuple", a);
            let s = n.length - 1;
            for (; s >= 0 && (n[s]++, !(n[s] < r[s])); ) n[s] = 0, s--;
            if (s < 0) break;
          }
        }
        function* rg(e) {
          let t = [...e.ops[0].each()], i = t.length, r = e.engine, n = 1 << i;
          for (let a = 0; a < n; a++) {
            let s = [];
            for (let o = 0; o < i; o++) (a & 1 << o) !== 0 && s.push(t[o]);
            yield s.length === 0 ? r.symbol("EmptySet") : r._fn("Set", s);
          }
        }
        function ng(e, t) {
          if (t < 0 || t > e) return 0;
          if (t === 0 || t === e) return 1;
          let i = 1;
          for (let r = 1; r <= t; r++) i *= e - (t - r), i /= r;
          return i;
        }
        var ag = [{ Real: { broadcastable: !0, complexity: 1200, signature: "(number) -> real", sgn: ([e]) => {
          let t = e.re;
          if (!isNaN(t)) return t === 0 ? "zero" : t > 0 ? "positive" : "negative";
        }, evaluate: (e, { engine: t }) => {
          let i = e[0].numericValue;
          if (i !== null) return typeof i == "number" ? e[0] : t.number(i.bignumRe ?? i.re);
        } }, Imaginary: { broadcastable: !0, complexity: 1200, signature: "(number) -> real", sgn: ([e]) => {
          let t = e.im;
          if (!isNaN(t)) return t === 0 ? "zero" : t > 0 ? "positive" : "negative";
        }, evaluate: (e, { engine: t }) => {
          let i = e[0].numericValue;
          if (i !== null) return typeof i == "number" ? t.Zero : t.number(i.im);
        } }, Argument: { broadcastable: !0, complexity: 1200, signature: "(number) -> real", evaluate: (e, { engine: t }) => {
          let i = e[0].numericValue;
          if (i !== null) return typeof i == "number" ? i >= 0 ? t.Zero : t.Pi : i.im === 0 ? i.re >= 0 ? t.Zero : t.Pi : t.function("ArcTan2", [i.im, i.re]).evaluate();
        } }, AbsArg: { broadcastable: !0, complexity: 1200, signature: "(number) -> tuple<real, real>", evaluate: (e, { engine: t }) => {
          if (e[0].numericValue !== null) return t.tuple(t.function("Abs", e).evaluate(), t.function("Argument", e).evaluate());
        } }, Conjugate: { broadcastable: !0, complexity: 1200, signature: "(number) -> number", type: ([e]) => e.type, sgn: ([e]) => e.sgn, evaluate: (e, { engine: t }) => {
          let i = e[0].numericValue;
          if (i !== null) return typeof i == "number" || i.im === 0 ? e[0] : t.number(t.complex(i.re, -i.im));
        } }, ComplexRoots: { broadcastable: !0, complexity: 1200, signature: "(number, number) -> list<number>", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (isNaN(i)) return;
          let r = e[1].re;
          if (!Number.isInteger(r) || r <= 0) return;
          let n = [], a = e[0].im ?? 0, s = Math.atan2(a, i), o = Math.sqrt(i * i + a * a);
          for (let l = 0; l < r; l++) {
            let u = (s + 2 * Math.PI * l) / r, c = Math.pow(o, 1 / r);
            n.push([c * Math.cos(u), c * Math.sin(u)]);
          }
          return t.function("List", n.map((l) => t.number(l[1] !== 0 ? t.complex(l[0], l[1]) : l[0])));
        } } }];
        function _u(e, { engine: t }) {
          if (e.length === 0) return null;
          let i = e[0];
          if (e.length === 1) return i.canonical;
          if (e.length === 2) {
            let r = ku(i);
            if (!Number.isNaN(r)) {
              let a = e[1];
              if (a.operator === "Divide" || a.operator === "Rational") {
                let [s, o] = [a.op1.canonical.re, a.op2.canonical.re];
                if (s > 0 && s <= 1e3 && o > 1 && o <= 1e3 && Number.isInteger(s) && Number.isInteger(o)) {
                  let l = a.canonical;
                  return r < 0 && (l = l.neg()), t._fn("Add", [i.canonical, l]);
                }
              }
            }
            let n = e[1];
            if (!Number.isNaN(r) && os(n)) return t.number(t.complex(0, r));
            if (i.symbol && n.operator === "Delimiter") {
              if (n.nops === 0) {
                let s = t.lookupDefinition(i.symbol);
                return s ? Te(s) ? t.box([i.symbol]) : s.value.type.isUnknown ? (i.infer("function"), t.box([i.symbol])) : s.value.type.matches("function") ? t.box([i.symbol]) : t.typeError("function", s.value.type, i) : (t.declare(i.symbol, "function"), t.box([i.symbol]));
              }
              let a = n.op1.operator === "Sequence" ? n.op1.ops : [n.op1];
              if (a = Me(a), !t.lookupDefinition(i.symbol)) return t.declare(i.symbol, "function"), t.function(i.symbol, a);
            }
            if (i.symbol && n.operator === "Delimiter" && (n.op2.string === "[,]" || n.op2.string === "[;]")) {
              let a = n.op1.operator === "Sequence" ? n.op1.ops : [n.op1];
              return t.function("At", [i, ...a]);
            }
          }
          return e = wu(e), e = Me(e), e.every((r) => r.isValid && (r.type.isUnknown || r.type.matches("number") || r.isIndexedCollection && !r.string)) ? t._fn("Multiply", e) : t._fn("Tuple", e);
        }
        function wu(e) {
          let t = [];
          for (let i of e) i.operator === "InvisibleOperator" ? t.push(...wu(i.ops)) : t.push(i);
          return t;
        }
        function ku(e) {
          if (e.isNumberLiteral) {
            let t = e.re;
            if (Number.isInteger(t)) return t;
          }
          if (e.operator === "Negate") {
            let t = ku(e.op1);
            if (!Number.isNaN(t)) return -t;
          }
          return Number.NaN;
        }
        function $r(e, t, i) {
          if (t === !1) return e;
          if (t === !0) return e.engine._inScope(i, () => e.canonical);
          typeof t == "string" && (t = [t]), e = Au(e);
          for (let r of t) switch (r) {
            case "InvisibleOperator":
              e = ys(e);
              break;
            case "Number":
              e = Su(e);
              break;
            case "Multiply":
              e = Tu(e);
              break;
            case "Add":
              e = Eu(e);
              break;
            case "Power":
              e = zn(e);
              break;
            case "Divide":
              e = Iu(e);
              break;
            case "Flatten":
              e = ds(e);
              break;
            case "Order":
              e = kl(e, { recursive: !0 });
              break;
            default:
              throw Error("Invalid canonical form");
          }
          return e;
        }
        function ds(e) {
          if (!e.operator || !e.ops || e.nops === 0) return e;
          if (e.operator === "Delimiter") return ds(e.op1);
          let t = e.engine, i = e.operator === "Add" || e.operator === "Multiply";
          if (!i) {
            let r = t.lookupDefinition(e.operator);
            Te(r) && r.operator.associative && (i = !0);
          }
          return i ? t.function(e.operator, Oi(e.ops.map(ds), e.operator)) : e;
        }
        function ys(e) {
          return e.ops ? e.operator === "InvisibleOperator" ? _u(e.ops.map(ys), { engine: e.engine }) ?? e : e.engine._fn(e.operator, e.ops.map(ys)) : e;
        }
        function Su(e) {
          if (e.isNumberLiteral) return e.canonical;
          if (os(e)) return e.engine.I;
          if (!e.isFunctionExpression) return e;
          let { engine: t } = e, i = e.ops.map(Su), { operator: r } = e;
          if ((r === "Divide" || r === "Rational") && i.length === 2) {
            let n = Bi(i[0]);
            if (n !== null) {
              let a = Bi(i[1]);
              if (a !== null) return t.number([n, a]);
            }
            return r = "Divide", t._fn("Divide", i, { canonical: !1 });
          }
          if (r === "Complex") {
            if (i.length === 1) {
              let n = i[0];
              return n.isNumberLiteral ? t.number(t.complex(0, n.re)) : t._fn("Multiply", [n, t.I], { canonical: !1 });
            }
            if (i.length === 2) {
              let n = i[0].re, a = i[1].re;
              return a !== null && n !== null && !isNaN(a) && !isNaN(n) ? a === 0 && n === 0 ? t.Zero : a !== 0 ? t.number(t._numericValue({ re: n, im: a })) : i[0] : t._fn("Add", [i[0], t._fn("Multiply", [i[1], t.I], { canonical: !1 })], { canonical: !1 });
            }
            throw new Error("Expected one or two arguments with `Complex` expression");
          }
          if (r === "Negate" && i.length === 1) {
            let n = i[0], { numericValue: a } = n;
            if (a !== null) return t.number(typeof a == "number" ? -a : a.neg());
            if (os(n)) return t.number(t.complex(0, -1));
          }
          return i.every((n, a) => n === e.ops[a]) ? e : t._fn(r, i, { canonical: !1 });
        }
        function Tu(e) {
          if (!e.ops) return e;
          let t = e.ops.map(Tu);
          return e.operator === "Multiply" ? Xe(e.engine, t.map((i) => i.canonical)) : e.operator === "Negate" ? Xe(e.engine, [t[0], e.engine.NegativeOne]) : e;
        }
        function Eu(e) {
          if (!e.ops) return e;
          let t = e.ops.map(Eu);
          return e.operator === "Add" ? Jt(e.engine, t) : e.operator === "Subtract" ? Jt(e.engine, [t[0], t[1].neg()]) : e.engine._fn(e.operator, t);
        }
        function zn(e) {
          if (!e.ops) return e;
          let t = e.ops.map((i) => zn(i));
          return e.operator === "Power" ? Zi(t[0], t[1]) : e.engine._fn(e.operator, t, { canonical: !1 });
        }
        function Au(e) {
          return e.symbol !== null ? e.canonical : e.isFunctionExpression ? e.engine._fn(e.operator, e.ops.map(Au), { canonical: !1 }) : e;
        }
        function Iu(e) {
          return e.operator === "Divide" ? pi(zn(e.op1), zn(e.op2)) : e.ops ? e.engine._fn(e.operator, e.ops.map(Iu)) : e;
        }
        function Cr(e) {
          return e[Math.floor(Math.random() * e.length)];
        }
        function Mu(e, t) {
          if (e === "Add" || e === "Multiply") {
            let i = [], r = 1 + Math.floor(Math.random() * 12);
            for (; r > 0; ) i.push(Kt(t + 1)), r -= 1;
            return [e, ...i];
          }
          return e === "Divide" || e === "Power" ? [e, Kt(t + 1), Kt(t + 1)] : e === "Root" ? [e, Kt(t + 1), Kt(10)] : e === "trig" ? sg() : [e, Kt(t + 1)];
        }
        function sg() {
          return [Cr(["Cos", "Sin", "Tan", "Sinh", "Arccos", "Arcsinh"]), Cr(["Pi", "-1", "0", "1", ["Divide", "Pi", -5], ["Multiply", -2, ["Divide", "Pi", 11]], ["Multiply", "Half", "Pi"], ["Multiply", 5, "Pi"], ["Multiply", 12, "Pi"], ["Divide", "Pi", 5], ["Divide", "Pi", 9], ["Multiply", 5, ["Divide", "Pi", 9]], ["Multiply", 2, ["Divide", "Pi", 11]], ["Multiply", 2, ["Divide", "Pi", 3]]])];
        }
        function Kt(e) {
          if (e ?? (e = 1), e === 1) {
            let t = Cr([["Sqrt", ["Multiply", 6, ["Sum", ["Divide", 1, ["Power", "n", 2]], ["Triple", ["Hold", "n"], 1, "PositiveInfinity"]]]], "Add", "Add", "Add", "Add", "Add", "Multiply", "Multiply", "Multiply", "Multiply", "Divide", "Divide", "Divide", "Root", "Sqrt", "Subtract", "Negate", "trig"]);
            return typeof t == "string" ? Mu(t, 1) : t;
          }
          if (e === 2) {
            let t = Math.random();
            if (t > 0.75) return Kt(1);
            if (t > 0.5) return Kt(3);
            let i = Cr(["Multiply", "Multiply", "Add", "Power", "trig", "Ln", "Exp"]);
            return Mu(i, 2);
          }
          return Cr([-12345e-9, -2, -2, -2, -3, -5, -6, -12, -1654e-60, 0, 0, 12345e-8, 1654e-60, 1, 2, 2, 2, 2, 3, 3, 5, 5, 6, 6, 1234.5678, 5678.1234, 10, 15, 18, 30, 60, 1234e54, "123456789.12345678912345e200", "987654321.12345678912345", ["Rational", -6, 10], ["Rational", -12, 15], ["Rational", -15, 12], ["Rational", 3, 5], ["Rational", 12, 15], ["Rational", 15, 12], "ExponentialE", ["Sqrt", 3], ["Sqrt", 5], ["Sqrt", 15], ["Sqrt", 25], ["Complex", -1.1, 1.1], ["Complex", 4, 5], "x", "x", "x", "x", ["Add", "x", 1], ["Divide", "x", 3], ["Square", "x"], ["Power", "x", 3], ["Power", "x", 4], ["Subtract", "x", 1], ["Add", "x", 1], "Pi"]);
        }
        var og = [{ Nothing: { type: "nothing" } }, { InvisibleOperator: { complexity: 9e3, lazy: !0, signature: "function", canonical: (e, { engine: t }) => {
          let i = _u(e, { engine: t });
          return i ? i.operator === "Multiply" ? Xe(t, i.ops) : i : t.Nothing;
        } }, Sequence: { lazy: !0, signature: "function", type: (e) => e.length === 0 ? "nothing" : e.length === 1 ? e[0].type : "any", canonical: (e, { engine: t }) => {
          let i = Me(e);
          return i.length === 0 ? t.Nothing : i.length === 1 ? i[0] : t._fn("Sequence", i);
        } }, Delimiter: { complexity: 9e3, lazy: !0, signature: "(any, string?) -> any", type: (e) => e.length === 0 ? "nothing" : e[0].type, canonical: (e, { engine: t }) => {
          var n;
          if (e.length === 0) return t._fn("Tuple", []);
          if (e.length > 2) return t._fn("Delimiter", Yt(t, e, 2));
          let i = e[0];
          if (i.operator === "Sequence") return t._fn("Tuple", Ht(t, i.ops));
          i = i.canonical;
          let r = (n = e[1]) == null ? void 0 : n.string;
          return !r || r.startsWith("(") && r.endsWith(")") ? i : ((r == null ? void 0 : r.length) ?? 0) > 3 ? t._fn("Delimiter", [i, t.error("invalid-delimiter", e[1].toString())]) : t._fn("Delimiter", [e[0], Ze(t, e[1], "string")]);
        }, evaluate: (e, t) => {
          let i = t.engine;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return (r.operator === "Sequence" || r.operator === "Delimiter") && (e = cl(e[0].ops)), e.length === 1 ? e[0].evaluate(t) : i._fn("Tuple", e.map((n) => n.evaluate(t)));
        } }, Error: { lazy: !0, complexity: 500, signature: "((string|expression<ErrorCode>), expression?) -> nothing", canonical: (e, { engine: t }) => t._fn("Error", e) }, ErrorCode: { complexity: 500, lazy: !0, signature: "(string, any*) -> error", canonical: (e, { engine: t }) => {
          let i = Ze(t, e[0], "string").string;
          return i === "incompatible-type" ? t._fn("ErrorCode", [t.string(i), e[1], e[2]]) : t._fn("ErrorCode", e);
        } }, Unevaluated: { description: "Prevent an expression from being evaluated", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.type, canonical: (e, { engine: t, scope: i }) => t._fn("Unevaluated", Ht(t, e, i)), evaluate: ([e], t) => e.evaluate(t) }, Hold: { description: "Hold an expression, preventing it from being canonicalized or evaluated until `ReleaseHold` is applied to it", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.symbol ? "symbol" : e.string ? "string" : e.isNumberLiteral ? e.type : e.ops ? ai(e.type.type) ?? "unknown" : "unknown", eq: (e, t) => (t.operator === "Hold" && (t = t.ops[0]), e.ops[0].isSame(t)), evaluate: ([e], { engine: t }) => t.hold(e) }, ReleaseHold: { description: "Release an expression held by `Hold`", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.operator === "Hold" ? e.op1.type : e.type, evaluate: ([e], t) => (e.operator === "Hold" && (e = e.op1), e.canonical.evaluate(t)) }, HorizontalSpacing: { signature: "(number) -> nothing", canonical: (e, { engine: t }) => e.length === 2 ? e[0].canonical : t.Nothing }, Annotated: { signature: "(expression, dictionary) -> expression", type: ([e]) => e.type, complexity: 9e3, lazy: !0, canonical: ([e, t], { engine: i }) => (e = e.canonical, t = t.canonical, !Pm(t) || t.keys.length === 0 ? e : i._fn("Annotated", [e, t])), evaluate: ([e, t], i) => e.evaluate(i) }, Text: { description: "A sequence of strings, annotated expressions and other Text expressions", signature: "(any*) -> expression" } }, { About: { description: "Return information about an expression", lazy: !0, signature: "(any) -> string", evaluate: ([e], { engine: t }) => {
          let i = [e.toString()];
          if (i.push(""), e.string) i.push("string");
          else if (e.symbol) if (e.valueDefinition) {
            let r = e.valueDefinition;
            r.isConstant && i.push("constant"), typeof r.description == "string" ? i.push(r.description) : Array.isArray(r.description) && i.push(r.description.join(`
`)), r.wikidata && i.push(`WikiData: ${r.wikidata}`), r.url && i.push(`Read More: ${r.url}`);
          } else i.push("symbol"), i.push(`value: ${e.evaluate().toString()}`);
          else e.isNumberLiteral ? i.push(e.type.toString()) : e.ops ? (i.push(e.type.toString()), i.push(e.isCanonical ? "canonical" : "non-canonical")) : i.push("Unknown expression's type");
          return t.string(i.join(`
`));
        } }, Head: { description: "Return the head of an expression, the name of the operator", lazy: !0, signature: "(any) -> symbol", canonical: (e, { engine: t }) => {
          if (e.length !== 1) return null;
          let i = e[0];
          return i.operator ? t.box(i.operator) : t._fn("Head", Ht(t, e));
        }, evaluate: (e, { engine: t }) => {
          var i;
          return t.symbol(((i = e[0]) == null ? void 0 : i.operator) ?? "Undefined");
        } }, Tail: { description: "Return the tail of an expression, the operands of the expression", lazy: !0, signature: "(any) -> collection", canonical: (e, { engine: t }) => {
          if (e.length !== 1) return null;
          let i = e[0];
          return i.ops ? t._fn("Sequence", i.ops) : t._fn("Tail", Ht(t, e));
        }, evaluate: ([e], { engine: t }) => e != null && e.ops ? t._fn("Sequence", e.ops) : t.Nothing }, Identity: { description: "Return the argument unchanged", signature: "(any) -> unknown", type: ([e]) => e.type, evaluate: ([e]) => e } }, { Apply: { description: "Apply a function to a list of arguments", signature: "(name:symbol, arguments:expression*) -> unknown", type: ([e]) => ai(e.type.type) ?? "unknown", canonical: (e, { engine: t }) => e[0].symbol ? t.function(e[0].symbol, e.slice(1)) : t._fn("Apply", e), evaluate: (e) => ki(e[0], e.slice(1)) }, Assign: { description: "Assign a value to a symbol", lazy: !0, pure: !1, signature: "(symbol, any) -> any", type: ([e, t]) => t.type, canonical: (e, { engine: t }) => {
          if (e.length !== 2) return null;
          let i = e[0];
          return i.symbol || (i = Ze(t, e[0], "symbol")), t._fn("Assign", [i, e[1].canonical]);
        }, evaluate: ([e, t], { engine: i }) => {
          let r = e.evaluate();
          if (!r.symbol) return;
          let n = t.evaluate();
          return i.assign(r.symbol, n), n;
        } }, Assume: { description: "Assume a type for a symbol", lazy: !0, pure: !1, signature: "(any) -> symbol", evaluate: (e, { engine: t }) => t.symbol(t.assume(e[0])) }, Declare: { lazy: !0, pure: !1, signature: "(symbol, type: string | symbol) -> nothing", canonical: (e, { engine: t }) => {
          let i = e[0];
          return i.symbol || (i = Ze(t, e[0], "symbol")), e.length === 1 ? t._fn("Declare", [i]) : e.length !== 2 ? null : t._fn("Declare", [i, e[1]]);
        }, evaluate: (e, { engine: t }) => {
          let i = e[0].evaluate().symbol;
          if (!i) return;
          if (!e[1]) return t.declare(i, { inferred: !0, type: "unknown" }), t.Nothing;
          let r = e[1].canonical.evaluate(), n = K(r.string ?? r.symbol ?? void 0);
          if (Kr(n)) return t.declare(i, n), t.Nothing;
        } }, Type: { lazy: !0, signature: "(any) -> string", evaluate: ([e], { engine: t }) => t.string(e.type.toString() ?? "unknown") }, Evaluate: { lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.type, canonical: (e, { engine: t }) => t._fn("Evaluate", Yt(t, e, 1)), evaluate: ([e], t) => e.evaluate(t) }, EvaluateAt: { lazy: !0, signature: "(function, lower:number, upper:number) -> number", type: ([e]) => ai(e.type.type) ?? "number", canonical: (e, { engine: t }) => {
          if (e.length === 0) return null;
          let i = He(e[0]);
          return i ? t._fn("EvaluateAt", [i, ...e.slice(1).map((r) => Ze(t, r, "value"))]) : null;
        }, evaluate: ([e, t, i], { engine: r }) => {
          if (i === void 0) {
            let s = ki(e, [t]);
            return s && s.isNumberLiteral ? s : r._fn("EvaluateAt", [e, t]);
          }
          let n = ki(e, [t]), a = ki(e, [i]);
          return n && a && n.N().isNumberLiteral && a.N().isNumberLiteral ? a.sub(n) : r._fn("EvaluateAt", [e, t, i]);
        } }, BuiltinFunction: { complexity: 9876, lazy: !0, signature: "(symbol | string) -> symbol", canonical: ([e], { engine: t }) => t.symbol(e.symbol ?? e.string ?? "Undefined") }, Function: { description: "A function literal", complexity: 9876, lazy: !0, signature: "(expression, symbol*) -> function", type: ([e, ...t]) => `(${t.map((i) => i.type.type)}) -> ${e.type.type}`, canonical: (e, { engine: t }) => dn(t, e) ?? null, evaluate: (e) => {
        } }, Rule: { lazy: !0, signature: "(match: expression, replace: expression, predicate: function?) -> expression", evaluate: ([e, t, i], { engine: r }) => {
        } }, Simplify: { lazy: !0, signature: "(any) -> expression", canonical: (e, { engine: t }) => t._fn("Simplify", Yt(t, e, 1)), evaluate: ([e]) => e.simplify() ?? void 0 }, CanonicalForm: { description: ["Return the canonical form of an expression", "Can be used to sort arguments of an expression.", 'Sorting arguments of commutative functions is a weak form of canonicalization that can be useful in some cases, for example to accept "x+1" and "1+x" while rejecting "x+1" and "2x-x+1"'], complexity: 8200, lazy: !0, signature: "(any, symbol*) -> any", canonical: (e) => {
          if (e.length === 1) return e[0].canonical;
          let t = e.slice(1).map((i) => i.symbol ?? i.string).filter((i) => i != null);
          return $r(e[0], t);
        } }, N: { description: "Numerically evaluate an expression", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.type, canonical: (e, { engine: t }) => {
          if (e.length !== 1) return t._fn("N", Yt(t, e, 1));
          let i = e[0].operator;
          return i === "N" || i === "Evaluate" ? e[0].canonical : t._fn("N", e);
        }, evaluate: ([e]) => e.N() }, Random: { description: ["Random(): Return a random number between 0 and 1", "Random(n): Return a random integer between 0 and n-1", "Random(m, n): Return a random integer between m and n-1"], pure: !1, signature: "(lower:integer?, upper:integer?) -> finite_number", type: ([e, t]) => e === void 0 && t === void 0 ? "finite_number" : "finite_integer", sgn: () => "non-negative", evaluate: (e, { engine: t }) => {
          if (e.length === 0) return t.number(Math.random());
          let [i, r] = e, n, a;
          return r === void 0 ? (n = 0, a = Math.floor(i.re - 1), isNaN(a) && (a = 0)) : (n = Math.floor(i.re), a = Math.floor(r.re), isNaN(n) && (n = 0), isNaN(a) && (a = 0)), t.number(n + Math.floor(Math.random() * (a - n)));
        } }, Signature: { lazy: !0, signature: "(symbol) -> string | nothing", evaluate: ([e], { engine: t }) => e.operatorDefinition ? t.string(e.operatorDefinition.signature.toString()) : t.Nothing }, Subscript: { lazy: !0, signature: "(collection, any) -> any", type: ([e, t], { engine: i }) => e.string && we(t) !== null ? "integer" : e.isIndexedCollection ? Ot(e.type.type) ?? "any" : e.symbol ? "symbol" : "expression", canonical: ([e, t], { engine: i }) => {
          var r;
          if (e = e.canonical, e.string) {
            let n = we(t.canonical);
            if (n !== null && n > 1 && n <= 36) {
              let [a, s] = bn(e.string, n);
              return s ? i.error(["unexpected-digit", s[0]], e.toString()) : i.number(a);
            }
            return i._fn("Baseform", [e, i.error(["invalid-base", t.toString()])]);
          }
          if (e.isIndexedCollection) return i._fn("At", [e, t.canonical]);
          if (e.symbol) {
            let n = t.string ?? t.symbol ?? ((r = we(t)) == null ? void 0 : r.toString());
            if (n) return i.symbol(e.symbol + "_" + n);
          }
          return t.operator === "Sequence" && i._fn("Subscript", [e, i._fn("List", t.ops)]), i._fn("Subscript", [e, t]);
        } }, Symbol: { complexity: 500, description: "Construct a new symbol with a name formed by concatenating the arguments", broadcastable: !0, lazy: !0, signature: "function", type: (e) => e.length === 0 ? "nothing" : "symbol", canonical: (e, { engine: t }) => e.length === 0 ? t.Nothing : t._fn("Symbol", e.map((i) => i.symbol ? i : i.canonical)), evaluate: (e, { engine: t }) => {
          e.length > 0;
          let i = e.map((r) => {
            var n;
            return r.symbol ?? r.string ?? ((n = we(r)) == null ? void 0 : n.toString()) ?? "";
          }).join("");
          return t.symbol(i);
        } }, Timing: { description: "`Timing(expr)` evaluates `expr` and return a `Pair` of the number of second elapsed for the evaluation, and the value of the evaluation", signature: "(value, repeat: integer?) -> tuple<result:value, time:number>", evaluate: (e, { engine: t }) => {
          if (e[1].symbol === "Nothing") {
            let l = globalThis.performance.now(), u = e[0].evaluate(), c = 1e3 * (globalThis.performance.now() - l);
            return t.tuple(t.number(c), u);
          }
          let i = Math.max(3, Q(e[1]) ?? 3), r = [], n;
          for (; i > 0; ) {
            let l = globalThis.performance.now();
            n = e[0].evaluate(), r.push(1e3 * (globalThis.performance.now() - l)), i -= 1;
          }
          let a = Math.max(...r), s = Math.min(...r);
          r = r.filter((l) => l > s && l < a);
          let o = r.reduce((l, u) => l + u, 0);
          return o === 0 ? t.tuple(t.number(a), n) : t.tuple(t.number(o / r.length), n);
        } } }, { Wildcard: { signature: "(symbol) -> symbol", canonical: (e, { engine: t }) => e.length !== 1 ? t.symbol("_") : t.symbol("_" + e[0].symbol) }, WildcardSequence: { signature: "(symbol) -> symbol", canonical: (e, { engine: t }) => e.length !== 1 ? t.symbol("__") : t.symbol("__" + e[0].symbol) }, WildcardOptionalSequence: { signature: "(symbol) -> symbol", canonical: (e, { engine: t }) => e.length !== 1 ? t.symbol("___") : t.symbol("___" + e[0].symbol) } }, { LatexString: { description: "Value preserving type conversion/tag indicating the string is a LaTeX string", signature: "(string) -> string", evaluate: ([e]) => e }, Latex: { description: "Serialize an expression to LaTeX", signature: "(any+) -> string", evaluate: (e, { engine: t }) => t.box(["LatexString", t.string($(e.map((i) => i.latex)))]) }, Parse: { description: "Parse a LaTeX string and evaluate to a corresponding expression", signature: "(string) -> any", evaluate: ([e], { engine: t }) => t.parse(e.string) ?? t.Nothing } }, { String: { description: "A string created by joining its arguments. The arguments are converted to their default string representation.", broadcastable: !0, signature: "(any*) -> string", evaluate: (e, { engine: t }) => e.length === 0 ? t.string("") : t.string(e.map((i) => i.toString()).join("")) }, StringFrom: { description: "Create a string by converting its arguments to a string and joining them.", broadcastable: !0, signature: "(any, format:string?) -> string", evaluate: ([e, t], { engine: i }) => {
          if (e === void 0) return i.string("");
          let r = (t == null ? void 0 : t.string) ?? "default";
          return r === "default" ? i.string(e.toString()) : r === "utf-8" ? e.isIndexedCollection ? i.string(new TextDecoder("utf-8").decode(new Uint8Array([...e.each()].map((n) => Q(n) ?? 65533)))) : i.typeError(K("indexed_collection<integer>"), e.type) : r === "utf-16" ? e.isIndexedCollection ? i.string(new TextDecoder("utf-16").decode(new Uint16Array([...e.each()].map((n) => Q(n) ?? 65533)))) : i.typeError(K("indexed_collection<integer>"), e.type) : r === "unicode-scalars" ? e.isIndexedCollection ? i.string(String.fromCodePoint(...[...e.each()].map((n) => Q(n) ?? 65533))) : i.typeError(K("indexed_collection<integer>"), e.type) : i.string(e.toString());
        } }, Utf8: { description: "A collection of utf-8 code units from a string.", signature: "(string) -> list<integer>", evaluate: ([e], { engine: t }) => {
          if (!e.string) return;
          let i = e.buffer;
          return t.function("List", Array.from(i, (r) => t.number(r)));
        } }, Utf16: { description: "A collection of utf-16 code units from a string.", signature: "(string) -> list<integer>", evaluate: ([e], { engine: t }) => {
          if (!e.string) return;
          let i = [];
          for (let r = 0; r < e.string.length; r++) {
            let n = e.string.charCodeAt(r);
            i.push(n);
          }
          return t.function("List", i.map((r) => t.number(r)));
        } }, UnicodeScalars: { description: "A collection of Unicode scalars from a string, same as utf-32", signature: "(string) -> list<integer>", evaluate: ([e], { engine: t }) => {
          if (!e.string) return;
          let i = e.unicodeScalars;
          return t.function("List", i.map((r) => t.number(r)));
        } }, GraphemeClusters: { description: "A collection of grapheme clusters from a string.", signature: "(string) -> list<string>", evaluate: ([e], { engine: t }) => {
          if (!e.string) return;
          let i = new Intl.Segmenter("en", { granularity: "grapheme" }), r = Array.from(i.segment(e.string), (n) => t.string(n.segment));
          return t.function("List", r);
        } }, BaseForm: { description: "`BaseForm(expr, base=10)`", complexity: 9e3, signature: "(number, (string|integer)?) -> string | nothing", type: ([e]) => e === void 0 ? "nothing" : e.type, evaluate: ([e]) => e }, DigitsFrom: { description: "Return an integer representation of the string `s` in base `base`.", signature: "(string, (string|integer)?) -> integer", evaluate: (e, { engine: t }) => {
          var l, u;
          let i = (l = e[0]) == null ? void 0 : l.string, r = t;
          if (!i) return r.typeError("string", (u = e[0]) == null ? void 0 : u.type, e[0]);
          if (i = i.trim(), i.startsWith("0x")) return r.number(parseInt(i.slice(2), 16));
          if (i.startsWith("0b")) return r.number(parseInt(i.slice(2), 2));
          let n = e[1] ?? r.Nothing;
          if (n.symbol === "Nothing") return r.number(Number.parseInt(i, 10));
          let a = n.re;
          if (!n.isInteger || !Number.isFinite(a) || a < 2 || a > 36) return r.error(["unexpected-base", a.toString()], n.toString());
          let [s, o] = bn(i, n.string ?? n.symbol ?? 10);
          return o ? r.error(["unexpected-digit", o[0]], o) : r.number(s);
        } }, IntegerString: { description: "`IntegerString(n, base=10)`       return a string representation of the integer `n` in base `base`.", broadcastable: !0, signature: "(integer, integer?) -> string", evaluate: (e, { engine: t }) => {
          let i = t, r = e[0];
          if (!r.isInteger) return i.typeError("integer", r.type, r);
          let n = r.re;
          if (!Number.isFinite(n)) return i.typeError("integer", r.type, r);
          let a = e[1] ?? i.Nothing;
          if (a.symbol === "Nothing") return r.bignumRe !== void 0 ? i.string(r.bignumRe.abs().toString()) : i.string(Math.abs(n).toString());
          let s = we(a);
          return s === null ? i.typeError("integer", a.type, a) : s < 2 || s > 36 ? i.error(["out-of-range", "2", "36", s.toString()], a.toString()) : i.string(Math.abs(n).toString(s));
        } } }, { RandomExpression: { signature: "() -> expression", evaluate: (e, { engine: t }) => t.box(Kt()) } }];
        function $u(e, t) {
          switch (t) {
            case "float64":
            case "float32":
            case "int32":
            case "uint8":
              return new Cu(e);
            case "complex128":
            case "complex64":
              return new ug(e);
            case "bool":
            case "expression":
              return new lg(e);
            case void 0:
              return new Cu(e);
          }
          throw new Error(`Unknown dtype ${t}`);
        }
        var Cu = class {
          constructor(e) {
            d(this, "one", 1);
            d(this, "zero", 0);
            d(this, "nan", NaN);
            this.ce = e;
          }
          cast(e, t) {
            let i = this.ce;
            switch (t) {
              case "float64":
              case "float32":
              case "int32":
              case "uint8":
                return e;
              case "complex128":
              case "complex64":
                return Array.isArray(e) ? e.map((r) => i.complex(r)) : this.ce.complex(e);
              case "bool":
                return Array.isArray(e) ? e.map((r) => r !== 0) : e !== 0;
              case "expression":
                return Array.isArray(e) ? e.map((r) => i.number(r)) : i.number(e);
            }
            throw new Error(`Cannot cast ${e} to ${t}`);
          }
          expression(e) {
            return this.ce.number(e);
          }
          isZero(e) {
            return e === 0;
          }
          isOne(e) {
            return e === 1;
          }
          equals(e, t) {
            return e === t;
          }
          add(e, t) {
            return e + t;
          }
          addn(...e) {
            return e.reduce((t, i) => t + i, 0);
          }
          neg(e) {
            return -e;
          }
          sub(e, t) {
            return e - t;
          }
          mul(e, t) {
            return e * t;
          }
          muln(...e) {
            return e.reduce((t, i) => t * i, 1);
          }
          div(e, t) {
            return e / t;
          }
          pow(e, t) {
            return e ** t;
          }
          conjugate(e) {
            return e;
          }
        }, lg = class {
          constructor(e) {
            d(this, "one");
            d(this, "zero");
            d(this, "nan");
            d(this, "ce");
            this.zero = e.Zero, this.nan = e.NaN, this.ce = e;
          }
          cast(e, t) {
            if (Array.isArray(e)) return e.map((i) => this.cast(i, t));
            switch (t) {
              case "float64":
              case "float32":
                return e.im === 0 ? e.re : void 0;
              case "int32":
                return typeof e.re == "number" ? Math.round(e.re) : void 0;
              case "uint8":
                if (typeof e.re != "number") return;
                let i = Math.round(e.re);
                return i >= 0 && i <= 255 ? i : void 0;
              case "complex128":
              case "complex64":
                let [r, n] = [e.re, e.im];
                return typeof r == "number" && typeof n == "number" ? this.ce.complex(r, n) : typeof r == "number" ? this.ce.complex(r) : void 0;
              case "bool":
                let a = e.valueOf();
                return typeof a == "boolean" ? a : void 0;
              case "expression":
                return e;
            }
            throw new Error(`Cannot cast ${e} to ${t}`);
          }
          expression(e) {
            return e;
          }
          isZero(e) {
            return e.is(0);
          }
          isOne(e) {
            return e.is(1);
          }
          equals(e, t) {
            return e.isSame(t) === !0;
          }
          add(e, t) {
            return e.add(t);
          }
          addn(...e) {
            return qe(...e);
          }
          neg(e) {
            return e.neg();
          }
          sub(e, t) {
            return e.sub(t);
          }
          mul(e, t) {
            return e.mul(t);
          }
          muln(...e) {
            return st(...e);
          }
          div(e, t) {
            return e.div(t);
          }
          pow(e, t) {
            return e.pow(t);
          }
          conjugate(e) {
            return this.ce.function("Conjugate", [e]).evaluate();
          }
        }, ug = class {
          constructor(e) {
            d(this, "one");
            d(this, "zero");
            d(this, "nan");
            d(this, "ce");
            this.ce = e, this.one = e.complex(1), this.zero = e.complex(0), this.nan = e.complex(NaN);
          }
          cast(e, t) {
            if (Array.isArray(e)) return e.map((i) => this.cast(i, t));
            switch (t) {
              case "float64":
                return e.im === 0 ? e.re : void 0;
              case "float32":
                return e.im === 0 ? e.re : void 0;
              case "int32":
                return e.im === 0 ? Math.round(e.re) : void 0;
              case "uint8":
                if (e.im !== 0) return;
                let i = Math.round(e.re);
                return i >= 0 && i <= 255 ? i : void 0;
              case "complex128":
                return e;
              case "complex64":
                return e;
              case "bool":
                return !(e.im === 0 && e.re === 0);
              case "expression":
                return this.ce.number(e);
            }
            throw new Error(`Cannot cast ${e} to ${t}`);
          }
          expression(e) {
            return this.ce.number(e);
          }
          isZero(e) {
            return e.isZero();
          }
          isOne(e) {
            return e.re === 1 && e.im === 0;
          }
          equals(e, t) {
            return e.equals(t);
          }
          add(e, t) {
            return e.add(t);
          }
          addn(...e) {
            return e.reduce((t, i) => t.add(i), this.zero);
          }
          neg(e) {
            return e.neg();
          }
          sub(e, t) {
            return e.sub(t);
          }
          mul(e, t) {
            return e.mul(t);
          }
          muln(...e) {
            return e.reduce((t, i) => t.mul(i), this.one);
          }
          div(e, t) {
            return e.div(t);
          }
          pow(e, t) {
            return e.pow(t);
          }
          conjugate(e) {
            return e.conjugate();
          }
        };
        function qu(e, t) {
          return e === void 0 ? t : e === t ? e : e === "expression" || t === "expression" ? "expression" : e === "complex128" || t === "complex128" ? "complex128" : e === "complex64" || t === "complex64" ? "complex64" : e === "float64" || t === "float64" ? "float64" : e === "float32" || t === "float32" ? "float32" : e === "int32" || t === "int32" ? "int32" : e === "uint8" || t === "uint8" ? "uint8" : e === "bool" || t === "bool" ? "bool" : "expression";
        }
        function cg(e) {
          if (e.symbol === "True" || e.symbol === "False") return "bool";
          if (e.symbol === "NaN" || e.symbol === "PositiveInfinity" || e.symbol === "NegativeInfinity") return "float64";
          if (e.symbol === "ComplexInfinity" || e.symbol === "ImaginaryUnit") return "complex128";
          if (e.isNumberLiteral) switch (e.type.type) {
            case "real":
            case "rational":
            case "finite_real":
            case "finite_rational":
            case "integer":
              return "float64";
            case "complex":
            case "finite_complex":
            case "imaginary":
              return "complex128";
            case "finite_integer": {
              let t = e.re;
              return t >= 0 && t <= 255 ? "uint8" : "int32";
            }
            default:
              return "expression";
          }
          return "expression";
        }
        var On = class yi {
          constructor(t, i) {
            d(this, "field");
            d(this, "shape");
            d(this, "rank");
            d(this, "_strides");
            this.ce = t, this.shape = i.shape, this.rank = this.shape.length, this._strides = fg(this.shape), this.field = $u(t, i.dtype);
          }
          static align(t, i) {
            if (t.dtype === i.dtype) return [t, i];
            let r = qu(t.dtype, i.dtype);
            return t.dtype === r ? [t, i.upcast(r)] : [t.upcast(r), i];
          }
          static broadcast(t, i, r) {
            if (!(r instanceof yi)) return i.map1(t, r);
            let [n, a] = yi.align(i, r), s = n.data.map((o, l) => t(o, a.data[l]));
            return Nt(n.ce, { dtype: n.dtype, shape: n.shape, data: s });
          }
          get expression() {
            let t = this.shape, i = this.rank, r = this.data, n = this._index.bind(this), a = this.field.expression.bind(this.field), s = (o) => {
              if (o.length === i - 1) {
                let l = n(o);
                return this.ce._fn("List", r.slice(l, l + t[i - 1]).map((u) => a(u)));
              } else {
                let l = [];
                for (let u = 1; u <= t[o.length]; u++) l.push(s([...o, u]));
                return this.ce._fn("List", l);
              }
            };
            return s([]);
          }
          get array() {
            let t = this.shape, i = this.rank, r = this.data;
            if (i === 1) return r;
            if (i === 2) {
              let [s, o] = t, l = new Array(s);
              for (let u = 0; u < s; u++) l[u] = r.slice(u * o, (u + 1) * o);
              return l;
            }
            let n = this._index.bind(this), a = (s) => {
              if (s.length === i - 1) {
                let o = n(s);
                return r.slice(o, o + t[i - 1]);
              } else {
                let o = [];
                for (let l = 0; l < t[s.length]; l++) o.push(a([...s, l + 1]));
                return o;
              }
            };
            return a([]);
          }
          _index(t) {
            let i = this._strides;
            return t.reduce((r, n, a) => r + (n - 1) * i[a], 0);
          }
          get isSquare() {
            let t = this.shape;
            return t.length === 2 && t[0] === t[1];
          }
          get isSymmetric() {
            if (!this.isSquare) return !1;
            let t = this.shape[0], i = this.data, r = this.field.equals.bind(this.field);
            for (let n = 0; n < t; n++) for (let a = n + 1; a < t; a++) if (!r(i[n * t + a], i[a * t + n])) return !1;
            return !0;
          }
          get isSkewSymmetric() {
            if (!this.isSquare) return !1;
            let t = this.shape[0], i = this.data, r = this.field.equals.bind(this.field), n = this.field.neg.bind(this.field);
            for (let a = 0; a < t; a++) for (let s = a + 1; s < t; s++) if (!r(i[a * t + s], n(i[s * t + a]))) return !1;
            return !0;
          }
          get isUpperTriangular() {
            if (!this.isSquare) return !1;
            let t = this.shape[0], i = this.data, r = this.field.isZero.bind(this.field);
            for (let n = 1; n < t; n++) for (let a = 0; a < n; a++) if (r(i[n * t + a])) return !1;
            return !0;
          }
          get isLowerTriangular() {
            if (!this.isSquare) return !1;
            let t = this.shape[0], i = this.data, r = this.field.isZero.bind(this.field);
            for (let n = 0; n < t - 1; n++) for (let a = n + 1; a < t; a++) if (!r(i[n * t + a])) return !1;
            return !0;
          }
          get isTriangular() {
            if (!this.isSquare) return !1;
            let t = this.shape[0], i = this.data, r = this.field.isZero.bind(this.field);
            for (let n = 0; n < t; n++) for (let a = 0; a < t; a++) if (n < a && !r(i[n * t + a]) || n > a && !r(i[n * t + a])) return !1;
            return !0;
          }
          get isDiagonal() {
            if (!this.isSquare) return !1;
            let t = this.shape[0], i = this.data, r = this.field.isZero.bind(this.field);
            for (let n = 0; n < t; n++) for (let a = 0; a < t; a++) if (n === a && !r(i[n * t + a]) || n !== a && !r(i[n * t + a])) return !1;
            return !0;
          }
          get isIdentity() {
            if (!this.isSquare) return !1;
            let [t, i] = this.shape, r = this.data, n = this.field.isOne.bind(this.field), a = this.field.isZero.bind(this.field);
            for (let s = 0; s < i; s++) for (let o = 0; o < i; o++) if (s === o && !n(r[s * i + o]) || s !== o && !a(r[s * i + o])) return !1;
            return !0;
          }
          get isZero() {
            let t = this.field.isZero.bind(this.field);
            return this.data.every((i) => t(i));
          }
          at(...t) {
            let i = this.data.length;
            return this.data[this._index(t) % i];
          }
          diagonal(t, i) {
            if (t ?? (t = 1), i ?? (i = 2), t === i || t <= 0 || t > this.shape.length || this.shape[t - 1] !== this.shape[i - 1]) return;
            let r = new Array(this.shape[t - 1]), n = this.data, a = this.shape[t - 1];
            for (let s = 0; s < a; s++) r[s] = n[s * a + s];
            return r;
          }
          trace(t, i) {
            if (this.rank !== 2) return;
            let [r, n] = this.shape;
            if (r !== n) return;
            let a = this.data, s = new Array(r);
            for (let o = 0; o < r; o++) s[o] = a[o * r + o];
            return this.field.addn(...s);
          }
          reshape(...t) {
            return Nt(this.ce, { dtype: this.dtype, shape: t, data: this.data });
          }
          slice(t) {
            if (t < 0 && (t = this.shape[0] + t + 1), this.rank === 0) return this;
            if (this.rank === 1) {
              let a = this.data[t - 1];
              return Nt(this.ce, { dtype: this.dtype, shape: [], data: [a] });
            }
            this.shape[1];
            let i = this._strides[0], r = t * i, n = r + i;
            return Nt(this.ce, { dtype: this.dtype, shape: this.shape.slice(1), data: this.data.slice(r, n) });
          }
          flatten() {
            return this.data;
          }
          upcast(t) {
            let i = this.field.cast(this.data, t);
            if (i === void 0) throw Error(`Cannot cast tensor to ${t}`);
            return Nt(this.ce, { dtype: t, shape: this.shape, data: i });
          }
          transpose(t, i, r) {
            if (this.rank !== 2) return;
            if (t ?? (t = 1), i ?? (i = 2), t === i) return this;
            if (t <= 0 || t > 2 || i <= 0 || i > 2) return;
            let [n, a] = this.shape, s = this.data;
            r && (s = s.map((c) => r(c)));
            let o = 0, l = new Array(n * a), u = a;
            for (let c = 0; c < a; c++) for (let f = 0; f < n; f++) l[o++] = s[f * u + c];
            return Nt(this.ce, { dtype: this.dtype, shape: [a, n], data: l });
          }
          conjugateTranspose(t, i) {
            let r = this.field.conjugate.bind(this.field);
            return this.transpose(t, i, r);
          }
          determinant() {
            if (this.rank !== 2) return;
            let [t, i] = this.shape;
            if (t !== i) return;
            if (t === 1) return this.data[0];
            let r = this.field.add.bind(this.field), n = this.field.mul.bind(this.field), a = this.field.neg.bind(this.field);
            if (t === 2) {
              let [_, E, q, R] = this.data;
              return r(n(_, R), a(n(E, q)));
            }
            let s = this.field.addn.bind(this.field), o = this.field.muln.bind(this.field);
            if (t === 3) {
              let [_, E, q, R, F, P, M, Ge, St] = this.data;
              return s([o(_, F, St), o(E, P, M), o(q, R, Ge), a(o(q, F, M)), a(o(E, R, St)), a(o(_, P, Ge))]);
            }
            let l = this.shape[0], u = !1, c = this.field.div.bind(this.field), f = this.field.sub.bind(this.field), p = new Array(l).fill(0).map((_, E) => E), g = [...this.data];
            for (let _ = 0; _ < l; _++) {
              let E = p[_ - 1];
              if (this.at(E, _) === 0) {
                let F;
                for (F = _ + 1; F < l; F++) if (this.at(p[F], _) !== 0) {
                  E = p[F], p[F - 1] = p[_ - 1], p[_ - 1] = E, u = !u;
                  break;
                }
                if (F === l) return this.at(E, _);
              }
              let q = this.at(E, _), R = _ === 0 ? 1 : this.at(p[_ - 2], _ - 2);
              for (let F = _ + 1; F < l; F++) {
                let P = p[F - 1];
                for (let M = _ + 1; M < l; M++) g[P][M] = c(f(n(g[P][M], q), n(g[P][_], g[E][M])), R);
              }
            }
            let x = g[p[l - 1]][l - 1];
            return u ? this.field.neg(x) : x;
          }
          inverse() {
            if (this.rank !== 2) return;
            let [t, i] = this.shape;
            if (t !== i) return;
            if (t === 2) {
              let [p, g, x, _] = this.data, E = this.determinant();
              if (E === void 0 || this.field.isZero(E)) return;
              let q = this.field.div.bind(this.field), R = this.field.neg.bind(this.field), F = [q(_, E), R(q(g, E)), R(q(x, E)), q(p, E)];
              return Nt(this.ce, { dtype: this.dtype, shape: [i, i], data: F });
            }
            let r = this.shape[0], n = this.field.div.bind(this.field), a = this.field.sub.bind(this.field), s = this.field.mul.bind(this.field), o = this.array, l = new Array(r).fill(0).map((p, g) => {
              let x = new Array(r).fill(0);
              return x[g] = 1, x;
            }), u = o.map((p, g) => [...p, ...l[g]]), c = new Array(r).fill(0).map((p, g) => g);
            for (let p = 0; p < r; p++) {
              let g = c[p - 1];
              if (this.at(g, p) === 0) {
                let E;
                for (E = p + 1; E < r; E++) if (this.at(c[E], p) !== 0) {
                  g = c[E], c[E - 1] = c[p - 1], c[p - 1] = g;
                  break;
                }
                if (E === r) return;
              }
              let x = this.at(g, p), _ = p === 0 ? 1 : this.at(c[p - 2], p - 2);
              for (let E = p + 1; E < r; E++) {
                let q = c[E - 1];
                for (let R = p + 1; R < r * 2; R++) u[q][R] = a(u[q][R], s(n(s(u[q][p], u[g][R]), x), _));
              }
            }
            for (let p = r - 1; p >= 0; p--) {
              let g = u[c[p], p];
              for (let x = 0; x < p; x++) {
                let _ = c[x];
                for (let E = r; E < r * 2; E++) u[_][E] = a(u[_][E], s(n(s(u[_][p], u[p][E]), g), g));
              }
              for (let x = r; x < r * 2; x++) u[p][x] = n(u[p][x], g);
            }
            let f = u.map((p) => p.slice(r));
            return Nt(this.ce, { dtype: this.dtype, shape: [i, i], data: f });
          }
          pseudoInverse() {
          }
          adjugateMatrix() {
          }
          minor(t, i) {
          }
          map1(t, i) {
            return Nt(this.ce, { dtype: this.dtype, shape: this.shape, data: this.data.map((r) => t(r, i)) });
          }
          map2(t, i) {
            let r = i.data;
            return Nt(this.ce, { dtype: this.dtype, shape: this.shape, data: this.data.map((n, a) => t(n, r[a])) });
          }
          add(t) {
            return yi.broadcast(this.field.add.bind(this.field), this, t);
          }
          subtract(t) {
            return yi.broadcast(this.field.sub.bind(this.field), this, t);
          }
          multiply(t) {
            return yi.broadcast(this.field.mul.bind(this.field), this, t);
          }
          divide(t) {
            return yi.broadcast(this.field.div.bind(this.field), this, t);
          }
          power(t) {
            return yi.broadcast(this.field.pow.bind(this.field), this, t);
          }
          equals(t) {
            if (this.rank !== t.rank || !this.shape.every((a, s) => a === t.shape[s])) return !1;
            let i = this.field.equals.bind(this.field), r = this.field.cast.bind(this.field), n = this.dtype;
            return this.dtype !== t.dtype ? !!this.data.every((a, s) => i(a, r(t.data[s], n))) : this.data.every((a, s) => i(a, t.data[s]));
          }
        };
        function fg(e) {
          let t = new Array(e.length);
          for (let i = e.length - 1, r = 1; i >= 0; i--) t[i] = r, r *= e[i];
          return t;
        }
        var pg = class extends On {
          constructor(t, i) {
            super(t, i);
            d(this, "dtype", "float64");
            d(this, "data");
            this.data = i.data;
          }
          get isZero() {
            return this.data.every((t) => t === 0);
          }
        }, hg = class extends On {
          constructor(t, i) {
            super(t, i);
            d(this, "dtype", "complex128");
            d(this, "data");
            this.data = i.data;
          }
        }, mg = class extends On {
          constructor(t, i) {
            super(t, i);
            d(this, "dtype", "bool");
            d(this, "data");
            this.data = i.data;
          }
        }, gg = class extends On {
          constructor(t, i) {
            super(t, i);
            d(this, "dtype", "expression");
            d(this, "data");
            this.data = i.data;
          }
        };
        function Nt(e, t) {
          let i = t.dtype;
          return i === "float64" || i === "float32" || i === "uint8" || i === "int32" ? new pg(e, t) : i === "bool" ? new mg(e, t) : i === "complex64" || i === "complex128" ? new hg(e, t) : new gg(e, t);
        }
        function er(e) {
          var t;
          return ((t = e.symbol) == null ? void 0 : t.startsWith("_")) ?? (e.operator === "Wildcard" || e.operator === "WildcardSequence" || e.operator === "WildcardOptionalSequence");
        }
        function tr(e) {
          var t;
          if ((t = e.symbol) != null && t.startsWith("_")) return e.symbol;
          if (e.nops === 1) {
            let i = e.op1;
            if (e.operator === "Wildcard") return `_${i}`;
            if (e.operator === "WildcardSequence") return `__${i}`;
            if (e.operator === "WildcardOptionalSequence") return `___${i}`;
          }
          return e.operator === "Wildcard" ? "_" : e.operator === "WildcardSequence" ? "__" : e.operator === "WildcardOptionalSequence" ? "___" : null;
        }
        var Du = class ta extends De {
          constructor(i, r, n) {
            super(i, n == null ? void 0 : n.metadata);
            d(this, "_tensor");
            d(this, "_expression");
            this.input = r, this.options = n;
            let a = yg(i, "List", r.ops, r.shape, r.dtype);
            if (!a) throw new Error("Invalid tensor");
            this._tensor = Nt(i, a);
          }
          get structural() {
            return this._expression ?? (this._expression = this._tensor.expression), this._expression;
          }
          get tensor() {
            return this._tensor;
          }
          get baseDefinition() {
            return this.structural.baseDefinition;
          }
          get operatorDefinition() {
            return this.structural.operatorDefinition;
          }
          get hash() {
            return Yi("BoxedTensor");
          }
          get canonical() {
            return this;
          }
          get isCanonical() {
            return this._tensor ? !0 : this._expression.isCanonical;
          }
          get isPure() {
            return this._tensor ? !0 : this.structural.isPure;
          }
          get isValid() {
            return this._tensor ? !0 : this.structural.isValid;
          }
          get complexity() {
            return 97;
          }
          get operator() {
            return "List";
          }
          get nops() {
            return this._tensor ? this._tensor.shape[0] : this.structural.nops;
          }
          get ops() {
            return this.structural.ops;
          }
          get op1() {
            if (this._tensor) {
              let i = this._tensor.data;
              return i.length === 0 ? this.engine.Nothing : this.engine.box(i[0]);
            }
            return this.structural.op1;
          }
          get op2() {
            if (this._tensor) {
              let i = this._tensor.data;
              return i.length < 2 ? this.engine.Nothing : this.engine.box(i[1]);
            }
            return this.structural.op2;
          }
          get op3() {
            if (this._tensor) {
              let i = this._tensor.data;
              return i.length < 3 ? this.engine.Nothing : this.engine.box(i[2]);
            }
            return this.structural.op3;
          }
          neg() {
            return this.structural.neg();
          }
          inv() {
            return this.engine.One.div(this.structural);
          }
          abs() {
            return this.structural.abs();
          }
          add(i) {
            return this.structural.add(i);
          }
          sub(i) {
            return this.structural.sub(i);
          }
          mul(i) {
            return this.structural.mul(i);
          }
          div(i) {
            return this.structural.div(i);
          }
          pow(i) {
            return this.structural.pow(i);
          }
          root(i) {
            return this.structural.root(i);
          }
          sqrt() {
            return this.structural.sqrt();
          }
          get shape() {
            return this.tensor.shape;
          }
          get rank() {
            try {
              return this.tensor.rank;
            } catch {
            }
            return 0;
          }
          get type() {
            return new O(this.isValid ? K("list<number>") : "error");
          }
          get json() {
            return this.structural.json;
          }
          isEqual(i) {
            return this === i ? !0 : i instanceof ta ? this.tensor.equals(i.tensor) : this.structural.isEqual(i);
          }
          get isCollection() {
            return !0;
          }
          get isIndexedCollection() {
            return !0;
          }
          xcontains(i) {
            return ["float64", "float32", "int32", "uint8"].includes(this.tensor.dtype) ? this.tensor.data.includes(i.re) : this.tensor.data.some((r) => i.isSame(this.tensor.field.cast(r, "expression") ?? i.engine.Nothing));
          }
          get xsize() {
            return this.tensor.shape.reduce((i, r) => i * r, 1);
          }
          each() {
            let i = this.tensor.shape, r = this.tensor.rank;
            if (r === 0) return (function* (a) {
              yield a;
            })(this);
            let n = i[0];
            return r === 1 ? (function* (a) {
              for (let s = 1; s <= n; s += 1) {
                let o = a.tensor.data, l = s - 1;
                l >= 0 && l < o.length && (yield a.engine.box(o[l]));
              }
            })(this) : (function* (a) {
              for (let s = 1; s <= n; s += 1) {
                let o = a.tensor.slice(s - 1);
                yield new ta(a.engine, { ops: o.expression.ops, shape: o.shape, dtype: o.dtype });
              }
            })(this);
          }
          at(i) {
            let r = this.tensor.slice(i);
            if (r.rank === 0) return this.engine.box(r.data[0]);
            if (r.rank === 1) return this.engine.box(r.data[0]);
            if (r.rank > 1) return new ta(this.engine, { ops: r.expression.ops, shape: r.shape, dtype: r.dtype });
          }
          match(i, r) {
            return Qi(i) || (i = this.engine.box(i, { canonical: !1 })), er(i) ? { [tr(i)]: this } : this.structural.match(i, r);
          }
          evaluate(i) {
            return this._tensor && this._tensor.dtype !== "expression" ? this : this.structural.evaluate(i);
          }
          simplify(i) {
            return this._tensor && this._tensor.dtype !== "expression" ? this : this.structural.simplify(i);
          }
          N() {
            return this._tensor && this._tensor.dtype !== "expression" ? this : this.structural.N();
          }
        };
        function _t(e) {
          return e instanceof Du;
        }
        function dg(e, t) {
          let i, r = [], n = !0, a = (s, o = 0) => {
            if (!n) return;
            let l = s.length;
            if (l === 0) return;
            if (r[o] === void 0) r[o] = l;
            else if (r[o] !== l) {
              n = !1;
              return;
            }
            let u = 0;
            for (let f of s) f.operator === e && u++;
            let c = l - u;
            if (u > 0 && c > 0) {
              n = !1;
              return;
            }
            if (u === l) {
              for (let f of s) if (a(f.ops, o + 1), !n) return;
            } else for (let f of s) i = qu(i, cg(f));
          };
          return a(t), n ? { shape: r, dtype: i } : void 0;
        }
        function yg(e, t, i, r, n) {
          let a = !0, s = [], o = $u(e, "expression"), l = o.cast.bind(o), u = (c, f = 0) => {
            if (c.length !== 0) {
              if (r[f] === void 0) r[f] = c.length;
              else if (r[f] !== c.length) {
                a = !1;
                return;
              }
              for (let p of c) {
                if (!a) return;
                if (p.operator === t) u(p.ops, f + 1);
                else {
                  let g = l(p, n);
                  if (g === void 0) {
                    a = !1;
                    return;
                  }
                  s.push(g);
                }
              }
            }
          };
          if (u(i), !!a) return { shape: r, rank: r.length, data: s, dtype: n };
        }
        var bg = [{ Matrix: { complexity: 9e3, lazy: !0, signature: "(matrix, string?, string?) -> matrix", type: ([e]) => e.type, canonical: vg, evaluate: (e, t) => e[0].evaluate(t) }, Vector: { complexity: 9e3, lazy: !0, signature: "(number+) -> vector", type: (e) => K(`vector<${e.length}>`, e[0].engine._typeResolver), canonical: (e, { engine: t }) => t._fn("Matrix", [t.function("List", e.map((i) => t.function("List", [i])))]) } }, { Shape: { complexity: 8200, signature: "(value) -> tuple", evaluate: ([e], { engine: t }) => t.tuple(...e.shape) }, Rank: { description: "The length of the shape of the expression. Note this is not the matrix rank (the number of linearly independent rows or columns in the matrix)", complexity: 8200, signature: "(value) -> number", sgn: () => "positive", evaluate: ([e], { engine: t }) => t.number(e.rank) }, Reshape: { complexity: 8200, signature: "(list<number>, tuple) -> value", type: ([e, t]) => {
          if (!e.type.matches("list")) return "nothing";
          let i = e.type.type;
          return I(i.elements, "number") ? K(`list<number^${t.ops.map((r) => r.toString()).join("x")}>`) : "nothing";
        }, evaluate: (e, { engine: t }) => {
          var n;
          let i = e[0], r = ((n = e[1].ops) == null ? void 0 : n.map((a) => a.re)) ?? [];
          if (!_t(i) && We(i) && (i = t.function("List", [...i.each()])), _t(i)) return r.join("x") === i.shape.join("x") ? i : i.tensor.reshape(...r).expression;
        } }, Flatten: { complexity: 8200, signature: "(value) -> list", evaluate: (e, { engine: t }) => {
          let i = e[0];
          if (_t(i)) return t.box(["List", ...i.tensor.flatten().map((r) => t.box(r))]);
          if (We(i)) return t.function("List", [...i.each()]);
        } }, Transpose: { complexity: 8200, signature: "(matrix|vector, axis1: integer?, axis2: integer?) -> matrix", evaluate: (e, { engine: t }) => {
          var a, s;
          let i = e[0], r = 1, n = 2;
          if (e.length === 3 && (r = e[1].re, n = e[2].re, r > 0 && n > 0), r !== n && (!_t(i) && We(i) && (i = t.function("List", [...i.each()])), _t(i))) return r === 1 && n === 2 ? (a = i.tensor.transpose()) == null ? void 0 : a.expression : (s = i.tensor.transpose(r, n)) == null ? void 0 : s.expression;
        } }, ConjugateTranspose: { complexity: 8200, signature: "(tensor, axis1: integer?, axis2: integer?) -> matrix", evaluate: (e) => {
          var n;
          let t = e[0], i = 1, r = 2;
          if (e.length === 3 && (i = e[1].re, r = e[2].re, i > 0 && r > 0), i !== r && _t(t)) return (n = t.tensor.conjugateTranspose(i, r)) == null ? void 0 : n.expression;
        } }, Determinant: { complexity: 8200, signature: "(matrix) -> number", evaluate: (e) => {
          let t = e[0];
          if (_t(t)) return t.tensor.determinant();
        } }, Inverse: { complexity: 8200, signature: "(matrix) -> matrix", type: ([e]) => e.type, evaluate: ([e]) => {
          var t;
          if (_t(e)) return (t = e.tensor.inverse()) == null ? void 0 : t.expression;
        } }, PseudoInverse: { complexity: 8200, signature: "(matrix) -> matrix", evaluate: ([e]) => {
          var t;
          if (_t(e)) return (t = e.tensor.pseudoInverse()) == null ? void 0 : t.expression;
        } }, AdjugateMatrix: { complexity: 8200, signature: "(matrix) -> matrix", evaluate: (e) => {
          var i;
          let t = e[0];
          if (_t(t)) return (i = t.tensor.adjugateMatrix()) == null ? void 0 : i.expression;
        } }, Trace: { complexity: 8200, signature: "(matrix) -> number", evaluate: (e) => {
          let t = e[0];
          if (_t(t)) return t.tensor.trace();
        } } }];
        function vg(e, { engine: t }) {
          var s, o;
          let i = "Matrix";
          if (e.length === 0) return t._fn(i, []);
          let r = e[0].operator === "Vector" ? e[0].canonical.ops[0] : e[0].canonical, n = (s = e[1]) == null ? void 0 : s.canonical, a = (o = e[2]) == null ? void 0 : o.canonical;
          return e.length > 3 ? t._fn(i, Yt(t, e, 3)) : a ? t._fn(i, [r, n, a]) : n ? t._fn(i, [r, n]) : t._fn(i, [r]);
        }
        var xg = { True: { wikidata: "Q16751793", type: "boolean", isConstant: !0 }, False: { wikidata: "Q5432619", type: "boolean", isConstant: !0 }, And: { wikidata: "Q191081", broadcastable: !0, associative: !0, commutative: !0, idempotent: !0, complexity: 1e4, signature: "(boolean+) -> boolean", evaluate: Pu }, Or: { wikidata: "Q1651704", broadcastable: !0, associative: !0, commutative: !0, idempotent: !0, complexity: 1e4, signature: "(boolean+) -> boolean", evaluate: Fu }, Not: { wikidata: "Q190558", broadcastable: !0, involution: !0, complexity: 10100, signature: "(boolean) -> boolean", evaluate: Lu }, Equivalent: { wikidata: "Q220433", broadcastable: !0, complexity: 10200, signature: "(boolean, boolean) -> boolean", canonical: (e, { engine: t }) => {
          let i = e[0].symbol, r = e[1].symbol;
          return i === "True" && r === "True" || i === "False" && r === "False" ? t.True : i === "True" && r === "False" || i === "False" && r === "True" ? t.False : t._fn("Equivalent", e);
        }, evaluate: zu }, Implies: { wikidata: "Q7881229", broadcastable: !0, complexity: 10200, signature: "(boolean, boolean) -> boolean", evaluate: Ou }, Exists: { signature: "function", lazy: !0 }, NotExists: { signature: "function", lazy: !0 }, ExistsUnique: { signature: "function", lazy: !0 }, ForAll: { signature: "function", lazy: !0 }, NotForAll: { signature: "function", lazy: !0 }, KroneckerDelta: { description: "Return 1 if the arguments are equal, 0 otherwise", signature: "(value+) -> integer", evaluate: (e, { engine: t }) => {
          if (e.length === 1) return e[0].symbol === "True" ? t.One : t.Zero;
          if (e.length === 2) return e[0].isEqual(e[1]) ? t.One : t.Zero;
          for (let i = 1; i < e.length; i++) if (!e[i].isEqual(e[0])) return t.Zero;
          return t.One;
        } }, Boole: { description: "Return 1 if the argument is true, 0 otherwise. Also known as the Iverson bracket", signature: "(boolean) -> integer", evaluate: (e, { engine: t }) => e[0].symbol === "True" ? t.One : t.Zero } };
        function Pu(e, { engine: t }) {
          if (e.length === 0) return t.True;
          let i = [];
          for (let r of e) {
            if (r.symbol === "False") return t.False;
            if (r.symbol !== "True") {
              let n = !1;
              for (let a of i) if (a.isSame(r)) n = !0;
              else if (r.operator === "Not" && r.op1.isSame(a) || a.operator === "Not" && a.op1.isSame(r)) return t.False;
              n || i.push(r);
            }
          }
          return i.length === 0 ? t.True : i.length === 1 ? i[0] : t._fn("And", i);
        }
        function Fu(e, { engine: t }) {
          if (e.length === 0) return t.True;
          let i = [];
          for (let r of e) {
            if (r.symbol === "True") return t.True;
            if (r.symbol !== "False") {
              let n = !1;
              for (let a of i) if (a.isSame(r)) n = !0;
              else if (r.operator === "Not" && r.op1.isSame(a) || a.operator === "Not" && a.op1.isSame(r)) return t.True;
              n || i.push(r);
            }
          }
          return i.length === 0 ? t.False : i.length === 1 ? i[0] : t._fn("Or", i);
        }
        function Lu(e, { engine: t }) {
          var r;
          let i = (r = e[0]) == null ? void 0 : r.symbol;
          if (i === "True") return t.False;
          if (i === "False") return t.True;
        }
        function zu(e, { engine: t }) {
          let i = e[0].symbol, r = e[1].symbol;
          if (i === "True" && r === "True" || i === "False" && r === "False") return t.True;
          if (i === "True" && r === "False" || i === "False" && r === "True") return t.False;
        }
        function Ou(e, { engine: t }) {
          let i = e[0].symbol, r = e[1].symbol;
          if (i === "True" && r === "True" || i === "False" && r === "False" || i === "False" && r === "True") return t.True;
          if (i === "True" && r === "False") return t.False;
        }
        function Ng(e) {
          var i, r;
          let t = (r = (i = { And: Pu, Or: Fu, Not: Lu, Equivalent: zu, Implies: Ou })[e.operator]) == null ? void 0 : r.call(i, e.engine, e.ops);
          if (t) return { value: t, because: "logic" };
        }
        var _g = [{ Totient: { wikidata: "Q190026", description: "Euler’s totient function φ(n): count of positive integers ≤ n that are coprime to n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1) return;
          let r = 1n;
          for (let n = 2n; n < i; n++) br(n, i) === 1n && r++;
          return t.number(r);
        } }, Sigma0: { description: "Number of positive divisors of n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1) return;
          let r = 0;
          for (let n = 1n; n <= i; n++) i % n === 0n && r++;
          return t.number(r);
        } }, Sigma1: { description: "Sum of positive divisors of n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1) return;
          let r = t.bignum(0);
          for (let n = 1n; n <= i; n++) i % n === 0n && (r = r.add(t.bignum(n)));
          return t.number(r);
        } }, SigmaMinus1: { description: "Sum of reciprocals of positive divisors of n.", signature: "(integer) -> number", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1) return;
          let r = t.bignum(0);
          for (let n = 1n; n <= i; n++) i % n === 0n && (r = r.add(t.bignum(1).div(t.bignum(n))));
          return t.number(r);
        } }, IsPerfect: { wikidata: "Q170043", description: 'Returns "True" if n is a perfect number, a positive integer which equals the sum of all its divisors.', signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1) return;
          let r = 0n;
          for (let n = 1n; n < i; n++) i % n === 0n && (r += n);
          return t.symbol(r === i ? "True" : "False");
        } }, Eulerian: { description: "Eulerian number A(n, m): number of permutations of {1..n} with exactly m ascents.", signature: "(integer, integer) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = Ce(e), n = Ce(t);
          if (r === null || n === null || r < 0n || n < 0n || n >= r) return;
          let a = (s, o) => o === 0n ? 1n : o >= s ? 0n : (o + 1n) * a(s - 1n, o) + (s - o) * a(s - 1n, o - 1n);
          return i.number(a(r, n));
        } }, Stirling: { description: "Stirling number of the second kind S(n, m): ways to partition n elements into m non-empty subsets.", signature: "(integer, integer) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = Ce(e), n = Ce(t);
          if (r === null || n === null || r < 0n || n < 0n || n > r) return;
          let a = (s, o) => s === 0n && o === 0n ? 1n : s === 0n || o === 0n ? 0n : a(s - 1n, o - 1n) + o * a(s - 1n, o);
          return i.number(a(r, n));
        } }, NPartition: { description: "Number of integer partitions of n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 0n) return;
          let r = /* @__PURE__ */ new Map(), n = (a) => {
            if (a === 0n) return 1n;
            if (a < 0n) return 0n;
            if (r.has(a)) return r.get(a);
            let s = 0n;
            for (let o = 1n; ; o++) {
              let l = o * (3n * o - 1n) / 2n, u = o * (3n * o + 1n) / 2n;
              if (l > a && u > a) break;
              let c = o % 2n === 0n ? -1n : 1n;
              s += c * (n(a - l) + n(a - u));
            }
            return r.set(a, s), s;
          };
          return t.number(n(i));
        } }, IsTriangular: { description: "True if n is a triangular number.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1n) return t.False;
          let r = 8n * i + 1n, n = BigInt(jr.sqrt(t.bignum(r)).toFixed(0));
          return t.symbol(n * n === r && (n - 1n) % 2n === 0n ? "True" : "False");
        } }, IsSquare: { description: "True if n is a perfect square.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 0n) return t.False;
          let r = BigInt(jr.sqrt(t.bignum(i)).toFixed(0));
          return t.symbol(r * r === i ? "True" : "False");
        } }, IsOctahedral: { description: "True if n is an octahedral number.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1n) return t.False;
          let r = 3n * i + 1n, n = BigInt(jr.sqrt(t.bignum(r)).toFixed(0));
          return t.symbol(n * n === r ? "True" : "False");
        } }, IsCenteredSquare: { description: "True if n is a centered square number.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1n || (i - 1n) % 4n !== 0n) return t.False;
          let r = (i - 1n) / 4n, n = BigInt(jr.sqrt(t.bignum(r)).toFixed(0));
          return t.symbol(n * n * 4n + 1n === i ? "True" : "False");
        } }, IsHappy: { wikidata: "Q44535", description: "True if n is a happy number, a number which eventually reaches 1 when the number is replaced by the sum of the square of each digit", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = /* @__PURE__ */ new Set(), r = Ce(e);
          if (r === null) return t.False;
          for (; !i.has(r); ) {
            if (r === 1n) return t.True;
            i.add(r), r = wg(r);
          }
          return t.False;
        } }, IsAbundant: { description: "True if n is an abundant number (sum of divisors > 2n).", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = Ce(e);
          if (i === null || i < 1n) return t.False;
          let r = 1n;
          for (let n = 2n; n * n <= i; n++) if (i % n === 0n) {
            r += n;
            let a = i / n;
            a !== n && (r += a);
          }
          return t.symbol(r > i ? "True" : "False");
        } } }];
        function wg(e) {
          return e.toString().split("").map((t) => BigInt(t)).reduce((t, i) => t + i * i, 0n);
        }
        function Rn(e) {
          let t = e.engine, i = e.operator;
          if (wi(i)) return t.function(i, e.ops.map(Rn));
          if (i === "Divide") return e.ops[0].div(e.ops[1]);
          if (i === "Negate") return Rn(e.ops[0]).neg();
          if (i === "Add") {
            let [r, n] = e.ops.reduce((a, s) => (s.operator === "Divide" ? (a[0].push(s.ops[0]), a[1].push(s.ops[1])) : a[0].push(s), a), [[], []]);
            return qe(...r).div(qe(...n));
          }
          return e;
        }
        function qr(e) {
          let t = e.operator;
          if (wi(t)) {
            let i = Qt.from(e.op1), r = Qt.from(e.op2), [n, a] = $m(i, r), s = n.sgn() === -1;
            return n.isOne || (i.div(n), r.div(n)), a.is(1) || (a.isPositive ? (i.div(a), r.div(a)) : a.isNegative && (i.div(a.neg()), r.div(a.neg()), s = !s)), s && ([i, r] = [r, i]), e.engine.function(t, [i.asExpression(), r.asExpression()]);
          }
          if (t === "Negate") return qr(e.ops[0]).neg();
          if (t === "Add") {
            let i = e.engine, r, n = [];
            for (let s of e.ops) {
              let [o, l] = s.toNumericValue();
              r = r ? r.gcd(o) : o, o.isZero || n.push({ coeff: o, term: l });
            }
            if (!r || r.isOne) return e;
            let a = n.map(({ coeff: s, term: o }) => st(o, i.box(s.div(r))));
            return st(i.number(r), qe(...a));
          }
          return Qt.from(Rn(e)).asExpression();
        }
        function bs(e, t, i, r) {
          let n = e.engine;
          return e.operator === i ? n.box([r, ...e.ops.map((a) => bs(a, t, i, r))]) : t.operator === i ? n.box([r, ...t.ops.map((a) => bs(e, a, i, r))]) : n.box([r, e, t]);
        }
        function kg(e, t = "Add", i = "Multiply") {
          if (e.operator !== i) return e;
          let r = e.ops;
          return !r || r.length < 2 ? e : e.engine.box([t, r.slice(1).reduce((n, a) => bs(n, a, t, i), r[0])]);
        }
        var Sg = [{ Expand: { description: "Expand out products and positive integer powers", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => Dt(e.canonical) ?? e.canonical }, ExpandAll: { description: "Recursively expand out products and positive integer powers", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => rs(e.canonical) ?? e.canonical }, Factor: { description: "Factors an algebraic expression into a product of irreducible factors", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => qr(e.canonical) ?? e.canonical }, Together: { description: "Combine rational expressions into a single fraction", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => Rn(e.canonical) }, Distribute: { description: "Distribute multiplication over addition", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => e && kg(e.canonical) } }], Tg = { Congruent: { description: "Indicate that two expressions are congruent modulo a number", complexity: 11e3, signature: "(number, number, modulo: integer) -> boolean", evaluate: (e, { engine: t }) => {
          if (e.length < 3) return;
          let [i, r, n] = e, a = i.value, s = r.value, o = n.value;
          if (typeof a == "number" && typeof s == "number" && typeof o == "number") return a % o === s % o ? t.True : t.False;
        } }, IsSame: { description: "Compare two expressions for structural equality", lazy: !0, signature: "(any, any) -> boolean", evaluate: (e, { engine: t }) => {
          if (e.length !== 2) return;
          let [i, r] = e;
          return i.isSame(r) ? t.True : t.False;
        } }, Equal: { complexity: 11e3, signature: "(any, any) -> boolean", lazy: !0, canonical: (e, { engine: t }) => ye(t, "Equal", e), eq: (e, t) => e.operator !== t.operator ? !1 : e.op1.sub(e.op2).N().isEqual(t.op1.sub(t.op2).N()), evaluate: (e, { engine: t }) => {
          if (e.length < 2) return t.True;
          let i;
          for (let r of e) if (!i) i = r;
          else if (fl(i, r) !== !0) return t.False;
          return t.True;
        } }, NotEqual: { wikidata: "Q28113351", complexity: 11e3, signature: "(any, any) -> boolean", canonical: (e, { engine: t }) => ye(t, "NotEqual", e), eq: (e, t) => e.operator !== t.operator ? !1 : !!(e.op1.isEqual(t.op1) && e.op2.isEqual(t.op2) || e.op1.isEqual(t.op2) && e.op2.isEqual(t.op1)), evaluate: (e, { engine: t }) => {
          if (e.length < 2) return t.False;
          let i;
          for (let r of e) if (!i) i = r;
          else if (i.isEqual(r) === !0) return t.False;
          return t.True;
        } }, Less: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "Less", e), eq: (e, t) => Ru(e, t, "Greater"), evaluate: (e, { engine: t }) => {
          if (e.length === 2) {
            let [r, n] = e, a = r.isLess(n);
            return a === void 0 ? void 0 : a ? t.True : t.False;
          }
          if (e.length < 2) return t.True;
          let i;
          for (let r of e) if (!i) i = r;
          else {
            let n = r.isLess(i);
            if (n === void 0) return;
            if (n === !1) return t.False;
            i = r;
          }
          return t.True;
        } }, NotLess: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "Less", e)]) }, Greater: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "Less", [...e].reverse()) }, NotGreater: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [t._fn("Greater", e)]) }, LessEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "LessEqual", e), eq: (e, t) => Ru(e, t, "LessGreater"), evaluate: (e, { engine: t }) => {
          if (e.length === 2) {
            let [r, n] = e, a = r.isLessEqual(n);
            return a === void 0 ? void 0 : a ? t.True : t.False;
          }
          if (e.length < 2) return t.True;
          let i;
          for (let r of e) if (!i) i = r;
          else {
            let n = r.isLessEqual(i);
            if (n === void 0) return;
            if (n === !1) return t.False;
            i = r;
          }
          return t.True;
        } }, NotLessNotEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "LessEqual", e)]) }, GreaterEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "LessEqual", [...e].reverse()) }, NotGreaterNotEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "GreaterEqual", e)]) }, TildeFullEqual: { description: "Indicate isomorphism, congruence and homotopic equivalence", signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "TildeFullEqual", e) }, NotTildeFullEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "TildeFullEqual", e)]) }, TildeEqual: { description: "Approximately or asymptotically equal", complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "TildeEqual", e) }, NotTildeEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "TildeEqual", e)]) }, Approx: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "Approx", e) }, NotApprox: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "Approx", e)]) }, ApproxEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "ApproxEqual", e) }, NotApproxEqual: { complexity: 11100, canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "ApproxEqual", e)]) }, ApproxNotEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "ApproxNotEqual", e) }, NotApproxNotEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "ApproxNotEqual", e)]) }, Precedes: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "Precedes", e) }, NotPrecedes: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "Precedes", e)]) }, Succeeds: { signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => ye(t, "Succeeds", e) }, NotSucceeds: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [ye(t, "Succeeds", e)]) } };
        function ye(e, t, i) {
          i = Me(i, t);
          let r = [], n = [];
          for (let a of i) wi(a.operator) ? (r.push(a), n.push(a.ops[a.ops.length - 1])) : n.push(a);
          return r.length === 0 ? e._fn(t, n) : e._fn("And", [e._fn(t, n), ...r]);
        }
        function Ru(e, t, i) {
          return e.operator === t.operator ? e.nops !== t.nops ? !1 : e.ops.every((r, n) => r.isEqual(t.ops[n])) : t.operator === i ? e.nops !== t.nops ? !1 : e.ops.every((r, n) => r.isEqual(t.ops[t.nops - 1 - n])) : !1;
        }
        var Eg = { EmptySet: { type: "set", isConstant: !0, wikidata: "Q226183", description: "The empty set, a set containing no elements.", eq: (e) => e.type.matches("set") && e.xsize === 0, collection: { iterator: () => ({ next: () => ({ value: void 0, done: !0 }) }), count: () => 0, isEmpty: () => !0, isFinite: () => !0, contains: () => !1, subsetOf: () => !0, eltsgn: () => {
        }, elttype: () => "never" } }, Numbers: { type: "set<number>", isConstant: !0, description: "The set of all numbers.", collection: { iterator: vs, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("number"), subsetOf: (e, t, i) => t.operator === "Range" || t.operator === "Linspace" ? !0 : t.type.matches(O.setNumber) && (!i || t.symbol !== "Numbers"), eltsgn: () => "unsigned", elttype: () => "number" } }, ComplexNumbers: { type: "set<finite_complex>", isConstant: !0, description: "The set of all finite complex numbers.", collection: { iterator: vs, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("finite_complex"), subsetOf: (e, t, i) => t.operator === "Range" || t.operator === "Linspace" ? !0 : t.type.matches(O.setComplex) && (!i || t.symbol !== "ComplexNumbers"), eltsgn: () => "unsigned", elttype: () => "finite_complex" } }, ExtendedComplexNumbers: { type: "set<complex>", isConstant: !0, description: "The set of all complex numbers, including infinities.", collection: { iterator: vs, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("complex"), subsetOf: (e, t, i) => t.operator === "Range" || t.operator === "Linspace" ? !0 : t.type.matches(O.setComplex) && (!i || t.symbol !== "ComplexNumbers"), eltsgn: () => "unsigned", elttype: () => "complex" } }, ImaginaryNumbers: { type: "set<imaginary>", isConstant: !0, description: "The set of all imaginary numbers.", collection: { iterator: $g, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches(O.setImaginary), subsetOf: (e, t, i) => t.type.matches(O.setImaginary) && (!i || t.symbol !== "ImaginaryNumbers"), eltsgn: () => "unsigned", elttype: () => "imaginary" } }, RealNumbers: { type: "set<finite_real>", isConstant: !0, description: "The set of all finite real numbers.", collection: { iterator: (e) => mi(e), contains: (e, t) => t.type.matches("finite_real"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.type.matches(O.setReal) && (!i || t.symbol !== "RealNumbers"), eltsgn: () => {
        }, elttype: () => "finite_real" } }, ExtendedRealNumbers: { type: "set<real>", isConstant: !0, description: "The set of all real numbers, including infinities.", collection: { iterator: (e) => mi(e), contains: (e, t) => t.type.matches("real"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.type.matches(O.setReal) && (!i || t.symbol !== "ExtendedRealNumbers"), eltsgn: () => {
        }, elttype: () => "real" } }, Integers: { type: "set<finite_integer>", isConstant: !0, description: "The set of all finite integers.", collection: { iterator: Vu, contains: (e, t) => t.type.matches("finite_integer"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.operator === "Range" ? !0 : t.type.matches(O.setFiniteInteger) && (!i || t.symbol !== "Integers"), eltsgn: () => {
        }, elttype: () => "finite_integer" } }, ExtendedIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all integers, including infinities.", collection: { iterator: Vu, contains: (e, t) => t.type.matches("integer"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.operator === "Range" ? !0 : t.type.matches(O.setInteger) && (!i || t.symbol !== "ExtendedIntegers"), eltsgn: () => {
        }, elttype: () => "integer" } }, RationalNumbers: { type: "set<finite_rational>", isConstant: !0, description: "The set of all finite rational numbers.", collection: { iterator: (e) => mi(e), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("finite_rational"), subsetOf: (e, t, i) => t.type.matches(O.setRational) && (!i || t.symbol !== "RationalNumbers"), eltsgn: () => {
        }, elttype: () => "finite_rational" } }, ExtendedRationalNumbers: { type: "set<rational>", isConstant: !0, description: "The set of all rational numbers, including infinities.", collection: { iterator: (e) => mi(e), contains: (e, t) => t.type.matches("rational"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.type.matches(O.setRational) && (!i || t.symbol !== "ExtendedRationalNumbers"), eltsgn: () => {
        }, elttype: () => "rational" } }, NegativeNumbers: { type: "set<real>", isConstant: !0, description: "The set of all negative real numbers.", collection: { iterator: (e) => mi(e, { sign: "-", includeZero: !1 }), count: () => 1 / 0, contains: (e, t) => t.type.matches("real") && t.isNegative === !0, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s < 0 && o < 0;
          }
          return t.type.matches(O.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "negative" && (!i || t.symbol !== "NegativeNumbers");
        }, eltsgn: () => "negative", elttype: () => "real" } }, NonPositiveNumbers: { type: "set<real>", isConstant: !0, description: "The set of all non-positive real numbers.", collection: { iterator: (e) => mi(e, { sign: "-", includeZero: !0 }), contains: (e, t) => t.type.matches("real") && t.isNonPositive === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s >= 0 && o >= 0;
          }
          return t.type.matches(O.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-positive" && (!i || t.symbol !== "NonPositiveNumbers");
        }, eltsgn: () => "non-positive", elttype: () => "real" } }, NonNegativeNumbers: { type: "set<real>", isConstant: !0, description: "The set of all non-negative real numbers.", collection: { iterator: (e) => mi(e, { sign: "+", includeZero: !0 }), contains: (e, t) => t.type.matches("real") && t.isNonNegative === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s <= 0 && o <= 0;
          }
          return t.type.matches(O.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-negative" && (!i || t.symbol !== "NonNegativeNumbers");
        }, eltsgn: () => "non-negative", elttype: () => "real" } }, PositiveNumbers: { type: "set<real>", isConstant: !0, description: "The set of all positive real numbers.", collection: { iterator: (e) => mi(e, { sign: "+", includeZero: !1 }), contains: (e, t) => t.type.matches("real") && t.isPositive === !0, count: () => 1 / 0, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s > 0 && o > 0;
          }
          return t.type.matches(O.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "positive" && (!i || t.symbol !== "PositiveNumbers");
        }, eltsgn: () => "positive", elttype: () => "real" } }, NegativeIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all negative integers.", collection: { iterator: (e) => Vn(e.engine, -1, -1), contains: (e, t) => t.type.matches("integer") && t.isNegative === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s < 0 && o < 0;
          }
          return t.type.matches(O.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "negative" && (!i || t.symbol !== "NegativeIntegers");
        }, eltsgn: () => "negative", elttype: () => "integer" } }, NonPositiveIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all non-positive integers.", collection: { iterator: (e) => Vn(e.engine, 0, -1), contains: (e, t) => t.type.matches("integer") && t.isNonPositive === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s <= 0 && o <= 0;
          }
          return t.type.matches(O.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-positive" && (!i || t.symbol !== "NonPositiveIntegers");
        }, eltsgn: () => "non-positive", elttype: () => "integer" } }, NonNegativeIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all non-negative integers.", collection: { iterator: (e) => Vn(e.engine, 0, 1), contains: (e, t) => t.type.matches("integer") && t.isNonNegative === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s > 0 && o > 0;
          }
          return t.type.matches(O.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-negative" && (!i || t.symbol !== "NonNegativeIntegers");
        }, eltsgn: () => "non-negative", elttype: () => "integer" } }, PositiveIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all positive integers.", collection: { iterator: (e) => Vn(e.engine, 1, 1), contains: (e, t) => t.type.matches("integer") && t.isPositive === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s > 0 && o > 0;
          }
          return t.type.matches(O.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "positive" && (!i || t.symbol !== "PositiveIntegers");
        }, eltsgn: () => "positive", elttype: () => "integer" } }, Element: { complexity: 11200, signature: "(value, collection) -> boolean", description: "Test whether a value is an element of a collection.", evaluate: ([e, t], { engine: i }) => {
          let r = t.xcontains(e);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, NotElement: { complexity: 11200, signature: "(value, collection) -> boolean", description: "Test whether a value is not an element of a collection.", evaluate: ([e, t], { engine: i }) => {
          let r = t.xcontains(e);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, Subset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a strict subset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(e, t);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, SubsetEqual: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a subset (possibly equal) of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(e, t, !1);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, NotSubset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is not a strict subset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(e, t);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, Superset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a strict superset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(t, e);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, SupersetEqual: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a superset (possibly equal) of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(t, e, !0);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, NotSuperset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is not a strict superset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(t, e);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, NotSupersetEqual: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is not a superset (possibly equal) of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Ii(t, e, !0);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, Complement: { wikidata: "Q242767", signature: "(set+) -> set", description: "Return the elements of the first set that are not in any of the subsequent sets.", collection: { contains: (e, t) => {
          let [i, ...r] = e.ops;
          return (i.xcontains(t) ?? !1) && r.every((n) => !n.xcontains(t));
        }, count: (e) => Bn(e, (t) => e.ops.slice(1).every((i) => !i.xcontains(t))), iterator: Dg } }, Intersection: { wikidata: "Q185837", signature: "(set+) -> set", description: "Return the intersection of two or more sets.", canonical: (e, { engine: t }) => e.length === 0 || e.length === 1 ? t.symbol("EmptySet") : (e = Dn(t, Me(e, "Intersection"), K("(set+) -> set")) ?? e, t._fn("Intersection", e)), evaluate: Ig, collection: { contains: zg, count: (e) => Bn(e, (t) => e.ops.slice(1).every((i) => i.xcontains(t))), iterator: Pg } }, Union: { wikidata: "Q185359", signature: "(collection+) -> set", description: "Return the union of two or more collections as a set.", canonical: (e, { engine: t }) => e.length === 0 ? t.symbol("EmptySet") : (e = Dn(t, Me(e, "Union"), K("(collection+) -> set")) ?? e, t._fn("Union", e)), evaluate: Ag, collection: { contains: (e, t) => e.ops.some((i) => i.xcontains(t)), count: (e) => Lg(e, (t, i) => i.every((r) => !r.xcontains(t))), isEmpty: (e) => e.ops.every((t) => t.isEmptyCollection), isFinite: (e) => e.ops.every((t) => t.isFiniteCollection), iterator: Cg } }, SetMinus: { wikidata: "Q18192442", signature: "(set, value*) -> set", description: "Return the set difference between the first set and subsequent values.", evaluate: Mg, collection: { contains: (e, t) => {
          let [i, ...r] = e.ops;
          return (i.xcontains(t) ?? !1) && !r.some((n) => n.isSame(t));
        }, count: (e) => Bn(e, (t) => {
          let [i, ...r] = e.ops;
          return !r.some((n) => n.isSame(t));
        }), iterator: qg } }, SymmetricDifference: { wikidata: "Q1147242", signature: "(set, set) -> set", description: "Return the symmetric difference of two sets (elements in either set but not both).", collection: { contains: (e, t) => {
          let [i, r] = e.ops, n = i.xcontains(t) ?? !1, a = r.xcontains(t) ?? !1;
          return n && !a || !n && a;
        }, count: (e) => Bn(e, (t) => {
          let [i, r] = e.ops, n = i.xcontains(t) ?? !1, a = r.xcontains(t) ?? !1;
          return n && !a || !n && a;
        }), iterator: Fg } } };
        function Ii(e, t, i = !0) {
          var r, n, a;
          return !e.isCollection || !t.isCollection ? !1 : !!((a = (n = (r = e.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.subsetOf) != null && a.call(n, e, t, i));
        }
        function Ag(e, { engine: t }) {
          let i = e.map((n) => n.isCollection ? n : t.function("Set", [n]));
          if (i.reduce((n, a) => n + (a.xsize ?? 0), 0) > vh) return t._fn("Union", i);
          let r = [];
          for (let n of i) for (let a of n.each()) r.every((s) => !s.isSame(a)) && r.push(a);
          return r.length === 0 ? t.symbol("EmptySet") : t._fn("Set", r);
        }
        function Ig(e, { engine: t }) {
          let i = [...e[0].ops ?? []];
          for (let r of e.slice(1)) We(r) ? i = i.filter((n) => [...r.each()].some((a) => n.isSame(a))) : i = i.filter((n) => n.isSame(r));
          return i.length === 0 ? t.symbol("EmptySet") : t._fn("Set", i);
        }
        function Mg(e, { engine: t }) {
          return t.symbol("EmptySet");
        }
        function $g(e) {
          let t = Ao();
          return { next: () => {
            let { value: i, done: r } = t.next();
            if (r) return { value: void 0, done: !0 };
            let [n, a] = i;
            return { value: e.engine.number({ re: 0, im: n / a }), done: !1 };
          } };
        }
        function vs(e) {
          let t = pp();
          return { next: () => {
            let { value: i, done: r } = t.next();
            if (r) return { value: void 0, done: !0 };
            let [n, a] = i;
            return { value: e.engine.number({ re: n, im: a }), done: !1 };
          } };
        }
        function* mi(e, t) {
          let i = (t == null ? void 0 : t.sign) ?? "+-", r = (t == null ? void 0 : t.includeZero) ?? !0, n = i === "+-" ? Ao() : fp();
          r || n.next();
          for (let a of n) if (i === "+-") yield e.engine.number(a);
          else {
            let s = i === "-" ? -1 : 1, [o, l] = a;
            yield e.engine.number([s * o, l]);
          }
        }
        function* Vu(e) {
          for (let t of hp()) yield e.engine.number(t);
        }
        function* Vn(e, t, i) {
          let r = t;
          for (; ; ) yield e.number(r), r += i;
        }
        function* Cg(e) {
          let t = [];
          for (let i of e.ops) {
            for (let r of i.each()) t.every((n) => !n.xcontains(r)) && (yield r);
            t.push(i);
          }
        }
        function* qg(e) {
          let [t, ...i] = e.ops;
          for (let r of t.each()) i.some((n) => n.isSame(r)) || (yield r);
        }
        function* Dg(e) {
          let [t, ...i] = e.ops;
          for (let r of t.each()) i.every((n) => !n.xcontains(r)) && (yield r);
        }
        function* Pg(e) {
          for (let t of e.ops[0].each()) e.ops.slice(1).every((i) => i.xcontains(t)) && (yield t);
        }
        function* Fg(e) {
          let [t, i] = e.ops;
          for (let r of t.each()) (i.xcontains(r) ?? !1) || (yield r);
          for (let r of i.each()) (t.xcontains(r) ?? !1) || (yield r);
        }
        function Bn(e, t) {
          if (e.ops.some((r) => r.xsize === 1 / 0)) return 1 / 0;
          let i = 0;
          for (let r of e.ops[0].each()) t(r) && (i += 1);
          return i;
        }
        function Lg(e, t) {
          if (e.ops.some((n) => n.xsize === 1 / 0)) return 1 / 0;
          let i = [], r = 0;
          for (let n of e.ops) {
            for (let a of n.each()) t(a, i) && (r += 1);
            i.push(n);
          }
          return r;
        }
        function zg(e, t) {
          return e.ops.every((i) => i.xcontains(t) ?? !1);
        }
        var Og = [{ Erf: { complexity: 7500, signature: "(number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (Number.isFinite(i)) return t.number(ql(i));
        } }, Erfc: { complexity: 7500, signature: "(number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (Number.isFinite(i)) return t.number(1 - ql(i));
        } }, ErfInv: { complexity: 7500, signature: "(number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (Number.isFinite(i)) return t.number(Yh(i));
        } } }, { Mean: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", description: "The most frequently occurring value in the collection.", evaluate: (e, { engine: t }) => t.number(Le(t) ? Kh(t.bignum.bind(t), kt(e)) : Va(wt(e))) }, Median: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", description: "The most frequently occurring value in the collection.", examples: ["Mode([1, 2, 2, 3])  // Returns 2"], evaluate: (e, { engine: t }) => t.number(Le(t) ? Ui(kt(e)) : fi(wt(e))) }, Variance: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? Fl(t.bignum.bind(t), kt(e)) : wr(wt(e))) }, PopulationVariance: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? Ll(t.bignum.bind(t), kt(e)) : kr(wt(e))) }, StandardDeviation: { complexity: 1200, broadcastable: !1, description: "Sample Standard Deviation of a collection of numbers.", signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? Fl(t.bignum.bind(t), kt(e)).sqrt() : Math.sqrt(wr(wt(e)))) }, PopulationStandardDeviation: { complexity: 1200, broadcastable: !1, description: "Population Standard Deviation of a collection of numbers.", signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? Ll(t.bignum.bind(t), kt(e)).sqrt() : Math.sqrt(kr(wt(e)))) }, Kurtosis: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? Xh(t.bignum.bind(t), kt(e)) : Ba(wt(e))) }, Skewness: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? em(t.bignum.bind(t), kt(e)) : Za(wt(e))) }, Mode: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? tm(t.bignum.bind(t), kt(e)) : Ga(wt(e))) }, Quartiles: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> tuple<mid:number, lower:number, upper:number>", examples: ["Quartiles([1, 2, 3, 4, 5])  // Returns (3, 2, 4)"], evaluate: (e, { engine: t }) => {
          let [i, r, n] = (Le(t) ? im(kt(e)) : ja(wt(e))).map((a) => t.number(a));
          return t.tuple(i, r, n);
        } }, InterquartileRange: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Le(t) ? rm(kt(e)) : Ua(wt(e))) }, Histogram: { description: "Compute a histogram of the values in a collection. Returns a list of (bin start, count) tuples.", complexity: 8200, signature: "(collection, integer | list<number>) -> list<tuple<number, integer>>", examples: ["Histogram([1, 2, 2, 3], 3)  // Returns [(1,1), (1.6667,2), (2.3333,1)]"], evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()).map((l) => l.re).filter(Number.isFinite);
          if (r.length === 0) return;
          let n = Math.min(...r), a = Math.max(...r), s;
          if ((t == null ? void 0 : t.operator) === "List") s = t.ops.map((l) => l.re);
          else {
            let l = Q(t);
            if (l === null || l <= 0) return;
            let u = (a - n) / l;
            s = Array.from({ length: l + 1 }, (c, f) => n + f * u);
          }
          let o = Array(s.length - 1).fill(0);
          for (let l of r) for (let u = 0; u < s.length - 1; u++) if (l >= s[u] && l < s[u + 1]) {
            o[u]++;
            break;
          }
          return i.function("List", o.map((l, u) => i._fn("Tuple", [i.number(s[u]), i.number(l)])));
        } }, BinCounts: { description: "Count the number of elements falling into each bin.", complexity: 8200, signature: "(collection, integer | list<number>) -> list<number>", examples: ["BinCounts([1, 2, 2, 3], 3)  // Returns [1, 2, 1]"], evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()).map((l) => l.re).filter(Number.isFinite);
          if (r.length === 0) return;
          let n = Math.min(...r), a = Math.max(...r), s;
          if (t.isCollection) s = [...t.each()].map((l) => l.re);
          else {
            let l = Q(t);
            if (l === null || l <= 0) return;
            let u = (a - n) / l;
            s = Array.from({ length: l + 1 }, (c, f) => n + f * u);
          }
          let o = Array(s.length - 1).fill(0);
          for (let l of r) for (let u = 0; u < s.length - 1; u++) if (l >= s[u] && l < s[u + 1]) {
            o[u]++;
            break;
          }
          return i.function("List", o.map((l) => i.number(l)));
        } }, SlidingWindow: { description: "Return overlapping sliding windows of fixed size over the collection.", complexity: 8200, signature: "(collection, integer, integer?) -> list<list>", examples: ["SlidingWindow([1, 2, 3, 4], 2)  // Returns [[1,2], [2,3], [3,4]]"], evaluate: ([e, t, i], { engine: r }) => {
          if (!e.isFiniteCollection) return;
          let n = Q(t), a = i ? Q(i) : 1;
          if (n === null || n <= 0 || a === null || a <= 0) return;
          let s = Array.from(e.each()), o = [];
          for (let l = 0; l <= s.length - n; l += a) o.push(r.function("List", s.slice(l, l + n)));
          return r.function("List", o);
        } } }, { Sample: { description: "Return a random sample of k elements from the collection, without replacement.", complexity: 8200, signature: "(collection, integer) -> list", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Q(t);
          if (r === null || r < 0) return;
          let n = Array.from(e.each());
          if (r > n.length) return;
          for (let s = n.length - 1; s > 0; s--) {
            let o = Math.floor(Math.random() * (s + 1));
            [n[s], n[o]] = [n[o], n[s]];
          }
          let a = n.slice(0, r);
          return i.function("List", a);
        } } }];
        function* Bu(e) {
          for (let t of e) t.isFiniteCollection ? yield* t.each() : yield t;
        }
        function* wt(e) {
          for (let t of Bu(e)) yield t.re;
        }
        function* kt(e) {
          for (let t of Bu(e)) yield t.bignumRe ?? t.engine.bignum(t.re);
        }
        var Rg = { Sin: [[1, "Sin"], [1, "Cos"], [-1, "Sin"], [-1, "Cos"]], Cos: [[1, "Cos"], [-1, "Sin"], [-1, "Cos"], [1, "Sin"]], Sec: [[1, "Sec"], [-1, "Csc"], [-1, "Sec"], [1, "Csc"]], Csc: [[1, "Csc"], [1, "Sec"], [-1, "Csc"], [-1, "Sec"]], Tan: [[1, "Tan"], [-1, "Cot"], [1, "Tan"], [-1, "Cot"]], Cot: [[1, "Cot"], [-1, "Tan"], [1, "Cot"], [-1, "Tan"]] }, gi = ["Sqrt", 2], ir = ["Sqrt", 3], rr = ["Sqrt", 5], Zn = ["Sqrt", 6], Vg = [[[0, 1], { Sin: 0, Cos: 1, Tan: 0, Cot: "ComplexInfinity", Sec: 1, Csc: "ComplexInfinity" }], [[1, 12], { Sin: ["Divide", ["Subtract", Zn, gi], 4], Cos: ["Divide", ["Add", Zn, gi], 4], Tan: ["Subtract", 2, ir], Cot: ["Add", 2, ir], Sec: ["Subtract", Zn, gi], Csc: ["Add", Zn, gi] }], [[1, 10], { Sin: ["Divide", ["Subtract", rr, 1], 4], Cos: ["Divide", ["Sqrt", ["Add", 10, ["Multiply", 2, rr]]], 4], Tan: ["Divide", ["Sqrt", ["Subtract", 25, ["Multiply", 10, rr]]], 5], Cot: ["Sqrt", ["Add", 5, ["Multiply", 2, rr]]], Sec: ["Divide", ["Sqrt", ["Subtract", 50, ["Multiply", 10, rr]]], 5], Csc: ["Add", 1, rr] }], [[1, 8], { Sin: "$\\frac{\\sqrt{2-\\sqrt2}}{2}$", Cos: "$\\frac{\\sqrt {2+{\\sqrt {2}}}}{2}$", Tan: "$\\sqrt{2} - 1$", Cot: "$\\sqrt{2} + 1$", Sec: "$\\sqrt{ 4 - 2\\sqrt{2}}$", Csc: "$\\sqrt{ 4 + 2\\sqrt{2}}$" }], [[1, 6], { Sin: "$\\frac{1}{2}$", Cos: "$\\frac{\\sqrt{3}}{2}$", Tan: "$\\frac{\\sqrt{3}}{3}$", Cot: "$\\sqrt{3}$", Sec: "$\\frac{2\\sqrt{3}}{3}$", Csc: 2 }], [[1, 5], { Sin: "$\\frac{\\sqrt{10- 2\\sqrt{5}}} {4}$", Cos: "$\\frac{1+ \\sqrt{5}} {4}$", Tan: "$\\sqrt{5-2\\sqrt5}$", Cot: "$\\frac{\\sqrt{25+10\\sqrt5}} {5}$", Sec: "$\\sqrt{5} - 1$", Csc: "$\\frac{\\sqrt{50+10\\sqrt{5}}} {5}$" }], [[1, 4], { Sin: ["Divide", gi, 2], Cos: ["Divide", gi, 2], Tan: 1, Cot: 1, Sec: gi, Csc: gi }], [[3, 10], { Sin: "$\\frac{1+ \\sqrt5} {4}$", Cos: "$\\frac{\\sqrt{10- 2\\sqrt5}} {4}$", Tan: "$\\frac{\\sqrt{25+10\\sqrt5}} {5}$", Cot: "$\\sqrt{5-2\\sqrt5}$", Sec: "$\\frac{\\sqrt{50+10\\sqrt5}} {5}$", Csc: "$\\sqrt5-1$" }], [[1, 3], { Sin: ["Divide", ir, 2], Cos: "Half", Tan: ir, Cot: ["Divide", ir, 3], Sec: 2, Csc: ["Divide", ["Multiply", 2, ir], 3] }], [[3, 8], { Sin: "$\\frac{ \\sqrt{2 + \\sqrt{2}} } {2}$", Cos: "$\\frac{ \\sqrt{2 - \\sqrt{2}} } {2}$", Tan: "$\\sqrt{2} + 1$", Cot: "$\\sqrt{2} - 1$", Sec: "$\\sqrt{ 4 + 2 \\sqrt{2} }$", Csc: "$\\sqrt{ 4 - 2 \\sqrt{2} }$" }], [[2, 5], { Sin: "$\\frac{\\sqrt{10+ 2\\sqrt{5}}} {4}$", Cos: "$\\frac{\\sqrt{5}-1} {4}$", Tan: "$\\sqrt{5+2\\sqrt{5}}$", Cot: "$\\frac{\\sqrt{25-10\\sqrt{5}}} {5}$", Sec: "$1 + \\sqrt{5}$", Csc: "$\\frac{\\sqrt{50-10\\sqrt{5}}} {5}$" }], [[5, 12], { Sin: "$\\frac{\\sqrt{6} + \\sqrt{2}} {4}$", Cos: "$\\frac{ \\sqrt{6} - \\sqrt{2}} {4}$", Tan: "$2+\\sqrt{3}$", Cot: "$2-\\sqrt{3}$", Sec: "$\\sqrt{6}+\\sqrt{2}$", Csc: "$\\sqrt{6} - \\sqrt{2}$" }], [[1, 2], { Sin: 1, Cos: 0, Tan: "ComplexInfinity", Cot: 0, Sec: "ComplexInfinity", Csc: 1 }]];
        function ft(e, t, i, r) {
          var a;
          let n = (a = fu(e)) == null ? void 0 : a.N();
          if (n !== void 0) return de(n, t, i, r);
        }
        function pt(e) {
          if (!e) return e;
          let t = e.engine, i = t.angularUnit;
          if (i === "rad") return e;
          let r = e.N().re;
          return Number.isNaN(r) ? e : i === "deg" ? t.number(r * (180 / Math.PI)) : i === "grad" ? t.number(r * (200 / Math.PI)) : i === "turn" ? t.number(r / (2 * Math.PI)) : e;
        }
        function Gn(e, t) {
          if (!t) return;
          let i = t.engine;
          switch (e) {
            case "Arccos":
              return pt(de(t, Math.acos, (r) => r.acos(), (r) => r.acos()));
            case "Arccot":
              return pt(de(t, (r) => Math.atan2(1, r), (r) => te.atan2(i._BIGNUM_ONE, r), (r) => r.inverse().atan()));
            case "Arccsc":
              return pt(de(t, (r) => Math.asin(1 / r), (r) => i._BIGNUM_ONE.div(r).asin(), (r) => r.inverse().asin()));
            case "Arccosh":
              return pt(de(t, Math.acosh, (r) => r.acosh(), (r) => r.acosh()));
            case "Arccoth":
              return pt(de(t, (r) => Math.log((1 + r) / (r - 1)) / 2, (r) => i._BIGNUM_ONE.add(r).div(r.sub(i._BIGNUM_ONE)).log().div(2), (r) => i.complex(1).add(r).div(r.sub(1)).log().div(2)));
            case "Arccsch":
              return pt(de(t, (r) => Math.log(1 / r + Math.sqrt(1 / (r * r) + 1)), (r) => i._BIGNUM_ONE.div(r.mul(r)).add(i._BIGNUM_ONE).sqrt().add(i._BIGNUM_ONE.div(r)).log(), (r) => r.mul(r).inverse().add(1).sqrt().add(r.inverse()).log()));
            case "Arcsec":
              return pt(de(t, (r) => Math.acos(1 / r), (r) => i._BIGNUM_ONE.div(r).acos(), (r) => r.inverse().acos()));
            case "Arcsin":
              return pt(de(t, Math.asin, (r) => r.asin(), (r) => r.asin()));
            case "Arcsech":
              return pt(de(t, (r) => Math.log((1 + Math.sqrt(1 - r * r)) / r), (r) => i._BIGNUM_ONE.sub(r.mul(r).add(i._BIGNUM_ONE).div(r)).log(), (r) => i.complex(1).sub(r.mul(r)).add(1).div(r).log()));
            case "Arcsinh":
              return pt(de(t, Math.asinh, (r) => r.asinh(), (r) => r.asinh()));
            case "Arctan":
              return pt(de(t, Math.atan, (r) => r.atan(), (r) => r.atan()));
            case "Arctanh":
              return pt(de(t, Math.atanh, (r) => r.atanh(), (r) => r.atanh()));
            case "Cos":
              return ft(t, Math.cos, (r) => i.chop(r.cos()), (r) => r.cos());
            case "Cosh":
              return ft(t, Math.cosh, (r) => r.cosh(), (r) => r.cosh());
            case "Cot":
              return ft(t, (r) => 1 / Math.tan(r), (r) => i._BIGNUM_ONE.div(r.tan()), (r) => r.tan().inverse());
            case "Coth":
              return ft(t, (r) => 1 / Math.tanh(r), (r) => i._BIGNUM_ONE.div(r.tanh()), (r) => r.tanh().inverse());
            case "Csc":
              return ft(t, (r) => 1 / Math.sin(r), (r) => i._BIGNUM_ONE.div(r.sin()), (r) => r.sin().inverse());
            case "Csch":
              return ft(t, (r) => 1 / Math.sinh(r), (r) => i._BIGNUM_ONE.div(r.sinh()), (r) => r.sinh().inverse());
            case "Sec":
              return ft(t, (r) => 1 / Math.cos(r), (r) => i._BIGNUM_ONE.div(r.cos()), (r) => r.cos().inverse());
            case "Sech":
              return ft(t, (r) => 1 / Math.cosh(r), (r) => i._BIGNUM_ONE.div(r.cosh()), (r) => r.cosh().inverse());
            case "Sin":
              return ft(t, Math.sin, (r) => i.chop(r.sin()), (r) => r.sin());
            case "Sinh":
              return ft(t, Math.sinh, (r) => r.sinh(), (r) => r.sinh());
            case "Tan":
              return ft(t, (r) => {
                let n = Math.tan(r);
                return n > 1e6 || n < -1e6 ? i.ComplexInfinity : n;
              }, (r) => {
                let n = r.tan();
                return n.greaterThan(1e6) || n.lessThan(-1e6) ? i.ComplexInfinity : n;
              }, (r) => r.tan());
            case "Tanh":
              return ft(t, Math.tanh, (r) => r.tanh(), (r) => r.tanh());
          }
        }
        function Bg(e) {
          return !!(e.startsWith("Ar") && xs(e));
        }
        function xs(e) {
          return { Sin: "Arcsin", Cos: "Arccos", Tan: "Arctan", Sec: "Arcsec", Csc: " Arccsc", Sinh: "Arcsinh", Cosh: "Arccosh", Tanh: "Arctanh", Sech: "Arcsech", Csch: "Arccsch", Arccosh: "Cosh", Arccos: "Cos", Arccsc: "Csc", Arccsch: "Csch", Arcsec: "Sec", Arcsin: "Sin", Arcsinh: "Sinh", Arctan: "Tan", Arctanh: "Tanh" }[e];
        }
        function Ns(e, t) {
          if (t.length !== 1 || !t[0].isValid) return;
          let i = t[0];
          if (i.operator === "InverseFunction") return i.op1.canonical;
          let r = i.symbol;
          if (typeof r != "string") return;
          let n = xs(r);
          return n ? e.symbol(n) : void 0;
        }
        function Zu(e) {
          return e !== "Cos" && e !== "Sec" ? -1 : 1;
        }
        function Zg(e, t, i, r) {
          if (!i) return;
          let n = i.N().re;
          if (Number.isNaN(n)) return;
          let a = xs(t), s = e._cache("constructible-inverse-trigonometric-values-" + t, () => {
            let l = [];
            for (let [[u, c], f] of r) {
              let p = f[a];
              if (p === void 0) continue;
              let g = p.N().re;
              Number.isNaN(g) || l.push([[p, g], [u, c]]);
            }
            return l;
          }, (l) => {
            for (let [[u, c], [f, p]] of l) u.reset();
            return l;
          }), o = 0;
          n < 0 && (o = Zu(a) == -1 ? -1 : 1, n = -n, i = i.neg());
          for (let [[l, u], [c, f]] of s) if (e.chop(n - u) === 0) {
            let p = e.Pi.mul(c).div(f);
            return o == -1 ? p = p.neg() : o == 1 && (p = e.Pi.sub(p)), p.evaluate();
          }
        }
        function Gu(e, t) {
          var n;
          let [i, r] = Gg(t);
          if (i !== void 0) return r !== void 0 && ((e === "Sin" || e === "Tan") && (r === 0 || r === 2) || (e === "Cos" || e === "Cot") && (r === 1 || r === 3)) ? "zero" : (n = { Sin: ["positive", "positive", "negative", "negative"], Cos: ["positive", "negative", "negative", "positive"], Sec: ["positive", "negative", "negative", "positive"], Csc: ["positive", "positive", "negative", "negative"], Tan: ["positive", "negative", "positive", "negative"], Cot: ["positive", "negative", "positive", "negative"] }[e]) == null ? void 0 : n[i];
        }
        function ju(e) {
          return ["Sin", "Cos", "Tan", "Csc", "Sec", "Cot"].includes(typeof e == "string" ? e : e.operator);
        }
        function _s(e, t) {
          var u;
          if (!t || !ju(e)) return;
          let i = t.engine;
          if (t = t.N(), t.im !== 0) return;
          let r = t.re;
          if (Number.isNaN(r)) return;
          let n = i._cache("constructible-trigonometric-values", () => Vg.map(([c, f]) => [c, Object.fromEntries(Object.entries(f).map(([p, g]) => [p, (i.parse(mr(g)) ?? i.box(g)).simplify()]))]), (c) => {
            for (let [f, p] of c) for (let g of Object.values(p)) g.reset();
            return c;
          });
          if (Bg(e)) return Zg(i, e, t, n);
          let a = i.angularUnit;
          a !== "rad" && (a === "deg" && (r *= Math.PI / 180), a === "grad" && (r *= Math.PI / 200), a === "turn" && (r *= 2 * Math.PI));
          let s = Zu(e) == -1 ? Math.sign(r) : 1;
          r = Math.abs(r % (2 * Math.PI));
          let o = Math.floor(r * 2 / Math.PI);
          r = r % (Math.PI / 2);
          let l;
          [l, e] = ((u = Rg[e]) == null ? void 0 : u[o]) ?? [1, e];
          for (let [[c, f], p] of n) {
            let g = p[e];
            if (g && Math.abs(r - Math.PI * c / f) <= 1e-12) return g.symbol === "ComplexInfinity" ? g : s * l < 0 ? g.neg() : g;
          }
        }
        function Gg(e) {
          if (!e.isValid || !e.isNumberLiteral) return [void 0, void 0];
          if (e.im !== 0) return [void 0, void 0];
          let t = e.re;
          if (isNaN(t)) return [void 0, void 0];
          let i = (t % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
          return Math.abs(i) < 1e-12 ? [1, 0] : Math.abs(i - Math.PI / 2) < 1e-12 ? [2, 1] : Math.abs(i - Math.PI) < 1e-12 ? [3, 2] : Math.abs(i - 3 * Math.PI / 2) < 1e-12 ? [4, 3] : [Math.floor(i / (Math.PI / 2)) + 1, void 0];
        }
        var jg = [{ Pi: { type: "finite_real", isConstant: !0, holdUntil: "N", wikidata: "Q167", value: (e) => e.number(Le(e) ? e._BIGNUM_PI : Math.PI) } }, { Degrees: { signature: "(real) -> real", canonical: (e, { engine: t }) => {
          let i = t;
          if (i.angularUnit === "deg") return e[0];
          if (e.length !== 1) return i._fn("Degrees", e);
          let r = e[0];
          if (r.numericValue === null || !r.isValid) return i._fn("Degrees", e);
          let n = r.re;
          if (Number.isNaN(n)) return r.mul(i.Pi).div(180);
          if (n = n % 360, n < 0 && (n += 360), Number.isInteger(n)) {
            let a = Ca([n, 180]);
            return a[0] === 0 ? i.Zero : a[0] === 1 && a[1] === 1 ? i.Pi : a[0] === 1 ? i.Pi.div(a[1]) : i.number(a).mul(i.Pi);
          }
          return i.number(n).div(180).mul(i.Pi);
        }, evaluate: (e, t) => t.engine.angularUnit === "deg" ? e[0] : e[0].mul(t.engine.Pi.div(180)).evaluate(t) }, Hypot: { broadcastable: !0, signature: "(real, real) -> real", sgn: () => "non-negative", evaluate: ([e, t], { engine: i }) => i.box(["Sqrt", ["Add", ["Square", e], ["Square", t]]]) }, Sin: be("Sin", 5e3) }, { Arctan: { wikidata: "Q2257242", complexity: 5200, broadcastable: !0, signature: "(number) -> finite_real", sgn: ([e]) => Gu("Arctan", e), evaluate: ([e], { numericApproximation: t }) => t ? Gn("Arctan", e) : _s("Arctan", e) ?? Gn("Arctan", e) }, Arctan2: { wikidata: "Q776598", complexity: 5200, broadcastable: !0, signature: "(y:number, x: number) -> real", evaluate: ([e, t], { engine: i, numericApproximation: r }) => r ? Si(e, t, Math.atan2, (n, a) => te.atan2(n, a)) : e.isFinite === !1 && t.isFinite === !1 ? i.NaN : e.is(0) && t.is(0) ? i.Zero : t.isFinite === !1 ? t.isPositive ? i.Zero : i.Pi : e.isFinite === !1 ? e.isPositive ? i.Pi.div(2) : i.Pi.div(-2) : e.is(0) ? t.isPositive ? i.Zero : i.Pi : i.function("Arctan", [e.div(t)]).evaluate() }, Cos: be("Cos", 5050), Tan: be("Tan", 5100) }, { Arccosh: be("Arccosh", 6200), Arcsin: be("Arcsin", 5500), Arcsinh: be("Arcsinh", 6100), Arctanh: be("Arctanh", 6300), Cosh: be("Cosh", 6050), Cot: be("Cot", 5600), Csc: be("Csc", 5600, "Cosecant"), Sec: be("Sec", 5600, "Secant, inverse of cosine"), Sinh: be("Sinh", 6e3), Haversine: { wikidata: "Q2528380", broadcastable: !0, signature: "(real) -> number", evaluate: ([e], { engine: t }) => t.box(["Divide", ["Subtract", 1, ["Cos", e]], 2]) }, InverseHaversine: { broadcastable: !0, signature: "(real) -> real", evaluate: ([e], { engine: t }) => t.box(["Multiply", 2, ["Arcsin", ["Sqrt", e]]]) } }, { Csch: be("Csch", 6200, "Hyperbolic cosecant"), Sech: be("Sech", 6200, "Hyperbolic secant"), Tanh: be("Tanh", 6200, "Hyperbolic tangent") }, { Arccos: be("Arccos", 5550), Arccot: be("Arccot", 5650), Arccoth: be("Arccoth", 6350), Arccsch: be("Arccsch", 6250), Arcsec: be("Arcsec", 5650), Arcsech: be("Arcsech", 6250), Arccsc: be("Arccsc", 5650), Coth: be("Coth", 6300), InverseFunction: { lazy: !0, signature: "(function) -> function", canonical: (e, { engine: t }) => (e = Yt(t, e, 1), Ns(t, e) ?? t._fn("InverseFunction", e)), evaluate: (e, { engine: t }) => Ns(t, e) } }];
        function be(e, t, i) {
          return { complexity: t, description: i, broadcastable: !0, signature: "(number) -> number", sgn: ([r]) => Gu(e, r), evaluate: ([r], { numericApproximation: n }) => n ? Gn(e, r) : _s(e, r) ?? Gn(e, r) };
        }
        function Uu(e) {
          if (e === "all") return Uu(["core", "control-structures", "logic", "collections", "relop", "numeric", "arithmetic", "trigonometry", "algebra", "calculus", "polynomials", "combinatorics", "number-theory", "linear-algebra", "statistics", "dimensions", "units", "physics", "other"]);
          typeof e == "string" && (e = [e]);
          let t = [];
          for (let i of e) {
            let r = Ug[i];
            if (!r) throw Error(`Unknown library category ${i}`);
            Array.isArray(r) ? t.push(...r) : t.push(r);
          }
          return Object.freeze(t);
        }
        var Ug = { algebra: [], arithmetic: [...Om, ...ag], calculus: Qm, collections: [Eg, zh], combinatorics: tg, "control-structures": Ym, core: og, dimensions: [], domains: [], "linear-algebra": bg, logic: xg, "number-theory": _g, numeric: [], other: [], relop: Tg, polynomials: Sg, physics: { Mu0: { description: "Vaccum permeability", isConstant: !0, wikidata: "Q1515261", type: "real", value: 125663706212e-17 } }, statistics: Og, trigonometry: jg, units: [] };
        function Wg(e) {
          if (e = e.normalize(), nt(e)) return e;
          throw new Error(`Invalid definition name "${e}": ${xi(e)}`);
        }
        function Wu(e, t) {
          let i = e.context.lexicalScope.bindings;
          e.strict;
          for (let [r, n] of Object.entries(t)) try {
            if (r = Wg(r), ls(n)) try {
              if (i.has(r)) throw new Error(`Duplicate operator definition: "${r}"
${JSON.stringify(i.get(r), void 0, 4)}
`);
              i.set(r, { operator: new La(e, r, n) });
            } catch (a) {
              console.error([`
Error in operator definition`, JSON.stringify(n, void 0, 4), "", a.message].join(`
|   `) + `
`);
            }
            else if (us(n)) try {
              if (i.has(r)) throw new Error(`The symbol "${r}" is already defined`);
              i.set(r, { value: new Ji(e, r, n) });
            } catch (a) {
              console.error([`
Error in value definition of "${r}"`, "", JSON.stringify(n, void 0, 4), "", a.message].join(`
|   `));
            }
            else {
              let a = new Ji(e, r, { value: e.box(n) });
              i.set(r, { value: a });
            }
          } catch (a) {
            console.error([`
Error in definition of "${r}"`, "", JSON.stringify(n, void 0, 4), "", a.message].join(`
|   `) + `
`);
          }
        }
        function jn(e) {
          return typeof e == "number" ? e === 0 ? 1 : Number.isInteger(e) ? Math.floor(Math.log2(Math.abs(e)) / Math.log2(10)) + (e > 0 ? 1 : 2) : 2 : e.isZero ? 1 : e.im !== 0 ? jn(e.re) + jn(e.im) + 1 : jn(e.re);
        }
        function ws(e) {
          var r;
          if (e.symbol) return 1;
          if (e.isNumberLiteral) return jn(e.numericValue);
          let t = e.operator, i = 2;
          if (["Add"].includes(t)) i = 3;
          else if (["Subtract", "Negate"].includes(t)) i = 4;
          else if (["Square", "Sqrt"].includes(t)) i = 5;
          else {
            if (["Power", "Root"].includes(t)) return ws(e.ops[1]);
            ["Multiply"].includes(t) ? i = 7 : ["Divide"].includes(t) ? i = 8 : ["Ln", "Exp", "Log", "Lb"].includes(t) ? i = 9 : ["Cos", "Sin", "Tan"].includes(t) ? i = 10 : i = 11;
          }
          return i + (((r = e.ops) == null ? void 0 : r.reduce((n, a) => n + ws(a), 0)) ?? 0);
        }
        var Hu = ws;
        function ze(e) {
          for (let [t, i] of Object.entries(e)) if (t !== "x" && t !== "_x" && i.has("_x")) return !1;
          return !0;
        }
        var Hg = [{ match: ["Multiply", "_x", "__a"], replace: 0, id: "ax", condition: ze }, { match: ["Add", ["Divide", "_a", "_x"], "__b"], replace: 1 / 0, useVariations: !0, condition: ze }, { match: ["Add", ["Multiply", "_x", "__a"], "__b"], replace: ["Divide", ["Negate", "__b"], "__a"], useVariations: !0, condition: ze }, { match: ["Add", ["Multiply", "_a", ["Power", "_x", "_n"]], "__b"], replace: ["Power", ["Divide", ["Negate", "__b"], "_a"], ["Divide", 1, "_n"]], useVariations: !0, condition: (e) => ze(e) && !e._n.is(0) }, { match: ["Add", ["Multiply", "_a", ["Power", "_x", "_n"]], "__b"], replace: ["Negate", ["Power", ["Divide", ["Negate", "__b"], "_a"], ["Divide", 1, "_n"]]], useVariations: !0, condition: (e) => ze(e) && !e._n.is(0) && (e._n.isEven ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Power", "_x", 2]], ["Multiply", "__b", "_x"], "__c"], replace: ["Divide", ["Add", ["Negate", "__b"], ["Sqrt", ["Subtract", ["Square", "__b"], ["Multiply", 4, "__a", "__c"]]]], ["Multiply", 2, "__a"]], useVariations: !0, condition: ze }, { match: ["Add", ["Multiply", "__a", ["Power", "_x", 2]], ["Multiply", "__b", "_x"], "__c"], replace: ["Divide", ["Subtract", ["Negate", "__b"], ["Sqrt", ["Subtract", ["Square", "__b"], ["Multiply", 4, "__a", "__c"]]]], ["Multiply", 2, "__a"]], useVariations: !0, condition: ze }, { id: "a^x + b = 0", match: ["Add", ["Power", "_a", "_x"], "__b"], replace: ["Ln", ["Negate", "__b"], "_a"], useVariations: !0, onBeforeMatch: () => {
        }, condition: (e) => ze(e) && (e._a.isPositive ?? !1) && (e.__b.isNegative ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Exp", ["Multiply", "__b", "_x"]]], "__c"], replace: ["Divide", ["Ln", ["Negate", ["Divide", "__c", "__a"]]], "__b"], useVariations: !0, condition: (e) => ze(e) && ((!e.__a.is(0) && e.__c.div(e.__a).isNegative) ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Exp", "_x"]], "__c"], replace: ["Ln", ["Negate", ["Divide", "__c", "__a"]]], useVariations: !0, condition: (e) => ze(e) && ((!e.__a.is(0) && e.__c.div(e.__a).isNegative) ?? !1) && !e.__a.has("_x") && !e.__c.has("_x") }, { match: ["Add", ["Exp", "_x"], "__c"], replace: ["Ln", ["Negate", "__c"]], useVariations: !0, condition: (e) => ze(e) && (e.__c.isNegative ?? !1) }, { match: ["Add", ["Exp", ["Multiply", "__b", "_x"]], "__c"], replace: ["Divide", ["Ln", ["Negate", "__c"]], "__b"], useVariations: !0, condition: (e) => ze(e) && (e.__c.isNegative ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Log", "_x", "__b"]], "__c"], replace: ["Power", "__b", ["Negate", ["Divide", "__c", "__a"]]], useVariations: !0, condition: (e) => (ze(e) && !e.__a.is(0) && e.__b.isPositive) ?? !1 }, { match: ["Multiply", "__a", ["Log", "_x", "__b"]], replace: ["Power", "__b", ["Negate", ["Divide", "__c", "__a"]]], useVariations: !0, condition: (e) => (ze(e) && !e.__a.is(0) && e.__b.isPositive) ?? !1 }, { match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Divide", ["Subtract", "__b", "__c"], "__a"], condition: ze }, { match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Divide", ["Negate", ["Add", "__b", "__c"], "__a"]], condition: ze }, { match: "ax + \\mathrm{__b} \\sqrt{cx + \\mathrm{__d}} + \\mathrm{__g}", replace: "\\frac{-(2 a g - \\mathrm{__b}^2 c) + \\sqrt{(2 a \\mathrm{__g} - \\mathrm{__b}^2 c)^2 - 4 a^2(g^2 - b^2 \\mathrm{__d})}}{2 a^2}", useVariations: !0, condition: ze }, { match: "ax + \\mathrm{__b} \\sqrt{cx + \\mathrm{__d}} + \\mathrm{__g}", replace: "\\frac{-(2 a g - \\mathrm{__b}^2 c) - \\sqrt{(2 a \\mathrm{__g} - \\mathrm{__b}^2 c)^2 - 4 a^2(g^2 - b^2 \\mathrm{__d})}}{2 a^2}", useVariations: !0, condition: ze }];
        function Ju(e, t) {
          let i = e.engine;
          e.operator === "Equal" ? e = e.op1.expand().sub(e.op2.expand()).simplify() : e = e.expand().simplify();
          let r = i.getRuleSet("solve-univariate"), n = [e.subs({ [t]: "_x" }, { canonical: !1 })];
          i.pushScope(), i.declare("_x", "number");
          let a = n.flatMap((s) => Ir(s, r, { _x: i.symbol("_x") }, { useVariations: !0, canonical: !0 }));
          return a.length === 0 && (n = n.flatMap((s) => Qu(s)), a = n.flatMap((s) => Ir(s, r, { _x: i.symbol(t) }, { useVariations: !0, canonical: !0 }))), a.length === 0 && (n = n.flatMap((s) => Dt(s.canonical)).filter((s) => s !== null), n = n.flatMap((s) => Qu(s)), a = n.flatMap((s) => Ir(s, r, { _x: i.symbol(t) }, { useVariations: !0, canonical: !0 }))), i.popScope(), Qg(e, t, a.map((s) => s.evaluate().simplify()));
        }
        var Jg = [{ match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Add", ["Multiply", "__a", "_x"], "__b", "__c"] }, { match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Add", ["Negate", ["Multiply", "__a", "_x"]], ["Negate", "__b"], "__c"] }, { match: ["Multiply", "__a", ["Power", "_b", "_n"]], replace: "_b", condition: ({ __a: e, _b: t, _n: i }) => !e.has("_x") && t.has("_x") && !i.is(0) && !i.has("_x") }, { match: ["Multiply", "__a", ["Sqrt", "_b"]], replace: ["Multiply", ["Square", "_a"], "__b"], condition: ({ _b: e }) => e.has("_x") }, { match: ["Divide", "_a", "_b"], replace: "_a", condition: ({ _a: e, _b: t }) => e.has("_x") && !t.is(0) }, { match: ["Multiply", "__a", "_b"], replace: "_b", condition: ({ __a: e, _b: t }) => !e.has("_x") && t.has("_x") }, { match: ["Add", ["Ln", "_a"], ["Ln", "_b"], "__c"], replace: ["Add", ["Ln", ["Multiply", "_a", "_b"]], "__c"] }, { match: ["Multiply", ["Exp", "__a"], ["Exp", "__b"], "__c"], replace: ["Multiply", ["Exp", ["Add", "_a", "_b"]], "__c"] }, { match: ["Ln", "_a"], replace: ["Subtract", "_a", 1], condition: ({ _a: e }) => e.has("_x") }, { match: ["Sin", "_a"], replace: "_a", condition: ({ _a: e }) => e.has("_x") }, { match: ["Cos", "_a"], replace: ["Subtract", "_a", ["Divide", "Pi", 2]], condition: ({ _a: e }) => e.has("_x") }, { match: ["Tan", "_a"], replace: "_a", condition: ({ _a: e }) => e.has("_x") }, { match: ["Add", ["Sin", "_a"], ["Cos", "_a"]], replace: 1, condition: ({ _a: e }) => e.has("_x") }, { match: ["Subtract", ["Square", ["Sin", "_a"]], ["Square", ["Cos", "_a"]]], replace: ["PlusMinus", ["Sin", "_a"], ["Divide", ["Sqrt", 2], 2]], condition: ({ _a: e }) => e.has("_x") }];
        function Qu(e) {
          let t = e.engine, i = t.getRuleSet("harmonization");
          return Ir(e, i, { _x: t.symbol("_x") });
        }
        function Qg(e, t, i) {
          return i.filter((r) => {
            let n = e.subs({ [t]: r }).canonical.evaluate();
            return n === null || !n.isValid || n.isNaN || n.has(t) ? !1 : n.isEqual(0);
          });
        }
        function Yu(e, t) {
          if (!e.ops) return [];
          let i = e.ops, r = e.operatorDefinition;
          if (!r || i.length === 0) return i;
          let n = r != null && r.associative ? e.operator : "";
          if (i = Oi(i, n), r.lazy) return i;
          let a = [];
          for (let s of i) {
            let o = s.operator;
            if (o === "Hold") a.push(s);
            else {
              let l = o === "ReleaseHold" ? s.op1 : s;
              if (l) {
                let u = t(l);
                u !== null && a.push(u);
              }
            }
          }
          return Oi(a, n);
        }
        async function Yg(e, t) {
          if (!e.ops) return [];
          let i = e.ops, r = e.operatorDefinition;
          if (!r || i.length === 0) return i;
          let n = r != null && r.associative ? e.operator : "";
          if (i = Oi(i, n), r.lazy) return i;
          let a = [];
          for (let s of i) {
            let o = s.operator;
            if (o === "Hold") a.push(s);
            else {
              let l = o === "ReleaseHold" ? s.op1 : s;
              if (l) {
                let u = await t(l);
                u !== null && a.push(u);
              }
            }
          }
          return Oi(a, n);
        }
        function Dr(e, t, i) {
          if (((a) => i && i.some((s) => s.value.isSame(a)))(e) || (i || (i = [{ value: e, because: "initial" }]), !e.isValid)) return i;
          if (!(e.isCanonical || e.isStructural)) {
            let a = e.canonical;
            return a.isCanonical || a.isStructural ? Dr(a, t, i) : i;
          }
          let r = e.engine, n = t != null && t.rules ? r.rules(t.rules, { canonical: !0 }) : r.getRuleSet("standard-simplification");
          t = { ...t, rules: n };
          do {
            let a = Xg(e, n, t, i);
            if (a.length <= i.length) break;
            e = a.at(-1).value, i = a;
          } while (!i.slice(0, -1).some((a) => a.value.isSame(e)));
          return i;
        }
        function Kg(e, t, i) {
          if (t == null || e === t || e.isSame(t)) return !1;
          let r = e.engine;
          return i ?? (i = (n) => r.costFunction(n)), i(t) <= 1.2 * i(e);
        }
        function Ku(e, t) {
          return e.ops ? e.engine.function(e.operator, Yu(e, (i) => Dr(i, t).at(-1).value)) : e;
        }
        function Xg(e, t, i, r) {
          if (e.isNumberLiteral || e.string) return r;
          if (e.symbol) {
            let s = Ar(e, t, { recursive: !1, canonical: !0, useVariations: !1 });
            return s.length > 0 ? [...r, ...s] : r;
          }
          let n = Ku(e, i);
          n.isSame(e) || (r = [...r, { value: n, because: "simplified operands" }], e = n);
          let a = ed(e, t, i, r);
          return a.length > r.length ? a : r;
        }
        function ed(e, t, i, r) {
          let n = Ar(e, t, { recursive: !1, canonical: !0, useVariations: i.useVariations ?? !1 });
          if (n.length === 0) return r;
          let a = n.at(-1).value;
          return a.isSame(e) || (a = Ku(a), !Kg(e, a, i == null ? void 0 : i.costFunction)) ? r : (n.at(-1).value = a, [...r, ...n]);
        }
        function ks(e) {
          return typeof e == "string" ? e.startsWith("_") : er(e) ? !0 : e.ops ? ks(e.operator) || e.ops.some(ks) : !1;
        }
        function Un(e, t, i) {
          return e.startsWith("_"), e === "_" || e === "__" || e === "___" ? i : e in i ? t.isSame(i[e]) ? i : null : ks(t) ? null : { ...i, [e]: t };
        }
        function Mi(e, t, i, r) {
          if (er(t)) return Un(tr(t), e, i);
          let n = r.acceptVariants ?? !0;
          if (r = { ...r, acceptVariants: !0 }, t.numericValue !== null) return e.numericValue === null ? null : t.isEqual(e) ? i : n ? Ss(e, t, i, r) : null;
          let a = t.string;
          if (a !== null) return e.string === a ? i : null;
          let s = t.symbol;
          if (s !== null) return s === e.symbol ? i : n ? Ss(e, t, i, r) : null;
          if (t.ops) {
            let o = r.useVariations ?? !1, l = e.engine, u = null, c = t.operator;
            if (c.startsWith("_") ? (u = Un(c, l.box(e.operator), i), u !== null && (u = Ts(e, t.ops, u, r))) : c === e.operator && (u = t.operatorDefinition.commutative ? id(e, t, i, r) : Ts(e, t.ops, i, r)), u === null && o) {
              if (!n) return null;
              u = Ss(e, t, i, r);
            }
            return u !== null && (i = u), r.recursive && e.ops && (u = td(e, t, i, { ...r, acceptVariants: n }) ?? u), u;
          }
          return null;
        }
        function td(e, t, i, r) {
          e.ops;
          let n = null;
          for (let a of e.ops) {
            let s = Mi(a, t, i, r);
            s !== null && (n = s, i = s);
          }
          return n;
        }
        function Ss(e, t, i, r) {
          if (!r.useVariations) return null;
          let n = e.engine, a = { ...r, acceptVariants: !1 }, s = (l, u) => Mi(n.function(l, u, { canonical: !1 }), t, i, a), o = t.operator;
          if (o === "Negate" && e.is(0)) return Mi(n.Zero, t.op1, i, a);
          if (o === "Add") {
            let l = s("Add", [0, e]);
            if (l !== null || (e.operator === "Subtract" && (l = s("Add", [e.op1, ["Negate", e.op2]])), l !== null)) return l;
          }
          if (o === "Subtract") {
            let l = s("Subtract", [e, 0]);
            if (l !== null || (e.operator === "Negate" && (l = s("Subtract", [0, e.op1])), l !== null)) return l;
          }
          if (o === "Multiply") {
            let l = s("Multiply", [1, e]);
            if (l !== null || e.operator === "Negate" && (l = s("Multiply", [-1, e.op1]), l !== null) || e.operator === "Divide" && (l = s("Multiply", [e.op1, ["Divide", 1, e.op2]]), l !== null)) return l;
          }
          if (o === "Divide") {
            let l = s("Divide", [e, 1]);
            if (l !== null) return l;
          }
          if (o === "Square") {
            let l = s("Power", [e, 2]);
            if (l !== null) return l;
          }
          if (o === "Exp") {
            let l = s("Power", [n.E, e]);
            if (l !== null) return l;
          }
          if (o === "Power") {
            if (t.op2.re === 2 && t.op2.im === 0) {
              let l = s("Square", [e]);
              if (l !== null) return l;
            }
            if (t.op1.symbol === "ExponentialE") {
              let l = s("Exp", [e]);
              if (l !== null) return l;
            }
            {
              let l = s("Power", [e, 1]);
              if (l !== null) return l;
            }
          }
          return null;
        }
        function id(e, t, i, r) {
          e.operator, t.operator;
          let n = Kf(t.ops);
          for (let a of n) {
            let s = Ts(e, a, i, r);
            if (s !== null) return s;
          }
          return null;
        }
        function Ts(e, t, i, r) {
          if (t.length === 0) return e.ops && e.ops.length === 0 ? i : null;
          let n = t[0].engine, a = { ...i }, s = [...e.ops], o = 0;
          for (; o < t.length; ) {
            let l = t[o], u = tr(l);
            if (u !== null) if (u.startsWith("__")) {
              let c = 0;
              if (t[o + 1] === void 0) c = s.length + 1;
              else {
                let p = !1;
                for (; !p && c < s.length; ) p = Mi(s[c], t[o + 1], a, r) !== null, c += 1;
                if (!p && u.startsWith("___")) return null;
              }
              if (!u.startsWith("___") && c <= 1) return null;
              let f;
              if (c <= 1) e.operator === "Add" ? f = n.Zero : e.operator === "Multiply" ? f = n.One : f = n.Nothing;
              else if (c === 2) {
                if (s.length === 0) return null;
                f = s.shift();
              } else {
                let p = n.lookupDefinition(e.operator), g = s.splice(0, c - 1);
                p && Te(p) && p.operator.associative ? f = n.function(e.operator, g, { canonical: !1 }) : f = n.function("Sequence", g, { canonical: !1 });
              }
              a = Un(u, f, a);
            } else if (u.startsWith("_")) {
              if (s.length === 0) return null;
              a = Un(u, s.shift(), a);
            } else a = Mi(s.shift(), l, a, r);
            else {
              let c = s.shift();
              if (!c) return null;
              a = Mi(c, l, a, r);
            }
            if (a === null) return null;
            o += 1;
          }
          return s.length > 0 ? null : a;
        }
        function Es(e, t, i) {
          t = t.structural;
          let r = (i == null ? void 0 : i.useVariations) ?? !1, n = { recursive: (i == null ? void 0 : i.recursive) ?? !1, useVariations: r, acceptVariants: r }, a = (i == null ? void 0 : i.substitution) ?? {};
          return Mi(e.structural, t.structural, a, n);
        }
        function rd(e) {
          let t = e.engine;
          if (e.operator === "Hold") return;
          let i;
          if (e.ops) {
            let r = e.operatorDefinition;
            return r != null && r.sgn && (i = r.sgn(e.ops, { engine: t })), i;
          }
          return e.symbol || e.isNumberLiteral ? e.sgn : "unsigned";
        }
        function As(e) {
          if (e !== void 0) {
            if (e === "positive") return !0;
            if (["non-positive", "zero", "negative"].includes(e)) return !1;
          }
        }
        function Is(e) {
          if (e !== void 0) {
            if (["positive", "positive-infinity", "non-negative", "zero"].includes(e)) return !0;
            if (e === "negative") return !1;
          }
        }
        function Ms(e) {
          if (e !== void 0) {
            if (e === "negative") return !0;
            if (["non-negative", "zero", "positive"].includes(e)) return !1;
          }
        }
        function $s(e) {
          if (e !== void 0) {
            if (["negative", "non-positive", "zero"].includes(e)) return !0;
            if (["positive", "positive-infinity"].includes(e)) return !1;
          }
        }
        function Xu(e, t, i) {
          return e.generation = t, e.value = i(), e.value;
        }
        var nd = [5, 5], Oe = class extends De {
          constructor(t, i, r, n) {
            super(t, n == null ? void 0 : n.metadata);
            d(this, "_operator");
            d(this, "_ops");
            d(this, "_def");
            d(this, "_capturedContext");
            d(this, "_localScope");
            d(this, "_isPure");
            d(this, "_isStructural");
            d(this, "_hash");
            d(this, "_value", { value: null, generation: -1 });
            d(this, "_valueN", { value: null, generation: -1 });
            d(this, "_sgn", { value: null, generation: -1 });
            d(this, "_type", { value: null, generation: -1 });
            this._operator = i, this._ops = r, this._localScope = n == null ? void 0 : n.scope, this._isStructural = (n == null ? void 0 : n.structural) ?? !1, (n != null && n.canonical || this._isStructural) && this.bind();
          }
          get hash() {
            if (this._hash !== void 0) return this._hash;
            let t = 0;
            for (let i of this._ops) t = t << 1 ^ i.hash | 0;
            return t = t ^ Yi(this._operator) | 0, this._hash = t, t;
          }
          infer(t, i) {
            let r = this.operatorDefinition;
            return !r || !r.inferredSignature ? !1 : (r.signature.is("function") ? r.signature = new O({ kind: "signature", result: t }, this.engine._typeResolver) : vo(r.signature.type) && (r.signature = new O({ kind: "signature", result: i === "narrow" ? Yr(r.signature.type.result, t) : Qe(r.signature.type.result, t) }, this.engine._typeResolver)), this.engine._generation += 1, !0);
          }
          bind() {
            this._def = hl(this._operator, this._localScope ?? this.engine.context.lexicalScope);
          }
          reset() {
          }
          get value() {
          }
          get isCanonical() {
            return this._def !== void 0 && this._def !== null;
          }
          get isPure() {
            var i;
            if (this._isPure !== void 0) return this._isPure;
            let t = ((i = this.operatorDefinition) == null ? void 0 : i.pure) ?? !1;
            return t && (t = this._ops.every((r) => r.isPure)), this._isPure = t, t;
          }
          get isConstant() {
            return this.isPure && this._ops.every((t) => t.isConstant);
          }
          get constantValue() {
            return this.isConstant ? this.value : void 0;
          }
          get json() {
            return [this._operator, ...this.structural.ops.map((t) => t.json)];
          }
          get operator() {
            return this._operator;
          }
          get ops() {
            return this._ops;
          }
          get nops() {
            return this._ops.length;
          }
          get op1() {
            return this._ops[0] ?? this.engine.Nothing;
          }
          get op2() {
            return this._ops[1] ?? this.engine.Nothing;
          }
          get op3() {
            return this._ops[2] ?? this.engine.Nothing;
          }
          get isScoped() {
            return this._localScope !== void 0;
          }
          get localScope() {
            return this._localScope;
          }
          get isValid() {
            return this._operator === "Error" ? !1 : this._ops.every((t) => t == null ? void 0 : t.isValid);
          }
          get canonical() {
            return this.isCanonical || !this.isValid ? this : this.engine.function(this._operator, this._ops);
          }
          get structural() {
            if (this.isStructural) return this;
            let t = this.operatorDefinition;
            if (t != null && t.associative || t != null && t.commutative) {
              let i = this.ops.map((n) => n.structural), r = [];
              if (!t.associative) r = i;
              else for (let n of i) n.operator === this.operator ? r.push(...n.ops) : r.push(n);
              return this.engine.function(this._operator, this.isValid ? Pa(this._operator, r) : r, { canonical: !1, structural: !0 });
            }
            return this.engine.function(this._operator, this.ops.map((i) => i.structural), { canonical: !1, structural: !0 });
          }
          get isStructural() {
            return this._isStructural;
          }
          toNumericValue() {
            this.isCanonical || this.isStructural;
            let t = this.engine;
            if (this.operator === "Complex") return [t._numericValue({ re: this.op1.re, im: this.op2.re }), t.One];
            let i = this;
            if (i.operator === "Add" && (i = qr(this), i.numericValue !== null)) {
              if (typeof i.numericValue == "number") {
                if (Number.isInteger(i.numericValue)) return [t._numericValue(i.numericValue), t.One];
              } else if (i.numericValue.isExact) return [i.numericValue, t.One];
            }
            if (i.operator === "Negate") {
              let [r, n] = i.op1.toNumericValue();
              return [r.neg(), n];
            }
            if (i.operator === "Multiply") {
              let r = [], n = t._numericValue(1);
              for (let a of i.ops) {
                let [s, o] = a.toNumericValue();
                n = n.mul(s), o.is(1) || r.push(o);
              }
              return r.length === 0 ? [n, t.One] : r.length === 1 ? [n, r[0]] : [n, Xe(this.engine, r)];
            }
            if (i.operator === "Divide") {
              let [r, n] = i.op1.toNumericValue(), [a, s] = i.op2.toNumericValue(), o = r.div(a);
              return s.is(1) ? [o, n] : [o, t.function("Divide", [n, s])];
            }
            if (i.operator === "Power") {
              if (i.op2.numericValue === null) return [t._numericValue(1), this];
              let [r, n] = i.op1.toNumericValue();
              if (r.isOne) return [r, this];
              let a = we(i.op2);
              return a !== null ? [r.pow(a), t.function("Power", [n, i.op2])] : i.op2.is(0.5) ? [r.sqrt(), t.function("Sqrt", [n])] : [t._numericValue(1), this];
            }
            if (i.operator === "Sqrt") {
              let [r, n] = i.op1.toNumericValue();
              return n.is(1) || n.is(0) ? r.isOne || r.isZero ? [r, n] : [r.sqrt(), n] : [r.sqrt(), t.function("Sqrt", [n])];
            }
            if (i.operator === "Root") {
              let r = i.op2.re;
              if (isNaN(r) || i.op2.im !== 0) return [t._numericValue(1), this];
              let [n, a] = i.op1.toNumericValue();
              return r === 2 ? [n.sqrt(), t.function("Sqrt", [a])] : [n.root(r), t.function("Root", [a, i.op2])];
            }
            if (i.operator === "Abs") {
              let [r, n] = i.op1.toNumericValue();
              return [r.abs(), t.function("Abs", [n])];
            }
            if (i.operator, i.operator, i.operator === "Log" || i.operator === "Ln") {
              let r = i.op2.re;
              isNaN(r) && i.operator === "Log" && (r = 10);
              let [n, a] = i.op1.toNumericValue();
              return n.isOne ? [n, this] : t.box(n.ln(r)).add(t.function(i.operator, [a, i.op2])).toNumericValue();
            }
            return [t._numericValue(1), i];
          }
          subs(t, i) {
            i ?? (i = { canonical: void 0 }), i.canonical === void 0 && (i = { canonical: this.isCanonical });
            let r = this._ops.map((n) => n.subs(t, i));
            return r.every((n) => n.isValid) ? this.engine.function(this._operator, r, i) : this.engine.function(this._operator, r, { canonical: !1 });
          }
          replace(t, i) {
            var r;
            return ((r = Ar(this, t, i).at(-1)) == null ? void 0 : r.value) ?? null;
          }
          match(t, i) {
            return Es(this, t, i);
          }
          has(t) {
            if (typeof t == "string") {
              if (this._operator === t) return !0;
            } else if (t.includes(this._operator)) return !0;
            return this._ops.some((i) => i.has(t));
          }
          get sgn() {
            let t = this.isPure && this._ops.every((i) => i.isConstant) ? void 0 : this.engine._generation;
            return Xu(this._sgn, t, () => {
              if (!(!this.isValid || this.isNumber !== !0)) return rd(this);
            });
          }
          get isNaN() {
            if (!this.isNumber) return !1;
          }
          get isInfinity() {
            if (!this.isNumber) return !1;
          }
          get isFinite() {
            if (this.isNumber !== !0 || this.isNaN || this.isInfinity) return !1;
            if (!(this.isNaN === void 0 || this.isInfinity === void 0)) return !0;
          }
          get isOne() {
            if (this.isNonPositive === !0 || this.isReal === !1) return !1;
          }
          get isNegativeOne() {
            if (this.isNonNegative === !0 || this.isReal === !1) return !1;
          }
          get isPositive() {
            return As(this.sgn);
          }
          get isNonNegative() {
            return Is(this.sgn);
          }
          get isNegative() {
            return Ms(this.sgn);
          }
          get isNonPositive() {
            return $s(this.sgn);
          }
          get numerator() {
            return this.numeratorDenominator[0];
          }
          get denominator() {
            return this.numeratorDenominator[1];
          }
          get numeratorDenominator() {
            if (!this.isCanonical) return [this, this.engine.One];
            if (this.isNumber !== !0) return [this.engine.Nothing, this.engine.Nothing];
            let t = this.operator;
            if (t === "Divide") return [this.op1, this.op2];
            if (t === "Negate") {
              let [i, r] = this.op1.numeratorDenominator;
              return [i.neg(), r];
            }
            if (t === "Power") {
              let [i, r] = this.op1.numeratorDenominator;
              return [i.pow(this.op2), r.pow(this.op2)];
            }
            if (t === "Root") {
              let [i, r] = this.op1.numeratorDenominator;
              return [i.root(this.op2), r.root(this.op2)];
            }
            if (t === "Sqrt") {
              let [i, r] = this.op1.numeratorDenominator;
              return [i.sqrt(), r.sqrt()];
            }
            if (t === "Abs") {
              let [i, r] = this.op1.numeratorDenominator;
              return [i.abs(), r.abs()];
            }
            return t === "Multiply" ? new Qt(this.engine, this.ops).asNumeratorDenominator() : [this, this.engine.One];
          }
          neg() {
            if (!this.isCanonical) throw new Error("Not canonical");
            return Er(this);
          }
          inv() {
            if (!this.isCanonical) throw new Error("Not canonical");
            if (this.isOne) return this;
            if (this.isNegativeOne) return this;
            if (this.operator === "Sqrt") return this.op1.inv().sqrt();
            if (this.operator === "Divide") return this.op2.div(this.op1);
            if (this.operator === "Power") {
              let t = this.op2.neg();
              return t.operator !== "Negate" ? this.op1.pow(t) : this.engine.function("Power", [this.op1, t]);
            }
            if (this.operator === "Root") {
              let t = this.op2.neg();
              return t.operator !== "Negate" ? this.op1.root(t) : this.engine.function("Root", [this.op1, t]);
            }
            return this.operator === "Exp" ? this.engine.E.pow(this.op1.neg()) : this.operator === "Rational" ? this.op2.div(this.op1) : this.operator === "Negate" ? this.op1.inv().neg() : this.engine._fn("Divide", [this.engine.One, this]);
          }
          abs() {
            if (!this.isCanonical) throw new Error("Not canonical");
            return this.operator === "Abs" || this.operator === "Negate" ? this : this.isNonNegative ? this : this.isNonPositive ? this.neg() : this.engine._fn("Abs", [this]);
          }
          add(t) {
            if (t === 0) return this;
            if (!this.isCanonical) throw new Error("Not canonical");
            return qe(this, this.engine.box(t));
          }
          mul(t) {
            if (!this.isCanonical) throw new Error("Not canonical");
            if (t === 0) return this.engine.Zero;
            if (t === 1) return this;
            if (t === -1) return this.neg();
            if (t instanceof $e) {
              if (t.isZero) return this.engine.Zero;
              if (t.isOne) return this;
              if (t.isNegativeOne) return this.neg();
            }
            return st(this, this.engine.box(t));
          }
          div(t) {
            if (!this.isCanonical) throw new Error("Not canonical");
            return ns(this, t);
          }
          pow(t) {
            return Ye(this, t, { numericApproximation: !1 });
          }
          root(t) {
            if (!this.isCanonical || typeof t != "number" && !t.isCanonical) throw new Error("Not canonical");
            let i = typeof t == "number" ? t : t.im === 0 ? t.re : void 0;
            if (i === 0) return this.engine.NaN;
            if (i === 1) return this;
            if (i === -1) return this.inv();
            if (i === 2) return this.engine.function("Sqrt", [this]);
            if (this.operator === "Power" && i !== void 0) {
              let [r, n] = this.ops;
              return r.pow(n.div(i));
            }
            if (this.operator === "Divide") {
              let [r, n] = this.ops;
              return r.root(t).div(n.root(t));
            }
            if (this.operator === "Negate" && i !== void 0) return i % 2 === 0 ? this.op1.root(t) : this.op1.root(t).neg();
            if (this.operator === "Sqrt") {
              if (i !== void 0) return this.op1.root(i * 2);
              if (typeof t != "number") return this.op1.root(t.mul(2));
            }
            if (this.operator === "Root") {
              let [r, n] = this.ops;
              return r.root(n.mul(t));
            }
            if (this.operator === "Multiply") {
              let r = this.ops.map((n) => n.root(t));
              return st(...r);
            }
            if (this.isNumberLiteral) {
              let r = this.numericValue;
              if (typeof r == "number") {
                if (r < 0) return this.engine.NaN;
                if (r === 0) return this.engine.Zero;
                if (r === 1) return this.engine.One;
                if (i !== void 0) {
                  let n = this.engine.number(Math.pow(r, 1 / i));
                  if (!n.isFinite || n.isInteger) return n;
                }
              } else {
                if (r.isOne) return this.engine.One;
                if (r.isZero) return this.engine.Zero;
                if (i !== void 0) {
                  let n = r.root(i);
                  if (n.isExact) return this.engine.number(n);
                }
              }
            }
            return this.engine._fn("Root", [this, this.engine.box(t)]);
          }
          sqrt() {
            return this.root(2);
          }
          ln(t) {
            let i = t ? this.engine.box(t) : void 0;
            if (!this.isCanonical) throw new Error("Not canonical");
            if (this.is(0)) return this.engine.NegativeInfinity;
            if (this.operator === "Exp") return this.op1;
            if (i && this.isSame(i)) return this.engine.One;
            if (!i && this.isSame(this.engine.E)) return this.engine.One;
            if (this.operator === "Power") {
              let [r, n] = this.ops;
              return r.isSame(this.engine.E) ? n : n.mul(r.ln(i));
            }
            if (this.operator === "Root") {
              let [r, n] = this.ops;
              return n.div(r.ln(i));
            }
            return this.operator === "Sqrt" ? this.op1.ln(i).div(2) : this.operator === "Divide" ? this.op1.ln(i).sub(this.op2.ln(i)) : i && i.type.matches("finite_integer") ? i.re === 10 ? this.engine._fn("Log", [this]) : this.engine._fn("Log", [this, i]) : this.engine._fn("Ln", [this]);
          }
          get complexity() {
            var t;
            if (this.isCanonical) return ((t = this.operatorDefinition) == null ? void 0 : t.complexity) ?? Gi;
          }
          get baseDefinition() {
            if (this._def) return Te(this._def) ? this._def.operator : this._def.value;
          }
          get operatorDefinition() {
            if (this._def) return Te(this._def) ? this._def.operator : void 0;
          }
          get valueDefinition() {
            if (this._def) return Se(this._def) ? this._def.value : void 0;
          }
          get isNumber() {
            if (!this.type.isUnknown) return I(this.type.type, "number");
          }
          get isInteger() {
            if (!this.type.isUnknown) return I(this.type.type, "integer");
          }
          get isRational() {
            if (!this.type.isUnknown) return I(this.type.type, "rational");
          }
          get isReal() {
            if (!this.type.isUnknown) return I(this.type.type, "real");
          }
          get isFunctionExpression() {
            return !0;
          }
          get type() {
            let t = this.isPure && this._ops.every((i) => i.isConstant) ? void 0 : this.engine._generation;
            return Xu(this._type, t, () => new O(ad(this), this.engine._typeResolver)) ?? O.unknown;
          }
          simplify(t) {
            var i;
            return ((i = Dr(this, t).at(-1)) == null ? void 0 : i.value) ?? this;
          }
          evaluate(t) {
            return sd(this.engine, this._computeValue(t))();
          }
          evaluateAsync(t) {
            return od(this.engine, this._computeValueAsync(t))();
          }
          N() {
            return this.evaluate({ numericApproximation: !0 });
          }
          solve(t) {
            let i = as(t ?? this.unknowns);
            return i.length !== 1 ? null : Ju(this, i[0]);
          }
          get isCollection() {
            var i;
            if (!this.isValid) return !1;
            let t = (i = this.baseDefinition) == null ? void 0 : i.collection;
            return !t || t.count !== void 0 && t.iterator, t !== void 0;
          }
          get isIndexedCollection() {
            var t, i;
            return !this.isValid || !((i = (t = this.baseDefinition) == null ? void 0 : t.collection) != null && i.at) ? !1 : this.type.matches("indexed_collection");
          }
          get isLazyCollection() {
            var i, r;
            if (!this.isValid) return !1;
            let t = (i = this.baseDefinition) == null ? void 0 : i.collection;
            return t ? ((r = t == null ? void 0 : t.isLazy) == null ? void 0 : r.call(t, this)) ?? !1 : !1;
          }
          xcontains(t) {
            var i, r, n;
            return (n = (r = (i = this.baseDefinition) == null ? void 0 : i.collection) == null ? void 0 : r.contains) == null ? void 0 : n.call(r, this, t);
          }
          get xsize() {
            var t, i, r;
            return (r = (i = (t = this.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.count) == null ? void 0 : r.call(i, this);
          }
          get isEmptyCollection() {
            var t, i, r;
            if (this.isCollection) return (r = (i = (t = this.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.isEmpty) == null ? void 0 : r.call(i, this);
          }
          get isFiniteCollection() {
            var t, i, r;
            if (this.isCollection) return (r = (i = (t = this.operatorDefinition) == null ? void 0 : t.collection) == null ? void 0 : i.isFinite) == null ? void 0 : r.call(i, this);
          }
          each() {
            var i, r, n;
            let t = (n = (r = (i = this.operatorDefinition) == null ? void 0 : i.collection) == null ? void 0 : r.iterator) == null ? void 0 : n.call(r, this);
            return t ? (function* () {
              let a = t.next();
              for (; !a.done; ) yield a.value, a = t.next();
            })() : (function* () {
            })();
          }
          at(t) {
            var i, r, n;
            return (n = (r = (i = this.operatorDefinition) == null ? void 0 : i.collection) == null ? void 0 : r.at) == null ? void 0 : n.call(r, this, t);
          }
          get(t) {
            var i, r, n, a, s, o;
            if (typeof t == "string") return (n = (r = (i = this.operatorDefinition) == null ? void 0 : i.collection) == null ? void 0 : r.at) == null ? void 0 : n.call(r, this, t);
            if (t.string) return (o = (s = (a = this.operatorDefinition) == null ? void 0 : a.collection) == null ? void 0 : s.at) == null ? void 0 : o.call(s, this, t.string);
          }
          indexWhere(t) {
            var r, n;
            if ((n = (r = this.operatorDefinition) == null ? void 0 : r.collection) != null && n.indexWhere) return this.operatorDefinition.collection.indexWhere(this, t);
            if (!this.isIndexedCollection || !this.isFiniteCollection) return;
            let i = 0;
            for (let a of this.each()) {
              if (t(a)) return i;
              i += 1;
            }
          }
          subsetOf(t, i) {
            var r, n, a;
            return ((a = (n = (r = this.operatorDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.subsetOf) == null ? void 0 : a.call(n, this, t, i)) ?? !1;
          }
          _computeValue(t) {
            return () => {
              var l, u;
              if (!this.isValid || !this._def) return this;
              let i = (t == null ? void 0 : t.numericApproximation) ?? !1, r = (t == null ? void 0 : t.materialization) ?? !1;
              if (Se(this._def)) return ec(this, this._def.value, t);
              let n = this._def.operator;
              if (n.broadcastable && this.ops.some((c) => We(c))) {
                let c = ol(this._ops);
                if (!c) return this.engine.Nothing;
                let f = [];
                for (; ; ) {
                  let { done: p, value: g } = c.next();
                  if (p) break;
                  f.push(this.engine._fn(this.operator, g).evaluate(t));
                }
                return f.length === 0 ? this.engine.Nothing : f.length === 1 ? f[0] : this.engine._fn("List", f);
              }
              if (r !== !1 && !n.evaluate && this.isLazyCollection) return ld(this, n, t);
              let a = Yu(this, (c) => c.evaluate(t)), s = this._localScope !== void 0 || (t == null ? void 0 : t.withArguments);
              if (s && (this.engine._pushEvalContext(this._localScope ?? { parent: (l = this.engine.context) == null ? void 0 : l.lexicalScope, bindings: /* @__PURE__ */ new Map() }), t == null ? void 0 : t.withArguments)) for (let [c, f] of Object.entries(t.withArguments)) this.engine.context.values[c] = f;
              let o = (u = n.evaluate) == null ? void 0 : u.call(n, a, { numericApproximation: i, engine: this.engine, materialization: r });
              return s && this.engine._popEvalContext(), o ?? this.engine.function(this._operator, a);
            };
          }
          _computeValueAsync(t) {
            return async () => {
              var u, c, f;
              if (!this.isValid || !this._def) return this;
              let i = (t == null ? void 0 : t.numericApproximation) ?? !1;
              if (Se(this._def)) return ec(this, this._def.value, t);
              let r = this._def.operator;
              if (r != null && r.broadcastable && this.ops.some((p) => We(p))) {
                let p = ol(this._ops);
                if (!p) return this.engine.Nothing;
                let g = [];
                for (; ; ) {
                  let { done: x, value: _ } = p.next();
                  if (x) break;
                  g.push(this.engine._fn(this.operator, _).evaluateAsync(t));
                }
                return g.length === 0 ? this.engine.Nothing : g.length === 1 ? g[0] : Promise.all(g).then((x) => this.engine._fn("List", x));
              }
              let n = await Yg(this, async (p) => await p.evaluateAsync(t)), a = this._localScope !== void 0 || (t == null ? void 0 : t.withArguments);
              if (a && (this.engine._pushEvalContext(this._localScope ?? { parent: (u = this.engine.context) == null ? void 0 : u.lexicalScope, bindings: /* @__PURE__ */ new Map() }), t == null ? void 0 : t.withArguments)) for (let [p, g] of Object.entries(t.withArguments)) this.engine.context.values[p] = g;
              let s = this.engine, o = { numericApproximation: i, engine: s, signal: t == null ? void 0 : t.signal, eager: t == null ? void 0 : t.materialization }, l = ((c = r.evaluateAsync) == null ? void 0 : c.call(r, n, o)) ?? ((f = r.evaluate) == null ? void 0 : f.call(r, n, o));
              return a && this.engine._popEvalContext(), Promise.resolve(l).then((p) => p ?? s.function(this._operator, n));
            };
          }
        };
        function ad(e) {
          if (!e.isValid) return "error";
          if (e.operator === "Function") {
            let i = e.ops[0].type, r = e.ops.slice(1);
            return K(`(${r.map((n) => "unknown").join(", ")}) -> ${i}`, e.engine._typeResolver);
          }
          let t = e.operatorDefinition;
          if (t) {
            let i = t.signature instanceof O ? t.signature.type : typeof t.signature == "string" ? K(t.signature, e.engine._typeResolver) : t.signature, r = ai(i) ?? "unknown";
            if (typeof t.type == "function") {
              let n = t.type(e.ops, { engine: e.engine });
              n && (n instanceof O ? r = n.type : r = K(n, e.engine._typeResolver) ?? r);
            }
            return r;
          }
          return e.valueDefinition ? ai(e.valueDefinition.type.type) ?? "unknown" : "unknown";
        }
        function sd(e, t) {
          return () => {
            if (e._deadline === void 0) {
              e._deadline = Date.now() + e.timeLimit;
              let i = t();
              return e._deadline = void 0, i;
            }
            return t();
          };
        }
        function od(e, t) {
          return async () => {
            if (e._deadline === void 0) {
              e._deadline = Date.now() + e.timeLimit;
              let i = await t();
              return e._deadline = void 0, i;
            }
            return t();
          };
        }
        function ec(e, t, i) {
          let r = t.isConstant ? t.value : e.engine._getSymbolValue(e.operator);
          if (r && !r.type.matches("function")) return r.isValid ? e.engine.typeError("function", r.type, r.toString()) : e;
          let n = e.ops.map((a) => a.evaluate(i));
          return !r || r.type.isUnknown ? e.engine.function(e.operator, n) : ki(r, n);
        }
        function ld(e, t, i) {
          var l, u;
          if (!e.isValid || (i == null ? void 0 : i.materialization) === !1) return e;
          let r = (i == null ? void 0 : i.materialization) ?? !1;
          typeof r == "boolean" && (r = nd);
          let n = e.isIndexedCollection, a = e.isFiniteCollection, s = [];
          if (!e.isEmptyCollection) if (!n || !a) {
            let c = typeof r == "number" ? r : r[0], f = e.each();
            for (let p of f) {
              if (s.length === c) {
                f.next().done || s.push(e.engine.symbol("ContinuationPlaceholder"));
                break;
              }
              s.push(p.evaluate(i));
            }
          } else {
            let [c, f] = typeof r == "number" ? [Math.ceil(r / 2), r - Math.ceil(r / 2)] : r, p = 1, g = e.each();
            for (let _ of g) if (s.push(_.evaluate(i)), p += 1, p > c) break;
            let x = e.xsize;
            if (x === void 0 || x <= c) (x === void 0 || s.length < x) && s.push(e.engine.symbol("ContinuationPlaceholder"));
            else {
              let _ = Math.max(c + 1, x - f + 1);
              for (x > c + f && s.push(e.engine.symbol("ContinuationPlaceholder")), p = _; p <= x; ) {
                let E = e.at(p);
                if (!E) break;
                s.push(E.evaluate(i)), p += 1;
              }
            }
          }
          let o = (u = (l = t.collection) == null ? void 0 : l.elttype) == null ? void 0 : u.call(l, e);
          return o && I(o, "tuple<string, any>") ? e.engine.function("Dictionary", s) : n ? e.engine._fn("List", s) : e.engine.function("Set", [...s]);
        }
        var Wn = class Sc extends (fc = De, cc = Symbol.toStringTag, fc) {
          constructor(i, r, n) {
            super(i, n);
            d(this, cc, "[BoxedString]");
            d(this, "_string");
            d(this, "_utf8Buffer");
            d(this, "_unicodeScalarValues");
            this._string = r.normalize();
          }
          get json() {
            return Rt(this._string) && !si(this._string) ? this._string : `'${this._string}'`;
          }
          get hash() {
            return Yi("String" + this._string);
          }
          get operator() {
            return "String";
          }
          get isPure() {
            return !0;
          }
          get isCanonical() {
            return !0;
          }
          set isCanonical(i) {
          }
          get value() {
            return this;
          }
          get type() {
            return O.string;
          }
          get complexity() {
            return 19;
          }
          get string() {
            return this._string;
          }
          get buffer() {
            if (this._utf8Buffer === void 0) {
              let i = new TextEncoder();
              this._utf8Buffer = i.encode(this._string);
            }
            return this._utf8Buffer;
          }
          get unicodeScalars() {
            return this._unicodeScalarValues === void 0 && (this._unicodeScalarValues = ud(this._string)), this._unicodeScalarValues;
          }
          match(i, r) {
            return Qi(i) || (i = this.engine.box(i, { canonical: !1 })), er(i) ? { [tr(i)]: this } : i instanceof Sc && this._string === i._string ? {} : null;
          }
        };
        function ud(e) {
          let t = [];
          for (let i = 0; i < e.length; i++) {
            let r = e.codePointAt(i);
            t.push(r), r > 65535 && i++;
          }
          return t;
        }
        var tc = class Os extends (hc = De, pc = Symbol.toStringTag, hc) {
          constructor(i, r, n) {
            super(i, n == null ? void 0 : n.metadata);
            d(this, pc, "[BoxedDictionary]");
            d(this, "_keyValues", {});
            d(this, "_type");
            r instanceof De ? this._initFromExpression(r, n) : this._initFromRecord(r, n);
          }
          _initFromRecord(i, r) {
            for (let n in i) {
              if (typeof n != "string") throw new Error(`Dictionary keys must be strings, but got ${typeof n}`);
              if (n.length === 0) throw new Error("Dictionary keys must not be empty strings");
              i[n] instanceof De ? this._keyValues[n] = i[n] : this._keyValues[n] = this.engine.box(i[n], r);
            }
          }
          _initFromExpression(i, r) {
            if (i instanceof Os) {
              Object.assign(this._keyValues, i._keyValues);
              return;
            }
            if (i.operator === "Tuple" || i.operator === "Pair" || i.operator === "KeyValuePair") {
              if (i.nops !== 2) throw new Error(`Expected a key/value pair, got ${i.nops} elements`);
              let [n, a] = i.ops, s;
              if (n.string) s = n.string;
              else if (n.symbol) s = n.symbol;
              else throw new Error(`Expected a string key, got ${n.type}`);
              this._keyValues[s] = a.canonical;
              return;
            }
            if (i.operator === "Dictionary") {
              for (let n of i.ops) if (n.operator === "KeyValuePair" || n.operator === "Pair" || n.operator === "Tuple") {
                let [a, s] = n.ops, o;
                if (a.string) o = a.string;
                else if (a.symbol) o = a.symbol;
                else return;
                this._keyValues[o] = s.canonical;
              } else throw new Error(`Expected a key/value pair, got ${n.type}`);
              return;
            }
          }
          get json() {
            return ["Dictionary", { dict: Object.fromEntries(Object.entries(this._keyValues).map(([i, r]) => [i, r.json])) }];
          }
          get hash() {
            return Yi("Dictionary" + JSON.stringify(this._keyValues));
          }
          get operator() {
            return "Dictionary";
          }
          get type() {
            if (this._type) return this._type;
            let i = Qe(...Object.values(this._keyValues).map((r) => r.type.type));
            return this._type = this.engine.type(`dictionary<${i}>`), this._type;
          }
          get isPure() {
            return !0;
          }
          get isCanonical() {
            return !0;
          }
          set isCanonical(i) {
          }
          get value() {
          }
          get complexity() {
            return 1e3;
          }
          get isCollection() {
            return !0;
          }
          get isIndexedCollection() {
            return !1;
          }
          get isLazyCollection() {
            return !1;
          }
          xcontains(i) {
          }
          get xsize() {
            return Object.keys(this._keyValues).length;
          }
          get isEmptyCollection() {
            return Object.keys(this._keyValues).length === 0;
          }
          get isFiniteCollection() {
            return !0;
          }
          each() {
            let i = this.engine;
            return (function* (r) {
              for (let [n, a] of Object.entries(r._keyValues)) yield i.tuple(i.string(n), a);
            })(this);
          }
          get(i) {
            return this._keyValues[i];
          }
          has(i) {
            return this._keyValues.hasOwnProperty(i);
          }
          get keys() {
            return Object.keys(this._keyValues);
          }
          get entries() {
            return Object.entries(this._keyValues);
          }
          get values() {
            return Object.values(this._keyValues);
          }
          match(i, r) {
            if (er(i)) return { [tr(i)]: this };
            if (!(i instanceof Os)) return null;
            let n = null, a = Object.keys(i._keyValues);
            for (let s of a) {
              if (!this._keyValues.hasOwnProperty(s)) return null;
              let o = this._keyValues[s], l = i._keyValues[s];
              if (!o.match(l)) return null;
              if (er(i._keyValues[s])) {
                let u = tr(i._keyValues[s]);
                u && (n = { ...n ?? {}, [u]: o });
              }
            }
            return n;
          }
        };
        function Cs(e, t, i) {
          if (t instanceof De) return t;
          if (t = re(t), typeof t == "string") return Ft(e, t, i);
          if (Array.isArray(t)) {
            let [r, ...n] = t;
            return new Oe(e, r, n.map((a) => Cs(e, a, i)), { canonical: !1 });
          }
          if (typeof t == "object") {
            if ("fn" in t) return Cs(e, t.fn, i);
            if ("str" in t) return new Wn(e, t.str);
            if ("sym" in t) return Ft(e, t.sym, i);
            if ("num" in t) return Ft(e, t.num, i);
          }
          return Ft(e, t, i);
        }
        function qs(e, t, i, r) {
          if (r = r ? { ...r } : {}, "canonical" in r || (r.canonical = !0), !nt(t)) throw new Error(`Unexpected operator: "${t}" is not a valid symbol: ${xi(t)}`);
          let n = r.structural ?? !1;
          if (t === "Hold") return new Oe(e, "Hold", [Cs(e, i[0], r)], { ...r, canonical: !0, structural: n });
          if (t === "Error" || t === "ErrorCode") return new Oe(e, t, i.map((a) => e.box(a, { canonical: !1 })), { metadata: r == null ? void 0 : r.metadata, canonical: !0 });
          if (t === "Number" && i.length === 1) return Ft(e, i[0], r);
          if (n === !1 && r.canonical === !0) {
            if ((t === "Divide" || t === "Rational") && i.length === 2) {
              let a = Bi(i[0]);
              if (a !== null) {
                let s = Bi(i[1]);
                if (s !== null) return e.number([a, s], r);
              }
              t = "Divide";
            }
            if (t === "Complex") {
              if (i.length === 1) {
                let a = i[0];
                if (a instanceof De && a.isNumberLiteral) return e.number(e.complex(0, a.re), r);
                let s = J(i[0]);
                return s !== null && s !== 0 ? e.number(e.complex(0, s), r) : e.box(a).mul(e.I);
              }
              if (i.length === 2) {
                let a = i[0] instanceof De ? i[0].re : J(i[0]), s = i[1] instanceof De ? i[1].re : J(i[1]);
                return s !== null && a !== null && !isNaN(s) && !isNaN(a) ? s === 0 && a === 0 ? e.Zero : s !== 0 ? e.number(e._numericValue({ re: a, im: s }), r) : Ft(e, i[0], r) : Ft(e, i[0], r).add(Ft(e, i[1], r).mul(e.I));
              }
              throw new Error("Expected one or two arguments with Complex expression");
            }
            if (t === "Negate" && i.length === 1) {
              let a = i[0];
              if (typeof a == "number") return e.number(-a, r);
              if (a instanceof te) return e.number(a.neg(), r);
              let s = e.box(a, r), o = s.numericValue;
              if (o !== null) return e.number(typeof o == "number" ? -o : o.neg(), r);
              i = [s];
            }
          }
          return r.canonical === !0 ? cd(e, t, i, r.metadata, r.scope) : $r(new Oe(e, t, i.map((a) => Ft(e, a, { canonical: r.canonical, structural: n, scope: r.scope })), { metadata: r.metadata, canonical: !1, structural: n, scope: r.scope }), r.canonical ?? !1, r.scope);
        }
        function Ft(e, t, i) {
          if (t == null) return e.error("missing");
          if (t instanceof $e) return pd(e, t);
          if (t instanceof De) return $r(t, (i == null ? void 0 : i.canonical) ?? !0, i == null ? void 0 : i.scope);
          i = i ? { ...i } : {}, "canonical" in i || (i.canonical = !0);
          let r = i.canonical === !0, n = i.structural ?? !1;
          if (Array.isArray(t)) {
            if (typeof t[0] != "string") throw new Error(`The first element of an array should be a string (the function name): ${JSON.stringify(t, void 0, 4)}`);
            return $r(qs(e, t[0], t.slice(1), { canonical: r, structural: n, scope: i == null ? void 0 : i.scope }), (i == null ? void 0 : i.canonical) ?? !0, i == null ? void 0 : i.scope);
          }
          if (typeof t == "number" || t instanceof te || t instanceof Y) return e.number(t);
          if (typeof t == "string") {
            if (Rt(t)) {
              let a = V(t);
              if (!a || !nt(a)) return e.error("invalid-symbol", t);
              let s = r || i.canonical !== !1;
              return e.symbol(a, { canonical: s });
            }
            return si(t) ? e.number(t) : (Po(t), new Wn(e, ae(t)));
          }
          if (typeof t == "object") {
            if ("fn" in t) {
              let [a, ...s] = t.fn;
              return $r(qs(e, a, s, { canonical: r, structural: n }), i.canonical, i.scope);
            }
            if ("str" in t) return new Wn(e, t.str);
            if ("sym" in t) return e.symbol(t.sym, { canonical: r });
            if ("num" in t) return e.number(t, { canonical: r });
            if ("dict" in t) return new tc(e, t.dict, { canonical: r });
            throw new Error(`Unexpected MathJSON object: ${JSON.stringify(t, void 0, 4)}`);
          }
          return e.symbol("Undefined");
        }
        function cd(e, t, i, r, n) {
          let a = fd(e, t, i, r, n);
          if (a) return a;
          if (t === "List") {
            let f = i.map((g) => e.box(g, { canonical: !1 })), p = dg("List", f);
            return p && p.dtype ? new Du(e, { ops: Ht(e, f, n), shape: p.shape, dtype: p.dtype }, { metadata: r }) : new Oe(e, "List", Ht(e, f, n), { canonical: !0 });
          }
          if (t === "Dictionary") {
            let f = i.map((p) => e.box(p, { canonical: !1 }));
            return new tc(e, e._fn("Dictionary", f), { canonical: !0 });
          }
          let s = e.lookupDefinition(t);
          if (!s) return e.declare(t, { type: "function", inferred: !0 }), new Oe(e, t, Me($i(e, i)), { metadata: r, canonical: !0 });
          if (Se(s)) return new Oe(e, t, Me($i(e, i)), { metadata: r, canonical: !0 });
          let o = s.operator;
          if (n ?? (n = o.scoped ? { parent: e.context.lexicalScope, bindings: /* @__PURE__ */ new Map() } : void 0), o.lazy) {
            let f = i.map((p) => e.box(p, { canonical: !1 }));
            if (o.canonical) {
              try {
                if (a = o.canonical(f, { engine: e, scope: n }), a) return a;
              } catch (p) {
                console.error(p.message);
              }
              return a = new Oe(e, t, f, { metadata: r, canonical: !1 }), a;
            }
            return a = new Oe(e, t, Dn(e, f, o.signature.type, o.lazy, o.broadcastable) ?? f, { metadata: r, canonical: !0, scope: n }), a;
          }
          let l = i.map((f) => e.box(f));
          if (o.canonical) {
            try {
              let f = o.canonical(l, { engine: e, scope: n });
              if (f) return f;
            } catch (f) {
              console.error(f.message);
            }
            return new Oe(e, t, l, { metadata: r, canonical: !1 });
          }
          let u = Me(l, o.associative ? t : void 0), c = Dn(e, u, o.signature.type, o.lazy, o.broadcastable);
          if (c) return new Oe(e, t, c, { metadata: r, canonical: !0, scope: n });
          if (u.length === 1 && u[0].operator === t) {
            if (o.involution) return u[0].op1;
            if (o.idempotent) return new Oe(e, t, l[0].ops, { metadata: r, canonical: !0, scope: n });
          }
          return new Oe(e, t, Pa(t, u), { metadata: r, canonical: !0, scope: n });
        }
        function fd(e, t, i, r, n) {
          let a = [];
          if (t === "Add" || t === "Multiply") a = ct(e, $i(e, i, n), { flatten: t });
          else if (t === "Negate" || t === "Square" || t === "Sqrt" || t === "Exp") a = ct(e, $i(e, i, n), 1);
          else if (t === "Ln" || t === "Log") a = ct(e, $i(e, i, n)), a.length === 0 && (a = [e.error("missing")]);
          else if (t === "Power" || t === "Root") a = ct(e, $i(e, i, n), 2);
          else if (t === "Divide") a = ct(e, $i(e, i, n)), a.length === 0 && (a = [e.error("missing"), e.error("missing")]), a.length === 1 && (a = [a[0], e.error("missing")]);
          else return null;
          if (!a.every((s) => s.isValid)) return new Oe(e, t, a, { metadata: r, canonical: !0 });
          if (t === "Add") return Jt(e, a);
          if (t === "Negate") return Am(a[0]);
          if (t === "Multiply") return Xe(e, a);
          if (t === "Divide") return a.length === 2 ? pi(...a) : a.slice(1).reduce((s, o) => pi(s, o), a[0]);
          if (t === "Exp") return Zi(e.E, a[0]);
          if (t === "Square") return Zi(a[0], e.number(2));
          if (t === "Power") return Zi(a[0], a[1]);
          if (t === "Root") return Nr(a[0], a[1]);
          if (t === "Sqrt") return Nr(a[0], 2);
          if (t === "Ln" || t === "Log") {
            if (a.length > 0) {
              if (a[0].is(1)) return e.Zero;
              if (a.length === 1) return new Oe(e, t, a, { metadata: r, canonical: !0 });
            }
            return new Oe(e, "Log", a, { metadata: r, canonical: !0 });
          }
          return null;
        }
        function pd(e, t) {
          if (t.isZero) return e.Zero;
          if (t.isOne) return e.One;
          if (t.isNegativeOne) return e.NegativeOne;
          if (t.isNaN) return e.NaN;
          if (t.isNegativeInfinity) return e.NegativeInfinity;
          if (t.isPositiveInfinity) return e.PositiveInfinity;
          if (t = t.asExact ?? t, !t.isExact) {
            let a = t.im;
            return a === 0 ? e.number(t.bignumRe ?? t.re) : t.re === 0 ? e.number(e.complex(0, a)) : t.bignumRe !== void 0 && !An(t.bignumRe) ? Jt(e, [e.number(t.bignumRe), e.number(e.complex(0, a))]) : e.number(e.complex(t.re, t.im));
          }
          let i = [], r = t;
          if (r.sign !== 0) if (r.radical === 1) i.push(e.number(r.rational));
          else {
            let a = r.rational, s = e.function("Sqrt", [e.number(r.radical)]);
            if (lt(a)) i.push(s);
            else {
              let [o, l] = a;
              l === 1 ? o === 1 ? i.push(s) : i.push(e.function("Multiply", [e.number(o), s])) : o === 1 ? i.push(e.function("Divide", [s, e.number(l)])) : i.push(e.function("Divide", [e.function("Multiply", [e.number(o), s]), e.number(l)]));
            }
          }
          let n;
          return t.im === 0 ? i.length === 0 ? e.Zero : (n = i.length === 1 ? i[0] : Xe(e, i), n) : i.length === 0 ? e.number(e.complex(0, t.im)) : (n = i.length === 1 ? i[0] : Xe(e, i), Jt(e, [n, e.number(e.complex(0, t.im))]));
        }
        function $i(e, t, i) {
          return t.every((r) => r instanceof De && r.isCanonical) ? t : t.map((r) => e.box(r, { scope: i }));
        }
        var ic = class Tc {
          constructor(t) {
            d(this, "_items");
            t ? t instanceof Tc ? this._items = new Map(t._items) : this._items = new Map(t) : this._items = /* @__PURE__ */ new Map();
          }
          has(t) {
            for (let i of this._items.keys()) if (i.isSame(t)) return !0;
            return !1;
          }
          get(t) {
            for (let [i, r] of this._items) if (i.isSame(t)) return r;
          }
          clear() {
            this._items.clear();
          }
          set(t, i) {
            for (let r of this._items.keys()) if (r.isSame(t)) {
              this._items.set(r, i);
              return;
            }
            this._items.set(t, i);
          }
          delete(t) {
            this._items.delete(t);
          }
          [Symbol.iterator]() {
            return this._items.entries();
          }
          entries() {
            return this._items.entries();
          }
        }, ht = class extends De {
          constructor(t, i, r) {
            super(t, r == null ? void 0 : r.metadata);
            d(this, "_value");
            d(this, "_hash");
            i instanceof $e || typeof i == "number" ? this._value = i : this._value = t._numericValue(i);
          }
          get hash() {
            return this._hash ?? (this._hash = Yi(this._value.toString())), this._hash;
          }
          get json() {
            let t = this._value;
            return typeof t == "number" ? Number.isNaN(t) ? "NaN" : Number.isFinite(t) ? t : t > 0 ? "PositiveInfinity" : "NegativeInfinity" : t.toJSON();
          }
          get operator() {
            return "Number";
          }
          get isPure() {
            return !0;
          }
          get isCanonical() {
            return !0;
          }
          set isCanonical(t) {
          }
          get complexity() {
            return 1;
          }
          valueOf() {
            return typeof this._value == "number" ? this._value : this._value.N().valueOf();
          }
          get numericValue() {
            return this._value;
          }
          get isNumberLiteral() {
            return !0;
          }
          get re() {
            return typeof this._value == "number" ? this._value : this._value.re;
          }
          get im() {
            return typeof this._value == "number" ? 0 : this._value.im;
          }
          get bignumRe() {
            if (typeof this._value != "number") return this._value.bignumRe;
          }
          get bignumIm() {
            return typeof this._value == "number" ? this.engine._BIGNUM_ZERO : this.engine.bignum(this._value.im);
          }
          neg() {
            let t = this._value;
            return t === 0 ? this : typeof t == "number" ? this.engine.number(-t) : this.engine.number(t.neg());
          }
          inv() {
            return typeof this._value == "number" ? Math.abs(this._value) === 1 ? this : Number.isInteger(this._value) ? this.engine.number(this.engine._numericValue({ rational: [1, this._value] })) : this.engine.number(1 / this._value) : Math.abs(this.re) === 1 && this.im === 0 ? this : this.engine.number(this._value.inv());
          }
          abs() {
            return this.isPositive ? this : typeof this._value == "number" ? this.engine.number(-this._value) : this.engine.number(this._value.abs());
          }
          add(t) {
            let i = this.engine;
            return this.is(0) ? i.box(t) : typeof t == "number" ? t === 0 ? this : typeof this._value == "number" ? i.number(this._value + t) : i.number(this._value.add(t)) : t.numericValue !== null ? typeof this._value == "number" ? typeof t.numericValue == "number" ? i.number(this._value + t.numericValue) : i.number(t.numericValue.add(this._value)) : i.number(this._value.add(t.numericValue)) : qe(this, t.canonical);
          }
          mul(t) {
            if (this.is(1)) return this.engine.box(t);
            if (this.is(-1)) return this.engine.box(t).neg();
            let i = this.engine;
            return typeof t == "number" ? t === 1 ? this : t === 0 || this.is(0) ? this.engine.Zero : t === -1 ? this.neg() : i.number(typeof this._value == "number" ? this._value * t : this._value.mul(t)) : typeof this._value == "number" && typeof t == "number" ? i.number(this._value * t) : t instanceof $e ? this.is(1) ? i.number(t) : this.is(-1) ? i.number(t.neg()) : i.number(t.mul(this._value)) : t.numericValue !== null ? i.number(i._numericValue(this._value).mul(t.numericValue)) : st(this, t);
          }
          div(t) {
            return ns(this, t);
          }
          pow(t) {
            return Ye(this, t, { numericApproximation: !1 });
          }
          root(t) {
            if (typeof t == "number") {
              if (t === 0) return this.engine.NaN;
              if (t === 1) return this;
              if (t === -1) return this.inv();
              if (t === 2) return this.sqrt();
              if (this.isNegative) {
                if (t % 2 === 1) return this.neg().root(t).neg();
                if (t % 2 === 0) return this.neg().root(t);
              }
            } else {
              if (t = t.canonical, t.is(0)) return this.engine.NaN;
              if (t.is(1)) return this;
              if (t.is(-1)) return this.inv();
              if (t.is(2)) return this.sqrt();
              if (this.isNegative) {
                if (t.isOdd) return this.neg().root(t).neg();
                if (t.isEven) return this.neg().root(t);
              }
            }
            let i = typeof t == "number" ? t : t.re;
            if (Number.isInteger(i)) if (typeof this._value == "number") {
              let r = this._value ** (1 / i);
              if (Number.isInteger(r)) return this.engine.number(r);
            } else {
              let r = this._value.root(i);
              if (I(r.type, "integer")) return this.engine.number(r);
            }
            return this.engine._fn("Root", [this, this.engine.box(t)]);
          }
          sqrt() {
            return typeof this._value == "number" ? this._value === 0 || this._value === 1 ? this : this._value === -1 ? this.engine.I : this._value > 0 && Number.isInteger(this._value) && this._value < ie ? this.engine.number(this.engine._numericValue({ radical: this._value })) : this.engine.number(this.engine._numericValue(this._value).sqrt()) : this.is(0) || this.is(1) ? this : this.engine.number(this._value.sqrt());
          }
          ln(t) {
            let i = t ? this.engine.box(t) : void 0;
            if (this.is(0)) return this.engine.NegativeInfinity;
            if (i && this.isSame(i)) return this.engine.One;
            if ((!i || i.symbol === "ExponentialE") && this.symbol === "ExponentialE") return this.engine.One;
            let r = this.re;
            if (Number.isInteger(r) && r > 0) {
              let n = this.engine, [a, s] = ma(r, 3);
              if (a !== 1) return n.number(a).ln(i).mul(3).add(n.number(s).ln(i));
              if ([a, s] = ma(r, 2), a !== 1) return n.number(a).ln(i).mul(2).add(n.number(s).ln(i));
            }
            return i && i.isInteger ? typeof this._value == "number" ? this.engine.number(Math.log(this._value) / Math.log(i.re)) : this.engine.number(this._value.ln(i.re)) : i === void 0 ? typeof this._value == "number" ? this.engine.number(Math.log(this._value)) : this.engine.number(this._value.ln()) : this.engine._fn("Ln", [this]);
          }
          get value() {
            return this;
          }
          get type() {
            return typeof this._value == "number" ? Number.isNaN(this._value) ? O.number : Number.isFinite(this._value) ? Number.isInteger(this._value) ? O.finite_integer : O.finite_real : O.non_finite_number : new O(this._value.type, this.engine._typeResolver);
          }
          get sgn() {
            if (this._value === 0) return "zero";
            let t;
            return typeof this._value == "number" ? t = Math.sign(this._value) : t = this._value.sgn(), t === void 0 || Number.isNaN(t) ? "unsigned" : t === 0 ? "zero" : t > 0 ? "positive" : "negative";
          }
          get numerator() {
            return typeof this._value == "number" ? this : this.engine.number(this._value.numerator);
          }
          get denominator() {
            return typeof this._value == "number" ? this.engine.One : this.engine.number(this._value.denominator);
          }
          get numeratorDenominator() {
            if (typeof this._value == "number") return [this, this.engine.One];
            let t = this.engine;
            return [t.number(this._value.numerator), t.number(this._value.denominator)];
          }
          subs(t, i) {
            return this.isStructural ? this : this.structural.subs(t, i);
          }
          replace(t, i) {
            var r;
            return ((r = Ar(this.structural, t, i).at(-1)) == null ? void 0 : r.value) ?? null;
          }
          match(t, i) {
            return Es(this.structural, t, i);
          }
          get isPositive() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value > 0 : As(this.sgn);
          }
          get isNonNegative() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value >= 0 : Is(this.sgn);
          }
          get isNegative() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value < 0 : Ms(this.sgn);
          }
          get isNonPositive() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value <= 0 : $s(this.sgn);
          }
          get isOdd() {
            if (this.is(1) || this.is(-1)) return !0;
            if (this.is(0)) return !1;
            if (!this.isFinite || !this.isInteger) return;
            if (typeof this._value == "number") return this._value % 2 !== 0;
            let [t, i] = [this._value.numerator, this._value.denominator];
            return i.isOne ? t.re % 2 !== 0 : t.re % 2 !== 0 && i.re % 2 === 0;
          }
          get isEven() {
            let t = this.isOdd;
            return t !== void 0 ? !t : void 0;
          }
          get isInfinity() {
            return typeof this._value == "number" ? !Number.isFinite(this._value) && !Number.isNaN(this._value) : Number.isFinite(this._value.im) ? this._value.isPositiveInfinity || this._value.isNegativeInfinity : !0;
          }
          get isNaN() {
            return typeof this._value == "number" ? Number.isNaN(this._value) : this._value.isNaN;
          }
          get isFinite() {
            return this.isInfinity === !1 && this.isNaN === !1;
          }
          get isNumber() {
            return !0;
          }
          get isInteger() {
            return typeof this._value == "number" ? Number.isInteger(this._value) : I(this._value.type, "integer");
          }
          get isRational() {
            return typeof this._value == "number" ? Number.isInteger(this._value) : I(this._value.type, "rational");
          }
          get isReal() {
            return typeof this._value == "number" ? !0 : I(this._value.type, "real");
          }
          is(t) {
            return typeof t == "number" ? typeof this._value == "number" ? Object.is(this._value, t) : this._value.isNaN ? Object.is(t, NaN) : this._value.eq(t) : typeof t == "bigint" ? typeof this._value == "number" ? Pe(this._value) === t : this._value.eq(this.engine._numericValue(t)) : typeof t == "boolean" ? !1 : this.isSame(t);
          }
          get canonical() {
            return this;
          }
          get isStructural() {
            return typeof this._value == "number" || this.type.matches("rational") ? !0 : !(this._value instanceof Ve);
          }
          get structural() {
            return this.isStructural ? this : this.engine.box(this.json, { canonical: !1, structural: !0 });
          }
          toNumericValue() {
            let t = this._value;
            return typeof t == "number" ? [this.engine._numericValue(t), this.engine.One] : [t, this.engine.One];
          }
          simplify(t) {
            return Dr(this.structural, t).at(-1).value ?? this;
          }
          evaluate(t) {
            return t != null && t.numericApproximation ? this.N() : this;
          }
          N() {
            let t = this._value;
            if (typeof t == "number") return this;
            let i = t.N();
            return t === i ? this : this.engine.number(i);
          }
        };
        function Ds(e, t) {
          if (t == null) return NaN;
          if (t instanceof $e) return t;
          if (typeof t == "number") return Number.isInteger(t) && t >= -ie && t <= ie || !Number.isFinite(t) ? t : e._numericValue(t);
          if (t instanceof te) {
            let i = t.toNumber();
            return t.isInteger() && Math.abs(i) <= ie ? i : t.isNaN() ? NaN : t.isFinite() ? e._numericValue(t) : i > 0 ? 1 / 0 : -1 / 0;
          }
          if (typeof t == "bigint") return t >= -ie && t <= ie ? Number(t) : e._numericValue(t);
          if (t instanceof Y) return t.im === 0 ? Ds(e, t.re) : t.isNaN() ? NaN : !t.isFinite() && t.im === 0 ? t.re > 0 ? 1 / 0 : -1 / 0 : e._numericValue({ re: t.re, im: t.im });
          if (typeof t == "object" && "num" in t) {
            if (typeof t.num == "number") return Ds(e, t.num);
            if (typeof t.num != "string") throw new Error("MathJSON `num` property should be a string of digits");
            return rc(e, t.num);
          }
          if (typeof t == "string") return rc(e, t);
          if (t[1] == 0) return NaN;
          if (typeof t[1] == "number" && !Number.isFinite(t[1])) return Number.isFinite(t[0]) ? 0 : NaN;
          if (typeof t[0] == "number" && !Number.isFinite(t[0])) {
            let i = t[0] > 0 ? 1 : -1;
            return t[0] > 0 ? i > 0 ? 1 / 0 : -1 / 0 : t[0] < 0 ? i > 0 ? -1 / 0 : 1 / 0 : NaN;
          }
          return e._numericValue(t);
        }
        function rc(e, t) {
          if (t = t.toLowerCase(), /[0-9][nd]$/.test(t) && (t = t.slice(0, -1)), t = t.replace(/[\u0009-\u000d\u0020\u00a0]/g, ""), t === "nan") return NaN;
          if (t === "infinity" || t === "+infinity" || t === "oo" || t === "+oo") return Number.POSITIVE_INFINITY;
          if (t === "-infinity" || t === "-oo") return Number.NEGATIVE_INFINITY;
          if (t === "0") return 0;
          if (t === "1") return 1;
          if (t === "-1") return -1;
          if (/\([0-9]+\)/.test(t)) {
            let [r, n, a, s] = t.match(/(.+)\(([0-9]+)\)(.+)?$/) ?? [];
            t = n + a.repeat(Math.ceil(e.precision / a.length)) + (s ?? "");
          }
          let i = Pe(t);
          return i !== null ? i >= -ie && i <= ie ? Number(i) : e._numericValue(i) : e._numericValue(e.bignum(t));
        }
        var Hn = class extends De {
          constructor(t, i, r) {
            super(t, r == null ? void 0 : r.metadata);
            d(this, "_hash");
            d(this, "_id");
            d(this, "_def");
            nt(i), `${i}${xi(i)}`, this._id = i, this._def = r == null ? void 0 : r.def;
          }
          get json() {
            return Rt(this._id) ? this._id : { sym: this._id };
          }
          get hash() {
            return this._hash ?? (this._hash = Yi(this._id)), this._hash;
          }
          get isPure() {
            return !0;
          }
          get isConstant() {
            let t = this._def;
            return (Se(t) && (t == null ? void 0 : t.value.isConstant)) ?? !1;
          }
          bind() {
          }
          reset() {
          }
          get isCanonical() {
            return this._def !== void 0;
          }
          set isCanonical(t) {
            throw new Error("Setting the isCanonical property is not allowed. Use the canonical() method instead.");
          }
          get canonical() {
            return this._def ? this : this.engine.symbol(this._id);
          }
          is(t) {
            var i, r, n;
            return t === !0 ? this.symbol === "True" || ((i = this.value) == null ? void 0 : i.symbol) === "True" : t === !1 ? this.symbol === "False" || ((r = this.value) == null ? void 0 : r.symbol) === "False" : t instanceof De && t.symbol ? this.symbol === t.symbol : ((n = this.value) == null ? void 0 : n.is(t instanceof De ? t.value : t)) ?? !1;
          }
          toNumericValue() {
            this.isCanonical;
            let t = this.engine;
            return this.symbol === "ImaginaryUnit" ? [t._numericValue({ re: 0, im: 1 }), t.One] : this.symbol === "PositiveInfinity" || this.isInfinity && this.isPositive ? [t._numericValue(1 / 0), t.One] : this.symbol === "NegativeInfinity" || this.isInfinity && this.isNegative ? [t._numericValue(-1 / 0), t.One] : this.symbol === "NaN" ? [t._numericValue(NaN), t.One] : [t._numericValue(1), this];
          }
          neg() {
            return Er(this);
          }
          inv() {
            return this.engine._fn("Divide", [this.engine.One, this]);
          }
          abs() {
            return this.isNonNegative ? this : this.isNonPositive ? this.neg() : this.engine._fn("Abs", [this]);
          }
          add(t) {
            return t === 0 ? this : qe(this, this.engine.box(t));
          }
          mul(t) {
            if (t === 1) return this;
            if (t === -1) return this.neg();
            if (t === 0 && !this.isNaN) return this.engine.Zero;
            if (t instanceof $e) {
              if (t.isOne) return this;
              if (t.isNegativeOne) return this.neg();
              if (t.isZero && !this.isNaN) return this.engine.Zero;
            }
            return st(this, this.engine.box(t));
          }
          div(t) {
            return ns(this, t);
          }
          pow(t) {
            return Ye(this, t, { numericApproximation: !1 });
          }
          root(t) {
            let i = typeof t == "number" ? t : t.im === 0 ? t.re : void 0, r = this.engine;
            return this.symbol === "ComplexInfinity" || i === 0 ? r.NaN : i === 1 ? this : i === 2 ? this.sqrt() : i === -1 ? this.inv() : r._fn("Root", [this, r.box(t)]);
          }
          sqrt() {
            let t = this.engine;
            return this.symbol === "ComplexInfinity" ? t.NaN : this.is(0) ? this : this.is(1) ? this.engine.One : this.is(-1) ? t.I : t._fn("Sqrt", [this]);
          }
          ln(t) {
            let i = t ? this.engine.box(t) : void 0;
            return this.is(0) ? this.engine.NegativeInfinity : (!i || i.symbol === "ExponentialE") && this.symbol === "ExponentialE" ? this.engine.One : i ? i.re === 10 ? this.engine._fn("Log", [this]) : this.engine._fn("Log", [this, i]) : this.engine._fn("Ln", [this]);
          }
          solve(t) {
            let i = as(t);
            return i.length !== 1 ? null : i.includes(this.symbol) ? [this.engine.Zero] : null;
          }
          get complexity() {
            return 7;
          }
          get operator() {
            return "Symbol";
          }
          get symbol() {
            return this._id;
          }
          get baseDefinition() {
            return this.valueDefinition ?? this.operatorDefinition;
          }
          get valueDefinition() {
            if (Se(this._def)) return this._def.value;
          }
          get operatorDefinition() {
            if (Te(this._def)) return this._def.operator;
          }
          infer(t, i = "narrow") {
            if (!this._def) return !1;
            let r = this._def;
            if (Se(r)) return r.value.inferredType || r.value.type.isUnknown ? (r.value.isConstant, r.value.type = this.engine.type(i === "widen" ? Qe(r.value.type.type, t) : Yr(r.value.type.type, t)), !0) : !1;
            if (Te(r)) {
              let n = this.engine.type(i === "widen" ? Qe(r.operator.signature.type, t) : Yr(r.operator.signature.type, t));
              return n.matches("function") ? (r.operator.signature = n, !0) : (delete r.operator, r.value = { value: { type: n } }, !0);
            }
            return !1;
          }
          get _value() {
            if (!(!this._def || Te(this._def))) return this._def.value.isConstant ? this._def.value.value : this.engine._getSymbolValue(this._id);
          }
          get value() {
            return Te(this._def) ? this.engine._fn("Operator", [this.engine.string(this._id)]) : this._value;
          }
          set value(t) {
            if (!this._def) throw new Error(`Cannot set value of non-canonical ${this._id}`);
            let i = this.engine;
            i.forget(this._id);
            let r;
            if (typeof t == "boolean" && (t = t ? i.True : i.False), typeof t == "string" && (t = i.string(t)), typeof t == "object") if ("re" in t && "im" in t) t = i.complex(t.re ?? 0, t.im);
            else if ("num" in t && "denom" in t) t = i.number([t.num, t.denom]);
            else if (Array.isArray(t)) t = i._fn("List", t.map((n) => i.box(n)));
            else throw new Error(`Invalid value for symbol ${this._id}: ${t}`);
            if (t !== void 0 && (r = i.box(t).evaluate()), r == null ? void 0 : r.type.matches("function")) {
              delete this._def.value, this._def.operator = { signature: r.type, evaluate: r };
              return;
            }
            if (Se(this._def) && this._def.value.isConstant) throw new Error(`The value of the constant "${this._id}" cannot be changed`);
            i._setSymbolValue(this._id, r);
          }
          get type() {
            let t = this._def;
            return Se(t) ? t.value.type : Te(t) ? t.operator.signature : O.unknown;
          }
          set type(t) {
            if (!this._def) throw new Error(`Cannot set type of non-canonical symbol "${this._id}"`);
            if (this._id[0] === "_") throw new Error(`The type of the wildcard "${this._id}" cannot be changed`);
            this.engine.forget(this._id), typeof t == "string" ? t = K(t) : t instanceof O && (t = t.type), t === "function" || vo(t) ? Te(this._def) ? this._def.operator.signature = t : (delete this._def.value, this._def.operator = { signature: t }) : Te(this._def) ? (delete this._def.operator, this._def.value = { type: t }) : this._def.value.type = t;
          }
          has(t) {
            return typeof t == "string" ? this._id === t : t.includes(this._id);
          }
          match(t, i) {
            return Es(this, t, i);
          }
          get sgn() {
            var t;
            return (t = this.value) == null ? void 0 : t.sgn;
          }
          get isOdd() {
            var t;
            return (t = this.value) == null ? void 0 : t.isOdd;
          }
          get isEven() {
            var t;
            return (t = this.value) == null ? void 0 : t.isEven;
          }
          get isFinite() {
            var t;
            return (t = this.value) == null ? void 0 : t.isFinite;
          }
          get isInfinity() {
            var t;
            return (t = this.value) == null ? void 0 : t.isInfinity;
          }
          get isNaN() {
            var t;
            return (t = this.value) == null ? void 0 : t.isNaN;
          }
          get isPositive() {
            return As(this.sgn);
          }
          get isNonPositive() {
            return $s(this.sgn);
          }
          get isNegative() {
            return Ms(this.sgn);
          }
          get isNonNegative() {
            return Is(this.sgn);
          }
          get isFunction() {
            if (!this.type.isUnknown) return this.type.matches("function");
          }
          get isNumber() {
            let t = this.type;
            if (!t.isUnknown) return t.matches("number");
          }
          get isInteger() {
            let t = this.type;
            if (!t.isUnknown) return t.matches("integer");
          }
          get isRational() {
            let t = this.type;
            if (!t.isUnknown) return t.matches("rational");
          }
          get isReal() {
            let t = this.type;
            if (!t.isUnknown) return t.matches("real");
          }
          get re() {
            var t;
            return ((t = this.value) == null ? void 0 : t.re) ?? NaN;
          }
          get im() {
            var t;
            return ((t = this.value) == null ? void 0 : t.im) ?? NaN;
          }
          get bignumRe() {
            var t;
            return (t = this.value) == null ? void 0 : t.bignumRe;
          }
          get bignumIm() {
            var t;
            return (t = this.value) == null ? void 0 : t.bignumIm;
          }
          simplify(t) {
            var i;
            return ((i = Dr(this, t).at(-1)) == null ? void 0 : i.value) ?? this;
          }
          evaluate(t) {
            var n, a;
            let i = this.valueDefinition;
            if (!i) return this;
            let r = i.holdUntil;
            if (i.isConstant) {
              if (t != null && t.numericApproximation) {
                if (r === "never" || r === "evaluate" || r === "N") return ((n = i.value) == null ? void 0 : n.N()) ?? this;
              } else if (r === "never" || r === "evaluate") return ((a = i.value) == null ? void 0 : a.evaluate(t)) ?? this;
            } else if (r === "never" || r === "evaluate" || r === "N" && (t != null && t.numericApproximation)) {
              let s = this.engine._getSymbolValue(this._id) ?? this;
              return s.operator === "Unevaluated" && (s = s.evaluate(t) ?? this), s;
            }
            return this;
          }
          N() {
            var i;
            let t = this.valueDefinition;
            return t && t.holdUntil === "never" ? this : ((i = t == null ? void 0 : t.value) == null ? void 0 : i.N()) ?? this;
          }
          replace(t, i) {
            var r;
            return ((r = Ar(this, t, i).at(-1)) == null ? void 0 : r.value) ?? null;
          }
          subs(t, i) {
            let r = (i == null ? void 0 : i.canonical) ?? this.isCanonical;
            return t[this._id] === void 0 ? r ? this.canonical : this : this.engine.box(t[this._id], { canonical: r });
          }
          get _asCollection() {
            if (Se(this._def)) return this._def.value.collection;
          }
          get isCollection() {
            var t, i;
            return ((t = this._asCollection) == null ? void 0 : t.iterator) !== void 0 || (((i = this._value) == null ? void 0 : i.isCollection) ?? !1);
          }
          get isIndexedCollection() {
            var t, i;
            return ((t = this._asCollection) == null ? void 0 : t.at) !== void 0 || (((i = this._value) == null ? void 0 : i.isIndexedCollection) ?? !1);
          }
          get isLazyCollection() {
            var t, i, r;
            return ((i = (t = this._asCollection) == null ? void 0 : t.isLazy) == null ? void 0 : i.call(t, this._value ?? this)) ?? ((r = this._value) == null ? void 0 : r.isLazyCollection) ?? !1;
          }
          xcontains(t) {
            var i, r, n, a;
            return ((r = (i = this._asCollection) == null ? void 0 : i.contains) == null ? void 0 : r.call(i, this._value ?? this, t)) ?? ((a = (n = this._value) == null ? void 0 : n.xcontains) == null ? void 0 : a.call(n, t));
          }
          get xsize() {
            var t, i;
            return ((t = this._asCollection) == null ? void 0 : t.count(this._value ?? this)) ?? ((i = this._value) == null ? void 0 : i.xsize) ?? 0;
          }
          get isEmptyCollection() {
            var t, i, r;
            return ((i = (t = this._asCollection) == null ? void 0 : t.isEmpty) == null ? void 0 : i.call(t, this._value ?? this)) ?? ((r = this._value) == null ? void 0 : r.isEmptyCollection) ?? this.xsize === 0;
          }
          get isFiniteCollection() {
            var t, i, r;
            return ((i = (t = this._asCollection) == null ? void 0 : t.isFinite) == null ? void 0 : i.call(t, this._value ?? this)) ?? ((r = this._value) == null ? void 0 : r.isFiniteCollection) ?? isFinite(this.xsize);
          }
          each() {
            var i, r, n;
            let t = (r = (i = this._asCollection) == null ? void 0 : i.iterator) == null ? void 0 : r.call(i, this._value ?? this);
            return t ? (function* () {
              let a = t.next();
              for (; !a.done; ) yield a.value, a = t.next();
            })() : ((n = this._value) == null ? void 0 : n.each()) ?? (function* () {
            })();
          }
          at(t) {
            var i, r, n, a;
            return ((r = (i = this._asCollection) == null ? void 0 : i.at) == null ? void 0 : r.call(i, this._value ?? this, t)) ?? ((a = (n = this._value) == null ? void 0 : n.at) == null ? void 0 : a.call(n, t));
          }
          get(t) {
            var i, r;
            return (r = (i = this._value) == null ? void 0 : i.get) == null ? void 0 : r.call(i, t);
          }
          indexWhere(t) {
            var i, r;
            return (i = this._asCollection) != null && i.indexWhere ? this._asCollection.indexWhere(this._value ?? this, t) : (r = this._value) == null ? void 0 : r.indexWhere(t);
          }
          subsetOf(t, i) {
            var r, n, a, s;
            return ((n = (r = this._asCollection) == null ? void 0 : r.subsetOf) == null ? void 0 : n.call(r, this._value ?? this, t, i)) ?? ((s = (a = this._value) == null ? void 0 : a.subsetOf) == null ? void 0 : s.call(a, t, i)) ?? !1;
          }
        }, hd = ["\\varphi -> \\frac{1+\\sqrt{5}}{2}", md, gd, (e) => {
          let t = Dt(e);
          return t ? { value: t, because: "expand" } : void 0;
        }, (e) => {
          if (e.operator === "Add") return { value: qe(...e.ops.map((t) => t.canonical.simplify())), because: "addition" };
        }, (e) => {
          if (e.operator === "Negate") return { value: e.op1.neg(), because: "negation" };
        }, (e) => {
          if (e.operator === "Multiply") return { value: st(...e.ops.map((t) => t.canonical.simplify())), because: "multiplication" };
        }, (e) => {
          if (e.operator === "Divide") return { value: e.op1.div(e.op2), because: "division" };
          if (e.operator === "Rational" && e.nops === 2) return { value: e.op1.div(e.op2), because: "rational" };
        }, (e) => {
          if (!e.op1.isNumberLiteral) return;
          if (e.operator === "Sqrt") {
            if (e.op1.isNegative) return { value: e.engine.box(["Multiply", ["Sqrt", e.op1.neg()], "ImaginaryUnit"]).simplify(), because: "sqrt" };
            let r = e.op1.sqrt();
            return nc(r.numericValue) ? { value: r, because: "sqrt" } : void 0;
          }
          let t = e.op1, i = e.op2;
          if (i.isNumberLiteral && t.isInteger && i.isInteger && t.re < ie && i.re < ie) {
            if (e.operator === "Power") return { value: e.op1.pow(e.op2), because: "power" };
            if (e.operator === "Root") {
              let r = e.op1.root(e.op2);
              if (nc(r.numericValue)) return { value: e.op1.root(e.op2), because: "root" };
            }
          }
        }, (e) => {
          if (e.operator !== "Abs") return;
          let t = e.op1;
          if (t.isNonNegative) return { value: t, because: "|x| -> x" };
          if (t.isNegative) return { value: t.neg(), because: "|x| -> -x" };
        }, (e) => {
          if (e.operator !== "Sign") return;
          let t = e.sgn, i = e.engine;
          if (t !== void 0) {
            if (t === "positive") return { value: i.One, because: "sign positive" };
            if (t === "negative") return { value: i.One, because: "sign negative" };
            if (t === "zero") return { value: i.Zero, because: "sign zero" };
            if (t === "unsigned") return { value: i.NaN, because: "sign unsinged" };
          }
        }, (e) => {
          if (e.operator === "Ln") return { value: e.op1.ln(e.ops[1]), because: "ln" };
          if (e.operator === "Log") return { value: e.op1.ln(e.ops[1] ?? 10), because: "log" };
        }, (e) => {
          if (e.operator === "Max") {
            if (e.nops === 0) return { value: e.engine.NegativeInfinity, because: "max" };
            if (e.nops === 1) return { value: e.op1, because: "max" };
          } else if (e.operator === "Min") {
            if (e.nops === 0) return { value: e.engine.PositiveInfinity, because: "min" };
            if (e.nops === 1) return { value: e.op1, because: "min" };
          } else if (e.operator === "Supremum") {
            if (e.nops === 0) return { value: e.engine.NegativeInfinity, because: "sup" };
            if (e.nops === 1) return { value: e.op1, because: "sup" };
          } else if (e.operator === "Infimum") {
            if (e.nops === 0) return { value: e.engine.PositiveInfinity, because: "inf" };
            if (e.nops === 1) return { value: e.op1, because: "inf" };
          }
        }, (e) => {
          if (e.operator !== "Derivative") return;
          let t = e.engine, [i, r] = e.ops;
          if (e.nops === 2) return { value: t.function("Derivative", [i.simplify(), r]), because: "derivative" };
          if (e.nops === 1) return { value: t.function("Derivative", [i.simplify()]), because: "derivative" };
        }, (e) => e.operator !== "Hypot" ? void 0 : { value: e.engine.box(["Sqrt", ["Add", ["Square", e.op1], ["Square", e.op2]]]).simplify(), because: "hypot(x,y) -> sqrt(x^2+y^2)" }, (e) => {
          if (e.operator !== "Congruent" || e.nops < 3) return;
          let t = e.engine;
          return { value: t._fn("Equal", [t.function("Mod", [e.ops[0], e.ops[2]]).simplify(), t.function("Mod", [e.ops[1], e.ops[2]]).simplify()]).simplify(), because: "congruent" };
        }, (e) => {
          e.operator;
        }, (e) => {
          if (!ju(e)) return;
          let t = _s(e.operator, e.op1);
          if (t) return { value: t, because: "constructible value" };
        }, (e) => {
          if (e.operator !== "InverseFunction") return;
          let t = Ns(e.engine, e.ops);
          if (t) return { value: t, because: "inverse function" };
        }, (e) => {
          if (e.operator !== "Arctan2") return;
          let [t, i] = e.ops, r = e.engine;
          return t.isFinite === !1 && i.isFinite === !1 ? { value: r.NaN, because: "arctan2" } : t.is(0) && i.is(0) ? { value: r.Zero, because: "arctan2" } : i.isFinite === !1 ? { value: i.isPositive ? r.Zero : r.Pi, because: "arctan2" } : t.isFinite === !1 ? { value: t.isPositive ? r.Pi.div(2) : r.Pi.div(-2), because: "arctan2" } : t.is(0) ? { value: i.isPositive ? r.Zero : r.Pi, because: "arctan2" } : { value: r.function("Arctan", [t.div(i)]).simplify(), because: "arctan2" };
        }, "\\arcsinh(x) -> \\ln(x+\\sqrt{x^2+1})", "\\arccosh(x) -> \\ln(x+\\sqrt{x^2-1})", "\\arctanh(x) -> \\frac{1}{2}\\ln(\\frac{1+x}{1-x})", "\\arccoth(x) -> \\frac{1}{2}\\ln(\\frac{x+1}{x-1})", "\\arcsech(x) -> \\ln(\\frac{1+\\sqrt{1-x^2}}{x})", "\\arccsch(x) -> \\ln(\\frac{1}{x} + \\sqrt{\\frac{1}{x^2}+1})", Ng];
        function md(e) {
          let t = e.operator;
          if (!Li(t) && !cn(t)) return;
          let i = e, r = e.engine, n = e.op1.simplify(), a = e.op2.simplify();
          if (e = r.function(e.operator, [n, a]), e = qr(e) ?? e, wi(e.operator), e.nops === 2 && !e.op2.is(0)) {
            let s = qr(r.function(e.operator, [e.op1.sub(e.op2), r.Zero]));
            r.costFunction(s) < r.costFunction(e) && (e = s);
          }
          if (!e.isSame(i)) return { value: e, because: "simplify-relational-operator" };
        }
        function gd(e) {
          return e.operator !== "List" || !e.ops.every((t) => cn(t.operator) || Li(t.operator)) ? void 0 : { value: e.engine.function("List", e.ops.map((t) => t.simplify())), because: "simplify-system-of-equations" };
        }
        function nc(e) {
          return e === null ? !1 : typeof e == "number" ? Number.isInteger(e) : e.isExact;
        }
        function dd(e) {
          if (e.operator === "Element") return vd(e);
          if (e.operator === "Equal") return yd(e);
          if (Li(e.operator)) return bd(e);
          throw new Error("Unsupported assumption. Use `Element`, `Equal` or an inequality");
        }
        function yd(e) {
          e.operator;
          let t = e.unknowns;
          if (t.length === 0) {
            let n = e.evaluate();
            return n.symbol === "True" ? "tautology" : n.symbol === "False" ? "contradiction" : (e.canonical.evaluate(), "not-a-predicate");
          }
          let i = e.engine, r = e.op1.symbol;
          if (r && !Nd(i, r) && !e.op2.has(r)) {
            let n = e.op2.evaluate();
            if (!n.isValid) return "not-a-predicate";
            let a = i.lookupDefinition(r);
            return !a || !Se(a) ? (i.declare(r, { value: n }), "ok") : a.value.type && !n.type.matches(a.value.type) && !a.value.inferredType ? "contradiction" : "ok";
          }
          if (t.length === 1) {
            let n = t[0], a = Ju(e, n);
            a.length === 0 && i.context.assumptions.set(i.function("Equal", [e.op1.sub(e.op2), 0]), !0);
            let s = a.length === 1 ? a[0] : i.function("List", a), o = i.lookupDefinition(n);
            return !o || !Se(o) ? (i.declare(n, { value: s }), "ok") : o.value.type && !a.every((l) => !l.type || s.type.matches(l.type)) ? "contradiction" : "ok";
          }
          return i.context.assumptions.set(e, !0), "ok";
        }
        function bd(e) {
          let t = e.engine, i = "", r, n;
          if (e.operator === "Less" ? (r = e.op1, n = e.op2, i = "<") : e.operator === "LessEqual" ? (r = e.op1, n = e.op2, i = "<=") : e.operator === "Greater" ? (r = e.op2, n = e.op1, i = "<") : e.operator === "GreaterEqual" && (r = e.op2, n = e.op1, i = "<="), !i) return "internal-error";
          let a = r.sub(n), s = t.box([i === "<" ? "Less" : "LessEqual", a, 0]).evaluate();
          if (s.symbol === "True") return "tautology";
          if (s.symbol === "False") return "contradiction";
          let o = s.unknowns;
          return o.length === 0 ? "not-a-predicate" : (o.length === 1 && (t.lookupDefinition(o[0]) || t.declare(o[0], { type: "real" })), s.operator === "Less" || s.operator, t.context.assumptions.set(s, !0), "ok");
        }
        function vd(e) {
          var n, a;
          e.operator;
          let t = e.engine, i = xd(e.op1);
          if (i.length === 1) {
            let s = e.op2.evaluate();
            if (!s.isValid) return "not-a-predicate";
            let o = ss(s);
            if (o === "unknown") throw new Error(`Invalid domain "${s.toString()}"`);
            return t.declare(i[0], o), "ok";
          }
          if (e.op1.symbol && ac(t, e.op1.symbol)) {
            let s = e.op2.evaluate();
            if (!s.isValid) return "not-a-predicate";
            let o = ss(s);
            (a = (n = t.context) == null ? void 0 : n.lexicalScope) != null && a.bindings.has(e.op1.symbol) || t.declare(e.op1.symbol, ss(s));
            let l = t.lookupDefinition(e.op1.symbol);
            return Se(l) ? l.value.type && !I(o, l.value.type.type) ? "contradiction" : (l.value.type = new O(o, t._typeResolver), "ok") : Te(l) ? I(o, ai(l.operator.signature.type)) ? "ok" : "contradiction" : "not-a-predicate";
          }
          if (i.length > 0) return t.context.assumptions.set(e, !0), "ok";
          let r = e.evaluate();
          return r.symbol === "True" ? "tautology" : r.symbol === "False" ? "contradiction" : "not-a-predicate";
        }
        function ac(e, t) {
          return e.lookupDefinition(t) !== void 0;
        }
        function xd(e) {
          return e.symbols.filter((t) => !ac(e.engine, t));
        }
        function Nd(e, t) {
          let i = e.lookupDefinition(t);
          return i ? !!(Se(i) && i.value.isConstant || e._getSymbolValue(t) !== void 0) : !1;
        }
        var sc = (mc = Symbol.toStringTag, di = class {
          constructor(t) {
            d(this, "True");
            d(this, "False");
            d(this, "Pi");
            d(this, "E");
            d(this, "Nothing");
            d(this, "Zero");
            d(this, "One");
            d(this, "Half");
            d(this, "NegativeOne");
            d(this, "Two");
            d(this, "I");
            d(this, "NaN");
            d(this, "PositiveInfinity");
            d(this, "NegativeInfinity");
            d(this, "ComplexInfinity");
            d(this, "decimalSeparator", ".");
            d(this, "_BIGNUM_NAN");
            d(this, "_BIGNUM_ZERO");
            d(this, "_BIGNUM_ONE");
            d(this, "_BIGNUM_TWO");
            d(this, "_BIGNUM_HALF");
            d(this, "_BIGNUM_PI");
            d(this, "_BIGNUM_NEGATIVE_ONE");
            d(this, "_precision");
            d(this, "_angularUnit");
            d(this, "_tolerance");
            d(this, "_bignumTolerance");
            d(this, "_negBignumTolerance");
            d(this, "__cache", {});
            d(this, "_configurationChangeTracker", new ep());
            d(this, "_cost");
            d(this, "_commonSymbols", { Pi: null, True: null, False: null, All: null, Nothing: null, None: null, Undefined: null, ImaginaryUnit: null, ExponentialE: null });
            d(this, "_commonNumbers", { "-5": null, "-4": null, "-3": null, "-2": null, 2: null, 3: null, 4: null, 5: null, 6: null, 7: null, 8: null, 9: null, 10: null, 11: null, 12: null, 36: null });
            d(this, "_evalContextStack", []);
            d(this, "_generation", 0);
            d(this, "strict");
            d(this, "deadline");
            d(this, "_latexDictionaryInput");
            d(this, "__indexedLatexDictionary");
            d(this, "_bignum");
            d(this, mc, "ComputeEngine");
            d(this, "_timeLimit", 2e3);
            d(this, "_deadline");
            d(this, "_iterationLimit", 1024);
            d(this, "_recursionLimit", 1024);
            if (t !== void 0 && typeof t != "object") throw Error("Unexpected argument");
            this.strict = !0;
            let i = (t == null ? void 0 : t.precision) ?? ko;
            i === "machine" && (i = Math.floor(Ni)), this._bignum = te.clone({ precision: i }), this._precision = i, this.tolerance = (t == null ? void 0 : t.tolerance) ?? "auto", this._angularUnit = "rad", this.Zero = new ht(this, 0), this.One = new ht(this, 1), this.Half = new ht(this, { rational: [1, 2] }), this.NegativeOne = new ht(this, -1), this.Two = new ht(this, 2), this.NaN = new ht(this, Number.NaN), this.PositiveInfinity = new ht(this, Number.POSITIVE_INFINITY), this.NegativeInfinity = new ht(this, Number.NEGATIVE_INFINITY), this.I = new ht(this, { im: 1 }), this.ComplexInfinity = new ht(this, { re: 1 / 0, im: 1 / 0 }), this._reset(), this.pushScope(void 0, "system"), this.declareType("limits", "expression<Limits>");
            for (let n of di.getStandardLibrary("domains")) Wu(this, n);
            let r = (t == null ? void 0 : t.ids) ?? di.getStandardLibrary();
            for (let n of r) Wu(this, n);
            for (let n of Object.keys(this._commonSymbols)) this._commonSymbols[n] = new Hn(this, n, { def: this.lookupDefinition(n) });
            this.True = this._commonSymbols.True, this.False = this._commonSymbols.False, this.Pi = this._commonSymbols.Pi, this.E = this._commonSymbols.ExponentialE, this.Nothing = this._commonSymbols.Nothing, this.pushScope(void 0, "global"), Xf(this);
          }
          get context() {
            return this._evalContextStack[this._evalContextStack.length - 1];
          }
          get contextStack() {
            return [...this._evalContextStack];
          }
          set contextStack(t) {
            this._evalContextStack = [...t];
          }
          get _typeResolver() {
            let t = this;
            return { get names() {
              let i = [], r = t.context.lexicalScope;
              for (; r; ) r.types && i.push(...Object.keys(r.types)), r = r.parent;
              return i;
            }, resolve: (i) => {
              var n;
              let r = t.context.lexicalScope;
              for (; r; ) {
                if ((n = r.types) != null && n[i]) return r.types[i];
                r = r.parent;
              }
            }, forward: (i) => {
              var n;
              let r = { kind: "reference", name: i, alias: !1, def: void 0 };
              return (n = t.context.lexicalScope).types ?? (n.types = {}), t.context.lexicalScope.types[i] = r, r;
            } };
          }
          declareType(t, i, { alias: r } = {}) {
            var s;
            if (!Yf(t)) throw Error(`The type name "${t}" is invalid`);
            let n = this.context.lexicalScope;
            if ((s = n.types) != null && s[t]) throw Error(`The type "${t}" is already defined in the current scope`);
            n.types ?? (n.types = {}), r ?? (r = !1), n.types[t] = { kind: "reference", name: t, alias: r, def: void 0 };
            let a = i instanceof O ? i.type : typeof i == "string" ? K(i, this._typeResolver) : i;
            n.types[t].def = a;
          }
          get trace() {
            return this._evalContextStack.map((t) => t.name).filter((t) => t !== void 0).reverse();
          }
          static getStandardLibrary(t = "all") {
            return Uu(t);
          }
          static getLatexDictionary(t = "all") {
            return ch(t);
          }
          toJSON() {
            return "[ComputeEngine]";
          }
          get latexDictionary() {
            return this._latexDictionaryInput ?? di.getLatexDictionary();
          }
          set latexDictionary(t) {
            this._latexDictionaryInput = t, this.__indexedLatexDictionary = rl(t, (i) => {
              throw Error(typeof i.message == "string" ? i.message : i.message.join(","));
            });
          }
          get _indexedLatexDictionary() {
            return this.__indexedLatexDictionary ?? (this.__indexedLatexDictionary = rl(this.latexDictionary, (t) => console.error(t))), this.__indexedLatexDictionary;
          }
          _reset() {
            this._bignum, this._generation += 1, this._BIGNUM_NEGATIVE_ONE = this.bignum(-1), this._BIGNUM_NAN = this.bignum(NaN), this._BIGNUM_ZERO = this.bignum(0), this._BIGNUM_ONE = this.bignum(1), this._BIGNUM_TWO = this.bignum(2), this._BIGNUM_HALF = this._BIGNUM_ONE.div(this._BIGNUM_TWO), this._BIGNUM_PI = this._BIGNUM_NEGATIVE_ONE.acos();
            for (let t of Object.values(this._commonSymbols)) t == null || t.reset();
            for (let t of Object.keys(this.__cache)) this.__cache[t].value && (this.__cache[t].purge ? this.__cache[t].value = this.__cache[t].purge(this.__cache[t].value) : delete this.__cache[t]);
            this._configurationChangeTracker.notifyNow();
          }
          listenToConfigurationChange(t) {
            return this._configurationChangeTracker.listen(t);
          }
          get precision() {
            return this._precision;
          }
          set precision(t) {
            t === "machine" && (t = Ni), t === "auto" && (t = ko);
            let i = this._precision;
            if (t !== i) {
              if (typeof t != "number" || t <= 0) throw Error('Expected "machine" or a positive number');
              this._precision = Math.max(t, Ni), this._bignum = this._bignum.config({ precision: this._precision }), this.tolerance = "auto", this._reset();
            }
          }
          get angularUnit() {
            return this._angularUnit;
          }
          set angularUnit(t) {
            if (t !== this._angularUnit) {
              if (typeof t != "string") throw Error("Expected a string");
              this._angularUnit = t, this._reset();
            }
          }
          get timeLimit() {
            return this._timeLimit;
          }
          set timeLimit(t) {
            t <= 0 && (t = Number.POSITIVE_INFINITY), this._timeLimit = t;
          }
          get _timeRemaining() {
            return this.deadline === void 0 ? Number.POSITIVE_INFINITY : this.deadline - Date.now();
          }
          get iterationLimit() {
            return this._iterationLimit;
          }
          set iterationLimit(t) {
            t <= 0 && (t = Number.POSITIVE_INFINITY), this._iterationLimit = t;
          }
          get recursionLimit() {
            return this._recursionLimit;
          }
          set recursionLimit(t) {
            t <= 0 && (t = Number.POSITIVE_INFINITY), this._recursionLimit = t;
          }
          get tolerance() {
            return this._tolerance;
          }
          set tolerance(t) {
            t === "auto" && (t = So), (!Number.isFinite(t) || t < 0) && (t = Math.pow(10, -this._precision + 2)), this._tolerance = t, this._bignumTolerance = this.bignum(t), this._negBignumTolerance = this.bignum(-t);
          }
          chop(t) {
            return typeof t == "number" ? Math.abs(t) <= this._tolerance ? 0 : t : t instanceof te ? t.isPositive() && t.lte(this._bignumTolerance) || t.isNegative() && t.gte(this._negBignumTolerance) || t.isZero() ? 0 : t : t instanceof Y && Math.abs(t.re) <= this._tolerance && Math.abs(t.im) <= this._tolerance ? 0 : t;
          }
          bignum(t) {
            if (typeof t == "bigint") return new this._bignum(t.toString());
            try {
              return new this._bignum(t);
            } catch (i) {
              console.error(i.message);
            }
            return this._BIGNUM_NAN;
          }
          complex(t, i) {
            return t instanceof te && (t = t.toNumber()), i instanceof te && (i = i.toNumber()), new Y(t, i);
          }
          _numericValue(t) {
            if (t instanceof $e) return t.asExact ?? t;
            let i = (n) => this.bignum(n), r = this._precision > Ni ? (n) => new es(n, i) : (n) => new ts(n, i);
            if (typeof t == "number") return Number.isInteger(t) ? new Ve(t, r, i) : r(t);
            if (typeof t == "bigint") return new Ve(t, r, i);
            if (Ri(t)) return new Ve({ rational: t }, r, i);
            if (t instanceof te) return t.isInteger() && t.e <= lp ? new Ve(Pe(t.toString()), r, i) : r(t);
            if (t instanceof Y) return t.im === 0 ? this._numericValue(t.re) : r({ re: t.re, im: t.im });
            if ("im" in t || "re" in t) return t.im !== void 0 && t.im !== 0 ? r(t) : t.re instanceof te && t.re.isInteger() ? new Ve({ rational: [Pe(t.re.toString()), BigInt(1)] }, r, i) : typeof t.re == "number" && Number.isInteger(t.re) ? new Ve({ rational: [t.re, 1] }, r, i) : r(t);
            if ("radical" in t || "rational" in t) {
              if (t.radical !== void 0 && (!Number.isInteger(t.radical) || t.radical >= ie)) throw Error("Unexpected value for radical part:" + t.radical);
              return t.rational && Ne(t.rational) && (!Number.isInteger(t.rational[0]) || !Number.isInteger(t.rational[1])) ? r(t) : new Ve(t, r, i);
            }
            throw Error("Unexpected value");
          }
          get costFunction() {
            return this._cost ?? Hu;
          }
          set costFunction(t) {
            typeof t != "function" && (this._cost = Hu), this._cost = t;
          }
          lookupDefinition(t) {
            return hl(t, this.context.lexicalScope);
          }
          _declareSymbolValue(t, i, r) {
            r ?? (r = this.context.lexicalScope), r.bindings.set(t, { value: new Ji(this, t, { type: "unknown", inferred: !0 }) });
            let n = r.bindings.get(t);
            return qn(this, t, n, i), r === this.context.lexicalScope && Se(n) && n.value.value && !n.value.isConstant && (this.context.values[t] = n.value.value), this._generation += 1, n;
          }
          _declareSymbolOperator(t, i, r) {
            r ?? (r = this.context.lexicalScope), r.bindings.set(t, { value: new Ji(this, t, { type: "function" }) });
            let n = r.bindings.get(t);
            return qn(this, t, n, i), this._generation += 1, n;
          }
          pushScope(t, i) {
            var r;
            this._pushEvalContext(t ?? { parent: (r = this.context) == null ? void 0 : r.lexicalScope, bindings: /* @__PURE__ */ new Map() }, i);
          }
          popScope() {
            this._popEvalContext();
          }
          _pushEvalContext(t, i) {
            var n;
            if (!i) {
              let a = this._evalContextStack.length;
              a === 0 && (i = "system"), a === 1 && (i = "global"), i ?? (i = `anonymous_${a - 1}`);
            }
            let r = {};
            for (let [a, s] of t.bindings.entries()) Se(s) && !s.value.isConstant && (r[a] = s.value.value);
            this._evalContextStack.push({ lexicalScope: t, name: i, assumptions: new ic(((n = this.context) == null ? void 0 : n.assumptions) ?? []), values: r });
          }
          _popEvalContext() {
            this._evalContextStack.pop();
          }
          _inScope(t, i) {
            if (!t) return i();
            this._evalContextStack.push({ lexicalScope: t, name: "", assumptions: new ic([]), values: {} });
            try {
              return i();
            } finally {
              this._evalContextStack.pop();
            }
          }
          _printStack(t) {
            t ? (t = { ...t }, t.maxDepth ?? (t.maxDepth = 1), t.details ?? (t.details = !1)) : t = { details: !1, maxDepth: -2 }, t.maxDepth !== void 0 && t.maxDepth < 0 && (t.maxDepth = this._evalContextStack.length + t.maxDepth), t.maxDepth = Math.min(this._evalContextStack.length - 1, t.maxDepth);
            let i = 0;
            for (; i <= t.maxDepth; ) {
              let r = this._evalContextStack[this._evalContextStack.length - 1 - i];
              i === 0 ? console.group(`${sa}${eo}${r.name}${tt}`) : console.groupCollapsed(`${sa}${eo}${r.name}${tt} ${sr}(${i})${tt}`);
              let n = [...r.assumptions.entries()].map(([s, o]) => `${s}: ${o}`);
              if (n.length > 0) {
                console.groupCollapsed(`${sa}${n.length} assumptions${tt}`);
                for (let s of n) console.info(s);
                console.groupEnd();
              }
              let a = Object.entries(r.values);
              if (a.length + r.lexicalScope.bindings.size === 0) {
                console.groupEnd(), i += 1;
                continue;
              }
              for (let [s, o] of a) r.lexicalScope.bindings.has(s) ? console.info(uc(s, r.lexicalScope.bindings.get(s), o)) : console.info(o === void 0 ? `${Ur}${s}${tt}: ${sr}undefined${tt}` : `${Ur}${s}${tt}: ${sr}${o.toString()}${tt}`);
              for (let [s, o] of r.lexicalScope.bindings) s in r.values || console.info(uc(s, o));
              console.groupEnd(), i += 1;
            }
          }
          _getSymbolValue(t) {
            let i = this._evalContextStack.length - 1;
            if (!(i < 0)) for (let r = i; r >= 0; r--) {
              let n = this._evalContextStack[r].values;
              if (t in n) return n[t];
            }
          }
          _setSymbolValue(t, i) {
            let r = this._evalContextStack.length - 1;
            if (r < 0) throw new Error(`Unknown symbol "${t}"`);
            typeof i == "number" ? i = this.number(i) : typeof i == "boolean" && (i = i ? this.True : this.False);
            for (let a = r; a >= 0; a--) {
              let s = this._evalContextStack[a].values;
              if (t in s) {
                s[t] = i, this._generation += 1;
                return;
              }
            }
            let n = this.lookupContext(t);
            if (!n) throw new Error(`Unknown symbol "${t}"`);
            n.values[t] = i;
          }
          declare(t, i, r) {
            if (typeof t != "string") {
              for (let [s, o] of Object.entries(t)) this.declare(s, o);
              return this;
            }
            let n = t;
            if (n === "Nothing") return this;
            if (i == null) throw Error(`Expected a definition or type for "${n}"`);
            if (typeof n != "string" || n.length === 0 || !nt(n)) throw new Error(`Invalid symbol "${n}": ${xi(n)}`);
            if (r ?? (r = this.context.lexicalScope), r.bindings.has(n)) throw new Error(`The symbol "${n}" is already declared in this scope`);
            let a = i;
            if (us(a)) return this._declareSymbolValue(n, a, r), this;
            if (ls(a)) return this._declareSymbolOperator(n, a, r), this;
            {
              let s = K(a, this._typeResolver);
              if (!Kr(s)) throw Error([`Invalid argument for "${n}"`, JSON.stringify(a, void 0, 4), "Use a type, a `OperatorDefinition` or a `ValueDefinition`"].join(`
|   `));
              this._declareSymbolValue(n, { type: s }, r);
            }
            return this;
          }
          lookupContext(t) {
            if (t.length === 0 || !nt(t)) throw Error(`Invalid symbol "${t}": ${xi(t)}}`);
            let i = this._evalContextStack.length - 1;
            if (!(i < 0)) for (let r = i; r >= 0; r--) {
              let n = this._evalContextStack[r];
              if (n.lexicalScope.bindings.has(t)) return n;
            }
          }
          _swapContext(t) {
            for (; this._evalContextStack.length > 0 && this._evalContextStack[this._evalContextStack.length - 1] !== t; ) this._evalContextStack.pop();
            this._evalContextStack.length === 0 && (this._evalContextStack = [t]);
          }
          assign(t, i) {
            if (typeof t == "object") {
              for (let [o, l] of Object.entries(t)) this.assign(o, l);
              return this;
            }
            let r = t;
            if (r === "Nothing") return this;
            let n = this.lookupDefinition(r);
            if (Te(n)) {
              if (oc(this, i)) throw Error(`Cannot change the operator "${r}" to a value`);
              let o = lc(this, i);
              if (!o) throw Error(`Cannot change the operator "${r}" to a value`);
              return qn(this, r, n, o), this;
            }
            let a = oc(this, i);
            if (a !== void 0) {
              if (!n) return this._declareSymbolValue(r, { value: a }), this;
              if (n.value.isConstant) throw Error(`Cannot assign a value to the constant "${r}"`);
              return n.value.inferredType && (n.value.type = this.type(Qe(n.value.type.type, a.type.type))), this._setSymbolValue(r, a), this;
            }
            let s = lc(this, i);
            if (s === void 0) throw Error(`Invalid definition for symbol "${r}"`);
            return n ? (qn(this, r, n, s), this._setSymbolValue(r, void 0)) : this.declare(r, s), this;
          }
          _shouldContinueExecution() {
            return this.deadline === void 0 || this.deadline >= Date.now();
          }
          _checkContinueExecution() {
            if (!this._shouldContinueExecution()) throw new Error("timeout");
          }
          _cache(t, i, r) {
            var n;
            if (this.__cache[t] === void 0) try {
              this.__cache[t] = { build: i, purge: r, value: i() };
            } catch (a) {
              console.error(`Fatal error building cache "${t}":
	 ${a.toString()}`);
            }
            return (n = this.__cache[t]) == null ? void 0 : n.value;
          }
          box(t, i) {
            return Ft(this, t, i);
          }
          function(t, i, r) {
            return qs(this, t, i, r);
          }
          error(t, i) {
            let r;
            typeof t == "string" ? r = this.string(t) : r = this.function("ErrorCode", t.map((s) => this.string(s)));
            let n;
            i && xa(i) ? n = this.function("LatexString", [this.string(mr(i))]) : typeof i == "string" && i.length > 0 && (n = this.string(i));
            let a = [this.box(r)];
            return n && a.push(n), this.function("Error", a);
          }
          typeError(t, i, r) {
            return i ? this.error(["incompatible-type", ue(t), i.toString()], r) : this.error(["incompatible-type", ue(t)], r);
          }
          hold(t) {
            return this._fn("Hold", [this.box(t, { canonical: !1 })]);
          }
          tuple(...t) {
            return new Oe(this, "Tuple", t.map((i) => typeof i == "number" ? this.number(i) : i.canonical), { canonical: !0 });
          }
          type(t) {
            return t instanceof O ? t : new O(t, this._typeResolver);
          }
          string(t, i) {
            return new Wn(this, t, i);
          }
          symbol(t, i) {
            let r = (i == null ? void 0 : i.canonical) ?? !0;
            t = t.normalize();
            let n = t.toLowerCase();
            if (n === "infinity" || n === "+infinity") return this.PositiveInfinity;
            if (n === "-infinity") return this.NegativeInfinity;
            if (this.strict && !nt(t)) return this.error(["invalid-symbol", xi(t)], t);
            if (!r) return new Hn(this, t);
            let a = this._commonSymbols[t];
            if (a) return a;
            let s = this.lookupDefinition(t);
            return Se(s) && s.value.holdUntil === "never" ? s.value.value ?? this.Nothing : s ? new Hn(this, t, { def: s }) : (s = this._declareSymbolValue(t, { type: "unknown", inferred: !0 }), new Hn(this, t, { def: s }));
          }
          number(t, i) {
            var a;
            let r = i == null ? void 0 : i.metadata, n = !1;
            if ((!i || i.canonical === void 0 || i.canonical === "Number" || i.canonical === !0 || Array.isArray(i.canonical) && i.canonical.includes("Number")) && (n = !0), !n && Ri(t)) return this._fn("Rational", [this.number(t[0]), this.number(t[1])], { ...r, canonical: !1 });
            if (t = Ds(this, t), r === void 0) {
              if (typeof t == "number") {
                let s = t;
                if (s === 1) return this.One;
                if (s === 0) return this.Zero;
                if (s === -1) return this.NegativeOne;
                if (s === 2) return this.Two;
                if (Number.isInteger(s) && this._commonNumbers[s] !== void 0) return (a = this._commonNumbers)[s] ?? (a[s] = new ht(this, t)), this._commonNumbers[s];
                if (Number.isNaN(s)) return this.NaN;
                if (!Number.isFinite(s)) return s < 0 ? this.NegativeInfinity : this.PositiveInfinity;
              } else if (t instanceof $e) {
                if (t.isZero) return this.Zero;
                if (t.isOne) return this.One;
                if (t.isNegativeOne) return this.NegativeOne;
                if (t.isNaN) return this.NaN;
                if (t.isNegativeInfinity) return this.NegativeInfinity;
                if (t.isPositiveInfinity) return this.PositiveInfinity;
              }
            }
            return new ht(this, t, { metadata: r });
          }
          rules(t, i) {
            return Fn(this, t, i);
          }
          getRuleSet(t) {
            if (t ?? (t = "standard-simplification"), t === "standard-simplification") return this._cache("standard-simplification-rules", () => Fn(this, hd, { canonical: !0 }));
            if (t === "solve-univariate") return this._cache("univariate-roots-rules", () => Fn(this, Hg));
            if (t === "harmonization") return this._cache("harmonization-rules", () => Fn(this, Jg));
          }
          _fn(t, i, r) {
            let n = (r == null ? void 0 : r.canonical) ?? !0;
            return new Oe(this, t, i, { ...r, canonical: n });
          }
          parse(t, i) {
            if (t == null) return null;
            if (typeof t != "string") throw Error("ce.parse(): expected a LaTeX string");
            let r = { imaginaryUnit: "\\imaginaryI", positiveInfinity: "\\infty", negativeInfinity: "-\\infty", notANumber: "\\operatorname{NaN}", decimalSeparator: this.decimalSeparator, digitGroup: 3, digitGroupSeparator: "\\,", exponentProduct: "\\cdot", beginExponentMarker: "10^{", endExponentMarker: "}", truncationMarker: "\\ldots", repeatingDecimal: "auto", skipSpace: !0, parseNumbers: "auto", getSymbolType: (a) => {
              let s = this.lookupDefinition(a);
              return s ? Te(s) ? s.operator.signature : Se(s) ? s.value.type : O.unknown : O.unknown;
            }, parseUnexpectedToken: (a, s) => null, preserveLatex: !1 }, n = bh(mr(t) ?? t, this._indexedLatexDictionary, { ...r, ...i });
            if (n === null) throw Error("Failed to parse LaTeX string");
            return this.box(n, { canonical: (i == null ? void 0 : i.canonical) ?? !0 });
          }
          ask(t) {
            let i = this.box(t, { canonical: !1 }), r = [], n = this.context.assumptions;
            for (let [a, s] of n) {
              let o = i.match(a);
              o !== null && s === !0 && r.push(o);
            }
            return r;
          }
          verify(t) {
            return !1;
          }
          assume(t) {
            try {
              let i = xa(t) ? this.parse(t, { canonical: !1 }) : this.box(t, { canonical: !1 });
              return this._generation += 1, dd(i);
            } catch (i) {
              throw console.error(i.message.toString()), i;
            }
          }
          forget(t) {
            var i;
            if (t === void 0) {
              (i = this.context.assumptions) == null || i.clear(), this._generation += 1;
              return;
            }
            if (Array.isArray(t)) {
              for (let r of t) this.forget(r);
              return;
            }
            if (typeof t == "string") for (let [r, n] of this.context.assumptions) r.has(t) && this.context.assumptions.delete(r);
            this._generation += 1;
          }
        }, di);
        function oc(e, t) {
          if (t == null || typeof t == "function") return;
          if (typeof t == "boolean") return t ? e.True : e.False;
          if (typeof t == "number" || typeof t == "bigint") return e.number(t);
          let i = e.box(t);
          if (!(i.unknowns.length > 0)) return i;
        }
        function lc(e, t) {
          if (typeof t == "function") return { evaluate: t, signature: "function" };
          if (t == null || typeof t == "boolean") return;
          let i = He(e.box(t));
          if (i !== void 0) return { evaluate: i, signature: "function" };
        }
        function uc(e, t, i) {
          var n;
          let r = "";
          if (Se(t)) {
            let a = [];
            t.value.holdUntil === "never" && a.push("(hold never)"), t.value.holdUntil === "N" && a.push("(hold until N)"), t.value.inferredType && a.push("inferred");
            let s = a.length > 0 ? ` ${a.join(" ")}` : "";
            r = `${Ur}${e}${tt}:${s}`, t.value.isConstant ? (r += ` const ${t.value.type.toString()}`, t.value.value !== void 0 && (r += ` = ${(n = t.value.value) == null ? void 0 : n.toString()}`)) : r += ` ${t.value.type.toString()}`;
          } else if (Te(t)) {
            let a = [];
            t.operator.inferredSignature && a.push("(inferred)");
            let s = a.length > 0 ? ` (${a.join(" ")})` : "";
            r = `${Ur}${e}${tt}:${s} ${t.operator.signature.toString()}`;
            let o = [];
            t.operator.lazy && o.push("lazy"), t.operator.scoped && o.push("scoped"), t.operator.broadcastable && o.push("broadcastable"), t.operator.associative && o.push("associative"), t.operator.commutative && o.push("commutative"), t.operator.idempotent && o.push("idempotent"), t.operator.involution && o.push("involution"), t.operator.pure || o.push("not pure");
            let l = o.map((u) => `${sr}${u}${tt}`).join(" ");
            l.length > 0 && (r += `
   └ ${l}`);
          } else r = "unknown";
          return i && (i.isValid ? i.isCanonical ? r += ` = ${sr}${i.toString()}${tt}` : r += ` = ${Tf}${i.toString()}${tt} (not canonical)` : r += ` = ${Ef}${i.toString()}${tt} (not valid)`), r;
        }
        var _d = "0.30.2";
        return globalThis[Symbol.for("io.cortexjs.compute-engine")] = { ComputeEngine: sc.prototype.constructor, version: "0.30.2" }, ce(se);
      })();
      /*! Bundled license information:
      
      		complex-esm/dist/src/complex.js:
      		  (**
      		   * @license Complex.js v2.1.1 12/05/2020
      		   *
      		   * Copyright (c) 2020, Robert Eisele (robert@xarg.org)
      		   * Dual licensed under the MIT or GPL Version 2 licenses.
      		   **)
      
      		decimal.js/decimal.mjs:
      		  (*!
      		   *  decimal.js v10.6.0
      		   *  An arbitrary-precision Decimal type for JavaScript.
      		   *  https://github.com/MikeMcl/decimal.js
      		   *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
      		   *  MIT Licence
      		   *)
      		*/
      Object.assign(m, v), Object.defineProperty(m, "__esModule", { value: !0 });
    }));
  })(Fr, Fr.exports)), Fr.exports;
}
var Ed = Td();
const dc = 2e3, Ls = /\\(?:text|textrm|textsf|texttt|mbox)\s*\{/g;
function Ad(N) {
  const h = (N ?? "").trim();
  if (!h) return [];
  const m = [];
  Ls.lastIndex = 0;
  let v;
  for (; (v = Ls.exec(h)) !== null; ) {
    const b = v.index + v[0].length;
    let w = 1, k = b;
    for (; k < h.length && w > 0; )
      h[k] === "{" && h[k - 1] !== "\\" ? w++ : h[k] === "}" && h[k - 1] !== "\\" && w--, k++;
    const D = h.slice(b, w === 0 ? k - 1 : k).trim();
    D && m.push(D), Ls.lastIndex = k;
  }
  return (/\\textasciicircum\b/.test(h) || /\\\^\{\}/.test(h) || /\\\^(?:\s|$)/.test(h)) && (m.some((b) => b.includes("^") || b.includes("textasciicircum")) || m.push("^ (acento literal)")), m;
}
function Od(N) {
  let h = (N ?? "").trim();
  if (!h) return "";
  let m = !0;
  for (; m; )
    m = !1, h = h.replace(/\\(?:text|textrm|textsf|texttt|mbox)\s*\{([^{}]*)\}/g, (v, b) => (m = !0, b));
  return h = h.replace(/\\textasciicircum\s*/g, "^"), h = h.replace(/\\\^\{\}\s*/g, "^"), h = h.replace(/\\\^\s+/g, "^"), h.replace(/\s+/g, " ").trim();
}
function nr(N, h) {
  let m = (N ?? "").trim();
  return m ? (m = m.replace(/\\left\s*([(\[{|])/g, "$1"), m = m.replace(/\\right\s*([)\]}|])/g, "$1"), m = m.replace(/\\left\s*\./g, ""), m = m.replace(/\\right\s*\./g, ""), m = m.replace(/\\(?:,|;|:|!|quad|qquad| )+/g, " "), m = m.replace(/\^\{\\prime\}/g, "'"), m = m.replace(/\^\\prime/g, "'"), m = m.replace(/\\prime/g, "'"), m = m.replace(/\\cdot/g, "\\cdot "), m = m.replace(/\\times/g, "\\cdot "), m = m.replace(/\\mathbin\{\/\}/g, "/"), m = m.replace(/\\slash\b/g, "/"), m = m.replace(/\\mathrm\{e\}/g, "e"), (h == null ? void 0 : h.decimalSeparator) === "," && (m = Id(m)), m.replace(/\s+/g, " ").trim()) : "";
}
function Id(N) {
  let h = "", m = 0;
  const v = [];
  for (; m < N.length; ) {
    const b = N[m];
    if (b === "(") {
      const w = N.slice(0, m).trimEnd(), k = /[a-zA-Z'\}]$/.test(w);
      v.push(k), h += b, m += 1;
      continue;
    }
    if (b === ")") {
      v.pop(), h += b, m += 1;
      continue;
    }
    if (b === ",") {
      const w = m > 0 ? N[m - 1] : "", k = m + 1 < N.length ? N[m + 1] : "";
      if (!v.some(Boolean) && /\d/.test(w) && /\d/.test(k)) {
        h += ".", m += 1;
        continue;
      }
    }
    h += b, m += 1;
  }
  return h;
}
function Ec(N, h) {
  const m = (N ?? "").trim();
  if (!m)
    return { valid: !1, normalized: "", error: "Digite uma expressão matemática antes de adicionar." };
  if (m.length > dc)
    return {
      valid: !1,
      normalized: "",
      error: `A expressão excede o limite de ${dc} caracteres.`
    };
  const v = Ad(m);
  if (v.length > 0) {
    const se = v[0].slice(0, 40);
    return {
      valid: !1,
      normalized: m,
      error: `Parte da expressão ("${se}") está em texto comum em vez de fórmula matemática (ex.: ^ literal em vez de expoente). Redigite em modo matemático ou use o teclado virtual (⌨).`
    };
  }
  const b = nr(m, h), w = [], k = { "(": ")", "{": "}", "[": "]" }, D = /* @__PURE__ */ new Set([")", "}", "]"]);
  for (let se = 0; se < b.length; se++) {
    const H = b[se];
    if (!(se > 0 && b[se - 1] === "\\" && (H === "{" || H === "}"))) {
      if (k[H])
        w.push(k[H]);
      else if (D.has(H) && w.pop() !== H)
        return {
          valid: !1,
          normalized: b,
          error: "Parênteses ou chaves desbalanceados. Verifique a abertura e o fechamento."
        };
    }
  }
  if (w.length > 0)
    return {
      valid: !1,
      normalized: b,
      error: "Faltou fechar parênteses ou chaves na expressão."
    };
  if (/\(\s*\)/.test(b))
    return {
      valid: !1,
      normalized: b,
      error: "Há parênteses vazios na expressão."
    };
  if (Md(b) > 1)
    return {
      valid: !1,
      normalized: b,
      error: "Escreva apenas uma igualdade por etapa (ex.: separe em duas linhas)."
    };
  const W = vi(b), ce = W ? [W.lhs, W.rhs] : [b];
  for (const se of ce) {
    const H = se.trim();
    if (!H)
      return {
        valid: !1,
        normalized: b,
        error: "Um dos lados da igualdade está vazio."
      };
    if (/(?:[+\-*/^]|\\cdot|\\frac\{\})\s*$/.test(H))
      return {
        valid: !1,
        normalized: b,
        error: 'Operador incompleto ao final da expressão (ex.: "2x +").'
      };
    if (/^(?:[+*/^]|\\cdot)/.test(H))
      return {
        valid: !1,
        normalized: b,
        error: "Operador inesperado no início da expressão."
      };
  }
  return { valid: !0, normalized: b };
}
function Md(N) {
  let h = 0, m = 0;
  for (let v = 0; v < N.length; v++) {
    const b = N[v];
    b === "(" || b === "{" || b === "[" ? h++ : b === ")" || b === "}" || b === "]" ? h = Math.max(0, h - 1) : b === "=" && h === 0 && m++;
  }
  return m;
}
function vi(N) {
  let h = 0;
  for (let m = 0; m < N.length; m++) {
    const v = N[m];
    if (v === "(" || v === "{" || v === "[") h++;
    else if (v === ")" || v === "}" || v === "]") h = Math.max(0, h - 1);
    else if (v === "=" && h === 0)
      return {
        lhs: N.slice(0, m).trim(),
        rhs: N.slice(m + 1).trim()
      };
  }
  return null;
}
function Ac(N) {
  const h = N.trim(), m = h.match(/^([a-zA-Z]+)'\s*\((.+)\)$/);
  if (m) {
    const D = m[1], G = m[2].trim(), W = /^[a-zA-Z]$/.test(G);
    return {
      kind: "lagrange",
      fnName: D,
      varName: W ? G : "x",
      evalAtLatex: W ? void 0 : G
    };
  }
  const v = h.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}\s*(?:\((.+)\)|([a-zA-Z]+\([^)]+\)))$/
  );
  if (v) {
    const D = v[1], G = (v[2] || v[3] || "").trim(), W = G.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
    return {
      kind: "leibniz",
      varName: D,
      fnName: W ? W[1] : void 0,
      innerExprLatex: W ? void 0 : G
    };
  }
  const b = h.match(
    /^\\frac\{\s*(?:d|\\partial)\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}$/
  );
  if (b)
    return {
      kind: "leibniz",
      fnName: b[1],
      varName: b[2]
    };
  const w = h.match(
    /^(?:d|\\partial)\s*([a-zA-Z]+)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])$/
  );
  if (w)
    return {
      kind: "leibniz",
      fnName: w[1],
      varName: w[2]
    };
  const k = h.match(
    /^(?:d|\\partial)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])\s*(?:\((.+)\)|([a-zA-Z]+\([^)]+\)))$/
  );
  if (k) {
    const D = k[1], G = (k[2] || k[3] || "").trim(), W = G.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
    return {
      kind: "leibniz",
      varName: D,
      fnName: W ? W[1] : void 0,
      innerExprLatex: W ? void 0 : G
    };
  }
  return null;
}
function Ic(N) {
  const m = N.trim().match(/^([a-zA-Z]+)\s*\((.+)\)$/);
  return !m || (/* @__PURE__ */ new Set(["sin", "cos", "tan", "ln", "log", "exp", "sqrt", "abs", "relu", "max", "min"])).has(m[1].toLowerCase()) ? null : { fnName: m[1], argLatex: m[2].trim() };
}
function bi(N, h = {}) {
  const m = { remaining: h.maxNodes ?? 500 }, v = h.env ?? {};
  try {
    const b = he(N, v, m);
    return typeof b == "number" && Number.isFinite(b) ? b : null;
  } catch {
    return null;
  }
}
function $d(N) {
  if (N.remaining -= 1, N.remaining < 0)
    throw new Error("Evaluation node budget exceeded");
}
function he(N, h, m) {
  if ($d(m), typeof N == "number")
    return N;
  if (typeof N == "string")
    return N in h ? h[N] : N === "Pi" ? Math.PI : N === "ExponentialE" || N === "e" ? Math.E : N === "ImaginaryUnit" ? NaN : NaN;
  if (typeof N == "object" && N !== null && !Array.isArray(N)) {
    const w = N;
    return typeof w.num == "string" || typeof w.num == "number" ? Number(w.num) : NaN;
  }
  if (!Array.isArray(N) || N.length === 0)
    return NaN;
  const [v, ...b] = N;
  if (typeof v != "string") return NaN;
  switch (v) {
    case "Add": {
      let w = 0;
      for (const k of b) w += he(k, h, m);
      return w;
    }
    case "Subtract":
      return b.length === 1 ? -he(b[0], h, m) : b.length === 2 ? he(b[0], h, m) - he(b[1], h, m) : NaN;
    case "Negate":
      return b.length === 1 ? -he(b[0], h, m) : NaN;
    case "Multiply": {
      let w = 1;
      for (const k of b) w *= he(k, h, m);
      return w;
    }
    case "Divide":
    case "Rational": {
      if (b.length !== 2) return NaN;
      const w = he(b[1], h, m);
      return w === 0 ? NaN : he(b[0], h, m) / w;
    }
    case "Power": {
      if (b.length !== 2) return NaN;
      const w = he(b[0], h, m), k = he(b[1], h, m);
      return Math.pow(w, k);
    }
    case "Square": {
      if (b.length !== 1) return NaN;
      const w = he(b[0], h, m);
      return w * w;
    }
    case "Sqrt": {
      if (b.length !== 1) return NaN;
      const w = he(b[0], h, m);
      return w < 0 ? NaN : Math.sqrt(w);
    }
    case "Exp":
      return b.length === 1 ? Math.exp(he(b[0], h, m)) : NaN;
    case "Ln": {
      if (b.length !== 1) return NaN;
      const w = he(b[0], h, m);
      return w <= 0 ? NaN : Math.log(w);
    }
    case "Log": {
      if (b.length === 1) {
        const w = he(b[0], h, m);
        return w <= 0 ? NaN : Math.log10(w);
      }
      if (b.length === 2) {
        const w = he(b[0], h, m), k = he(b[1], h, m);
        return w <= 0 || k <= 0 || k === 1 ? NaN : Math.log(w) / Math.log(k);
      }
      return NaN;
    }
    case "Sin":
      return b.length === 1 ? Math.sin(he(b[0], h, m)) : NaN;
    case "Cos":
      return b.length === 1 ? Math.cos(he(b[0], h, m)) : NaN;
    case "Tan":
      return b.length === 1 ? Math.tan(he(b[0], h, m)) : NaN;
    case "Tanh":
      return b.length === 1 ? Math.tanh(he(b[0], h, m)) : NaN;
    case "Abs":
      return b.length === 1 ? Math.abs(he(b[0], h, m)) : NaN;
    case "Delimiter":
    case "Hold":
      return b.length >= 1 ? he(b[0], h, m) : NaN;
    default:
      return NaN;
  }
}
function Lr(N) {
  const h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(["Pi", "ExponentialE", "ImaginaryUnit", "True", "False", "Nothing"]);
  function v(b) {
    if (typeof b == "string") {
      m.has(b) || h.add(b);
      return;
    }
    if (Array.isArray(b) && b.length > 0)
      for (let w = 1; w < b.length; w++)
        v(b[w]);
  }
  return v(N), h;
}
function Rd(N, h, m, v = {}) {
  const w = bi(N, { env: { ...v, [h]: m + 1e-5 } }), k = bi(N, { env: { ...v, [h]: m - 1e-5 } });
  if (w === null || k === null) return null;
  const D = (w - k) / (2 * 1e-5);
  return Number.isFinite(D) ? D : null;
}
function Mc(N) {
  if (!Array.isArray(N)) return 1;
  let h = 1;
  for (let m = 1; m < N.length; m++)
    h += Mc(N[m]);
  return h;
}
const Cd = 400, qd = [-3, -1.5, -0.5, 0.5, 1, 2, 3.5];
class Kn {
  constructor() {
    d(this, "id", "cortex-compute-engine");
    d(this, "capabilities", {
      symbolicEquivalence: !0,
      derivatives: !0,
      integrals: !1,
      limits: !1
    });
    d(this, "ce");
    this.ce = new Ed.ComputeEngine();
  }
  async parse(h, m) {
    const v = Ec(h, {
      decimalSeparator: m == null ? void 0 : m.decimalSeparator
    });
    if (!v.valid)
      return {
        valid: !1,
        normalized: v.normalized,
        error: v.error
      };
    try {
      const b = this.ce.parse(v.normalized, { canonical: !1 }), w = this.ce.parse(v.normalized, { canonical: !0 }), k = b.json, D = w.json;
      return ia(k) || ia(D) ? {
        valid: !1,
        normalized: v.normalized,
        error: "Expressão matemática não reconhecida. Verifique a sintaxe."
      } : Mc(D) > Cd ? {
        valid: !1,
        normalized: v.normalized,
        error: "Expressão muito extensa para validação simbólica."
      } : {
        valid: !0,
        normalized: v.normalized,
        rawJson: k,
        canonicalJson: D
      };
    } catch (b) {
      return {
        valid: !1,
        normalized: v.normalized,
        error: b instanceof Error ? b.message : "Erro ao interpretar expressão."
      };
    }
  }
  async differentiate(h, m, v) {
    if (v != null && v.aborted) return null;
    try {
      const b = await this.parse(h);
      if (!b.valid || !b.canonicalJson || v != null && v.aborted) return null;
      const w = this.ce.box(b.canonicalJson), k = this.ce.box(["D", w, m]).evaluate();
      if (v != null && v.aborted) return null;
      const D = k.json;
      return ia(D) || Array.isArray(D) && D[0] === "D" ? null : D;
    } catch {
      return null;
    }
  }
  async checkEquivalence(h, m, v, b) {
    if (b != null && b.aborted)
      return { equivalent: "undetermined", method: "symbolic" };
    try {
      const D = this.ce.box(h), G = this.ce.box(m);
      if (D.isSame(G))
        return { equivalent: !0, method: "symbolic" };
      const W = this.ce.box(["Subtract", D, G]), ce = W.simplify();
      if (ce.isEqual(0) || ce.json === 0)
        return { equivalent: !0, method: "symbolic" };
      const se = W.expand().simplify();
      if (se.isEqual(0) || se.json === 0)
        return { equivalent: !0, method: "symbolic" };
      if ((/* @__PURE__ */ new Set([
        ...Lr(h),
        ...Lr(m)
      ])).size === 0) {
        const ne = bi(h), je = bi(m);
        if (ne !== null && je !== null)
          return Math.abs(ne - je) <= 1e-9 ? { equivalent: !0, method: "symbolic" } : { equivalent: !1, method: "numerical_refutation" };
      }
    } catch {
    }
    if (b != null && b.aborted)
      return { equivalent: "undetermined", method: "symbolic" };
    const w = Array.from(
      /* @__PURE__ */ new Set([...Lr(h), ...Lr(m)])
    ), k = v && w.includes(v) ? v : w[0];
    if (w.length <= 1) {
      let D = 0;
      for (const G of qd) {
        if (b != null && b.aborted) break;
        const W = k ? { [k]: G } : {}, ce = bi(h, { env: W }), se = bi(m, { env: W });
        if (ce === null || se === null) continue;
        D++;
        const H = 1e-6 * Math.max(1, Math.abs(ce), Math.abs(se));
        if (Math.abs(ce - se) > H)
          return { equivalent: !1, method: "numerical_refutation" };
      }
      if (D >= 3)
        return { equivalent: !0, method: "numerical_check" };
    } else if (w.length <= 3) {
      let D = 0;
      const G = [-1.5, 0.5, 2];
      for (const W of G)
        for (const ce of G) {
          const se = {};
          w.forEach((ti, Et) => {
            se[ti] = Et === 0 ? W : Et === 1 ? ce : 1.25;
          });
          const H = bi(h, { env: se }), ne = bi(m, { env: se });
          if (H === null || ne === null) continue;
          D++;
          const je = 1e-6 * Math.max(1, Math.abs(H), Math.abs(ne));
          if (Math.abs(H - ne) > je)
            return { equivalent: !1, method: "numerical_refutation" };
        }
      if (D >= 3)
        return { equivalent: !0, method: "numerical_check" };
    }
    return { equivalent: "undetermined", method: "symbolic" };
  }
  /**
   * Substitutes a variable with a MathJSON expression in a function body,
   * returning the canonical MathJSON result.
   */
  substitute(h, m, v) {
    try {
      const b = this.ce.box(h), w = this.ce.box(v);
      return b.subs({ [m]: w }).canonical.json;
    } catch {
      return null;
    }
  }
  /**
   * Evaluates a canonical MathJSON expression to a simplified form via Compute Engine.
   */
  simplifyJson(h) {
    try {
      return this.ce.box(h).simplify().json;
    } catch {
      return h;
    }
  }
  /**
   * Converts MathJSON back to LaTeX for display (e.g. scratchpad quick eval).
   */
  toLatex(h) {
    try {
      return this.ce.box(h).latex;
    } catch {
      return "";
    }
  }
  /**
   * Pragmatic simplification check:
   * - Strict on pure numeric expressions (e.g. `1^2 + 12 + 2` -> false, `15` -> true).
   * - Conservative on algebraic expressions (allows both `2(x+6)` and `2x+12`,
   *   blocks obvious unreduced artifacts like `1*x`, `0+x`, `x^1`, `2x + 10 + 2`).
   */
  isSimplified(h, m) {
    return m ? ei(h) : $c(h);
  }
  dispose() {
  }
}
function ia(N) {
  if (!Array.isArray(N)) return !1;
  if (N[0] === "Error") return !0;
  for (let h = 1; h < N.length; h++)
    if (ia(N[h])) return !0;
  return !1;
}
function Lt(N) {
  return typeof N == "number" ? !0 : typeof N == "object" && N !== null && !Array.isArray(N) ? N.num !== void 0 : typeof N == "string" ? N === "Pi" || N === "ExponentialE" : !1;
}
function $c(N) {
  if (Lt(N)) return !0;
  if (!Array.isArray(N) || N.length === 0) return !1;
  const [h, ...m] = N;
  if (h === "Negate" && m.length === 1)
    return Lt(m[0]);
  if ((h === "Rational" || h === "Divide") && m.length === 2) {
    const v = zs(m[0]), b = zs(m[1]);
    return v !== null && b !== null && b !== 0 && b !== 1 ? Dd(Math.abs(v), Math.abs(b)) === 1 : !1;
  }
  if (h === "Sqrt" && m.length === 1) {
    const v = zs(m[0]);
    if (v !== null && v > 0) {
      const b = Math.sqrt(v);
      return !Number.isInteger(b);
    }
  }
  return h === "Delimiter" && m.length === 1 ? $c(m[0]) : !1;
}
function ei(N) {
  if (typeof N == "number" || typeof N == "string" || !Array.isArray(N) || N.length === 0) return !0;
  const [h, ...m] = N;
  if (h === "Add") {
    let v = 0;
    for (const b of m)
      if (Xn(b) || ((Lt(b) || bc(b)) && v++, !ei(b))) return !1;
    return !(v > 1);
  }
  if (h === "Subtract" && m.length === 2)
    return Xn(m[1]) || (Lt(m[0]) || bc(m[0])) && Lt(m[1]) ? !1 : ei(m[0]) && ei(m[1]);
  if (h === "Multiply") {
    let v = 0;
    for (const b of m)
      if (Xn(b) || yc(b) || (Lt(b) && v++, !ei(b))) return !1;
    return !(v > 1);
  }
  if (h === "Power" && m.length === 2)
    return Xn(m[1]) || yc(m[1]) || Lt(m[0]) && Lt(m[1]) ? !1 : ei(m[0]) && ei(m[1]);
  if (h === "Square" && m.length === 1)
    return Lt(m[0]) ? !1 : ei(m[0]);
  for (const v of m)
    if (!ei(v)) return !1;
  return !0;
}
function zs(N) {
  return typeof N == "number" && Number.isInteger(N) ? N : Array.isArray(N) && N[0] === "Negate" && typeof N[1] == "number" && Number.isInteger(N[1]) ? -N[1] : null;
}
function Xn(N) {
  return N === 0 || typeof N == "object" && N !== null && N.num === "0";
}
function yc(N) {
  return N === 1 || typeof N == "object" && N !== null && N.num === "1";
}
function bc(N) {
  return Array.isArray(N) && N[0] === "Negate" && Lt(N[1]);
}
function Dd(N, h) {
  let m = N, v = h;
  for (; v !== 0; ) {
    const b = m % v;
    m = v, v = b;
  }
  return m;
}
class Pd {
  constructor() {
    d(this, "functions", /* @__PURE__ */ new Map());
    d(this, "variables", /* @__PURE__ */ new Map());
  }
  clear() {
    this.functions.clear(), this.variables.clear();
  }
  clearUnlocked() {
    for (const [h, m] of this.functions.entries())
      m.locked || this.functions.delete(h);
    for (const [h, m] of this.variables.entries())
      m.locked || this.variables.delete(h);
  }
  registerLockedDefinition(h, m) {
    m.kind === "function" ? this.functions.set(m.name, {
      name: m.name,
      paramName: m.paramName || "x",
      rhsLatex: m.rhsLatex,
      canonicalRhs: m.canonicalRhs,
      locked: !0,
      sourceId: h.id
    }) : this.variables.set(m.name, {
      name: m.name,
      rhsLatex: m.rhsLatex,
      canonicalRhs: m.canonicalRhs,
      locked: !0
    });
  }
  registerAuxiliaryFunction(h, m, v, b) {
    const w = this.functions.get(h);
    return w != null && w.locked ? !1 : (this.functions.set(h, {
      name: h,
      paramName: m,
      rhsLatex: v,
      canonicalRhs: b,
      locked: !1
    }), !0);
  }
  registerAuxiliaryVariable(h, m, v, b) {
    const w = this.variables.get(h);
    return w != null && w.locked ? !1 : (this.variables.set(h, {
      name: h,
      rhsLatex: m,
      canonicalRhs: v,
      locked: !1,
      sequence: b
    }), !0);
  }
  getFunction(h) {
    return this.functions.get(h);
  }
  getVariable(h) {
    return this.variables.get(h);
  }
  isLockedFunction(h) {
    var m;
    return !!((m = this.functions.get(h)) != null && m.locked);
  }
  isLockedVariable(h) {
    var m;
    return !!((m = this.variables.get(h)) != null && m.locked);
  }
  listFunctions() {
    return Array.from(this.functions.values());
  }
  listVariables() {
    return Array.from(this.variables.values());
  }
}
function Fd(N, h) {
  const m = vi(N);
  if (!m)
    return { intent: "expression" };
  const { lhs: v, rhs: b } = m, w = Ac(v);
  if (w) {
    const G = w.fnName ? `${w.fnName}'(${w.evalAtLatex ?? w.varName})` : `d/d${w.varName}(${w.innerExprLatex ?? ""})`;
    return {
      intent: "derivative",
      lhs: v,
      rhs: b,
      targetKey: G,
      fnName: w.fnName,
      varName: w.varName,
      evalAtLatex: w.evalAtLatex,
      innerExprLatex: w.innerExprLatex
    };
  }
  const k = Ic(v);
  if (k) {
    const G = /^[a-zA-Z]$/.test(k.argLatex);
    return !h.getFunction(k.fnName) && G ? {
      intent: "auxiliary_definition",
      lhs: v,
      rhs: b,
      targetKey: `${k.fnName}(${k.argLatex})`,
      fnName: k.fnName,
      argLatex: k.argLatex
    } : {
      intent: "evaluation",
      lhs: v,
      rhs: b,
      targetKey: `${k.fnName}(${k.argLatex})`,
      fnName: k.fnName,
      argLatex: k.argLatex
    };
  }
  const D = v.match(/^([a-zA-Z])$/);
  if (D) {
    const G = D[1];
    if (!h.isLockedVariable(G))
      return {
        intent: "auxiliary_definition",
        lhs: v,
        rhs: b,
        targetKey: G,
        varName: G
      };
  }
  return {
    intent: "equality",
    lhs: v,
    rhs: b
  };
}
async function Ld(N, h, m, v, b) {
  if (!N)
    return { coherent: !0 };
  for (const w of m) {
    if (w.status !== "correct") continue;
    const k = vi(w.latex);
    if (!k || vc(k.lhs) !== vc(N)) continue;
    const G = await v.parse(k.rhs);
    if (!G.valid || G.canonicalJson === void 0) continue;
    if ((await v.checkEquivalence(
      G.canonicalJson,
      h,
      void 0,
      b
    )).equivalent === !1)
      return {
        coherent: !1,
        contradictsSequence: w.sequence,
        contradictsLatex: w.latex
      };
  }
  return { coherent: !0 };
}
function vc(N) {
  return N.replace(/\^\{\\prime\}/g, "'").replace(/\^\\prime/g, "'").replace(/\\prime/g, "'").replace(/\\left|\\right/g, "").replace(/\s+/g, "");
}
function Xt(N, h) {
  var v, b, w, k;
  const m = ((b = (v = h == null ? void 0 : h.matchedGoal) == null ? void 0 : v.hints) == null ? void 0 : b.filter(Boolean)) ?? [];
  if (N === "scope_override") {
    const D = (h == null ? void 0 : h.fnName) ?? "f";
    return {
      message: `A definição de ${D} pertence ao enunciado e não é equivalente ao que você escreveu.`,
      detail: "Você não pode redefinir uma função do enunciado; verifique os termos originais.",
      severity: "error",
      hints: m.length > 0 ? m : [
        `Confira a expressão original de ${D} nas definições do exercício.`,
        `Se quiser testar valores específicos, use um ponto numérico como ${D}(1) = ...`
      ]
    };
  }
  if (N === "contradiction") {
    const D = (h == null ? void 0 : h.contradictsSequence) ?? 1, G = (h == null ? void 0 : h.contradictsLatex) ?? "";
    return {
      message: `Esta afirmação contradiz a etapa #${D} (${G}).`,
      detail: "Duas etapas válidas sobre o mesmo alvo não podem resultar em valores diferentes.",
      severity: "error",
      hints: [
        `Compare o resultado desta linha com a etapa #${D}.`,
        "Se a etapa anterior estiver errada, edite ou remova-a para revalidar a sequência."
      ]
    };
  }
  if (N === "unknown_function")
    return {
      message: `A função "${(h == null ? void 0 : h.fnName) ?? "função"}" não foi definida no enunciado nem em etapas anteriores.`,
      severity: "error",
      hints: [
        "Use apenas funções definidas no enunciado ou declare uma função auxiliar antes."
      ]
    };
  if (N === "derivative_error") {
    const D = [
      "Há um erro na aplicação das regras de derivação.",
      "Revise cada termo: regra da potência, constantes (derivada = 0) ou Regra da Cadeia se for função composta."
    ];
    return h != null && h.allowRevealReference && ((w = h == null ? void 0 : h.matchedGoal) != null && w.latex) && D.push(`Forma de referência esperada: ${h.matchedGoal.latex}`), {
      message: "A derivada informada não equivale à derivada esperada para esta função.",
      severity: "error",
      hints: m.length > 0 ? m : D
    };
  }
  if (N === "arithmetic_or_eval") {
    const D = [
      "O valor calculado não corresponde à substituição correta na expressão.",
      "Substitua a variável passo a passo e faça cada operação aritmética separadamente."
    ];
    return h != null && h.allowRevealReference && ((k = h == null ? void 0 : h.matchedGoal) != null && k.latex) && D.push(`Forma de referência esperada: ${h.matchedGoal.latex}`), {
      message: "O resultado da avaliação não está correto.",
      severity: "error",
      hints: m.length > 0 ? m : D
    };
  }
  return N === "unsimplified" ? {
    message: "Passo intermediário válido! Agora simplifique a expressão para concluir a meta.",
    severity: "info",
    hints: ["Execute as operações numéricas ou agrupe termos semelhantes até a forma final."]
  } : {
    message: "Os dois lados da igualdade não são equivalentes.",
    severity: "error",
    hints: m.length > 0 ? m : [
      "Verifique sinais, expoentes e distribuições nos dois lados da igualdade."
    ]
  };
}
let xc = 0;
function Nc(N) {
  return xc += 1, `${N}_${Date.now().toString(36)}_${xc}`;
}
class Vd {
  constructor(h = {}) {
    d(this, "adapter");
    d(this, "scope", new Pd());
    d(this, "exercise", {
      id: "scratchpad",
      statement: "",
      definitions: [],
      expectedResults: []
    });
    d(this, "mode");
    d(this, "variant");
    d(this, "locale");
    d(this, "assertions", []);
    d(this, "startedAt");
    d(this, "completedAt");
    d(this, "activeAbortController", null);
    this.adapter = h.adapter ?? new Kn(), this.mode = h.mode ?? "guided", this.variant = h.variant ?? "exercise", this.locale = h.locale ?? "pt-BR";
  }
  setAdapter(h) {
    this.adapter = h;
  }
  getAdapter() {
    return this.adapter;
  }
  setMode(h) {
    this.mode = h, this.recomputeCompletionTimestamp();
  }
  getMode() {
    return this.mode;
  }
  setVariant(h) {
    this.variant = h;
  }
  getVariant() {
    return this.variant;
  }
  setLocale(h) {
    this.locale = h;
  }
  getExercise() {
    return this.exercise;
  }
  async setExercise(h) {
    var m;
    this.abortPending(), this.exercise = h, (m = h.validation) != null && m.mode && (this.mode = h.validation.mode), this.assertions = [], this.startedAt = void 0, this.completedAt = void 0, this.scope.clear(), await this.registerExerciseDefinitions(), h.initialAssertions && h.initialAssertions.length > 0 && (this.assertions = h.initialAssertions.map((v, b) => ({
      ...v,
      sequence: b + 1
    })), await this.revalidateAll());
  }
  async registerExerciseDefinitions() {
    this.scope.clear();
    const h = this.exercise.definitions ?? [];
    for (const m of h) {
      const v = nr(m.expression, {
        decimalSeparator: this.resolveDecimalSeparator()
      }), b = vi(v);
      if (!b) continue;
      const w = Ic(b.lhs), k = await this.adapter.parse(b.rhs, {
        decimalSeparator: this.resolveDecimalSeparator()
      });
      w ? this.scope.registerLockedDefinition(m, {
        kind: "function",
        name: w.fnName,
        paramName: w.argLatex,
        rhsLatex: b.rhs,
        canonicalRhs: k.canonicalJson
      }) : /^[a-zA-Z]$/.test(b.lhs.trim()) && this.scope.registerLockedDefinition(m, {
        kind: "variable",
        name: b.lhs.trim(),
        rhsLatex: b.rhs,
        canonicalRhs: k.canonicalJson
      });
    }
  }
  resolveDecimalSeparator() {
    var m;
    const h = (m = this.exercise.validation) == null ? void 0 : m.decimalSeparator;
    return h === "," || h === "." ? h : ".";
  }
  abortPending() {
    this.activeAbortController && (this.activeAbortController.abort(), this.activeAbortController = null);
  }
  async parseAssertionInput(h) {
    const m = this.resolveDecimalSeparator(), v = Ec(h, { decimalSeparator: m });
    if (!v.valid)
      return { valid: !1, error: v.error };
    const b = vi(v.normalized);
    if (b && Ac(b.lhs)) {
      const k = await this.adapter.parse(b.rhs, { decimalSeparator: m });
      return k.valid ? { valid: !0, canonicalJson: k.canonicalJson } : { valid: !1, error: k.error };
    }
    const w = await this.adapter.parse(h, { decimalSeparator: m });
    return w.valid ? { valid: !0, canonicalJson: w.canonicalJson } : { valid: !1, error: w.error };
  }
  async addAssertion(h) {
    const m = await this.parseAssertionInput(h);
    if (!m.valid)
      return { assertion: {
        id: Nc("assert"),
        sequence: this.assertions.length + 1,
        latex: h.trim(),
        status: "invalid_syntax",
        feedback: {
          message: m.error || "Sintaxe matemática inválida.",
          severity: "error"
        },
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      }, added: !1 };
    this.startedAt || (this.startedAt = (/* @__PURE__ */ new Date()).toISOString());
    const v = (/* @__PURE__ */ new Date()).toISOString(), b = {
      id: Nc("assert"),
      sequence: this.assertions.length + 1,
      latex: h.trim(),
      canonical: m.canonicalJson,
      status: "validating",
      hintLevel: 0,
      createdAt: v
    };
    return this.assertions.push(b), this.abortPending(), this.activeAbortController = new AbortController(), await this.validateSingleAssertion(
      b,
      this.assertions.slice(0, -1),
      this.activeAbortController.signal
    ), this.recomputeCompletionTimestamp(), { assertion: { ...b }, added: !0 };
  }
  async updateAssertion(h, m) {
    const v = this.assertions.findIndex((w) => w.id === h);
    if (v === -1)
      return this.addAssertion(m);
    const b = await this.parseAssertionInput(m);
    if (!b.valid)
      return { assertion: {
        ...this.assertions[v],
        latex: m.trim(),
        status: "invalid_syntax",
        feedback: {
          message: b.error || "Sintaxe matemática inválida.",
          severity: "error"
        }
      }, added: !1 };
    this.assertions[v] = {
      ...this.assertions[v],
      latex: m.trim(),
      canonical: b.canonicalJson,
      hintLevel: 0,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    for (let w = v + 1; w < this.assertions.length; w++)
      this.assertions[w].isStale = !0;
    return await this.revalidateAll(), { assertion: { ...this.assertions[v] }, added: !0 };
  }
  async removeAssertion(h) {
    const m = this.assertions.findIndex((v) => v.id === h);
    if (m !== -1) {
      this.assertions.splice(m, 1);
      for (let v = 0; v < this.assertions.length; v++)
        this.assertions[v].sequence = v + 1, v >= m && (this.assertions[v].isStale = !0);
      await this.revalidateAll();
    }
  }
  async revalidateAll() {
    this.abortPending(), this.activeAbortController = new AbortController();
    const h = this.activeAbortController.signal;
    this.scope.clearUnlocked();
    for (let m = 0; m < this.assertions.length && !h.aborted; m++) {
      const v = this.assertions[m];
      v.sequence = m + 1, v.isStale = !1, await this.validateSingleAssertion(
        v,
        this.assertions.slice(0, m),
        h
      );
    }
    this.recomputeCompletionTimestamp();
  }
  revealNextHint(h) {
    var w, k;
    const m = this.assertions.find((D) => D.id === h);
    if (!m) return null;
    const v = ((k = (w = m.feedback) == null ? void 0 : w.hints) == null ? void 0 : k.length) ?? 0, b = m.hintLevel ?? 0;
    return b < v && (m.hintLevel = b + 1), { ...m };
  }
  getAssertions() {
    return this.assertions.map((h) => ({ ...h }));
  }
  getMatchedGoalIds() {
    var m;
    const h = /* @__PURE__ */ new Set();
    for (const v of this.assertions)
      v.status === "correct" && v.stepKind === "goal_match" && ((m = v.validation) != null && m.matchedExpectedResultId) && h.add(v.validation.matchedExpectedResultId);
    return Array.from(h);
  }
  getResult() {
    const h = this.getMatchedGoalIds(), m = this.assertions.length, v = this.assertions.filter((k) => k.status === "correct").length, b = this.assertions.filter(
      (k) => k.status === "pending" || k.status === "validating"
    ).length, w = this.assertions.filter((k) => k.status === "incorrect").length;
    return {
      exerciseId: this.exercise.id,
      mode: this.mode,
      assertions: this.getAssertions(),
      matchedGoalIds: h,
      progress: {
        totalAssertions: m,
        correctAssertions: v,
        pendingAssertions: b,
        incorrectAssertions: w
      },
      completed: this.isCompleted(h, w),
      startedAt: this.startedAt,
      completedAt: this.completedAt
    };
  }
  async restoreResult(h) {
    this.abortPending(), this.mode = h.mode ?? this.mode, this.startedAt = h.startedAt, this.completedAt = h.completedAt, this.assertions = (h.assertions ?? []).map((m, v) => ({
      ...m,
      sequence: v + 1
    })), await this.revalidateAll();
  }
  reset() {
    this.abortPending(), this.assertions = [], this.startedAt = void 0, this.completedAt = void 0, this.scope.clearUnlocked();
  }
  isCompleted(h, m) {
    if (this.variant === "scratchpad") return !1;
    const b = (this.exercise.expectedResults ?? []).filter((k) => k.required !== !1);
    return b.length === 0 || !b.every((k) => h.includes(k.id)) ? !1 : this.mode === "strict" ? m === 0 : !0;
  }
  recomputeCompletionTimestamp() {
    const h = this.getMatchedGoalIds(), m = this.assertions.filter((v) => v.status === "incorrect").length;
    this.isCompleted(h, m) ? this.completedAt || (this.completedAt = (/* @__PURE__ */ new Date()).toISOString()) : this.completedAt = void 0;
  }
  async validateSingleAssertion(h, m, v) {
    const b = this.resolveDecimalSeparator(), w = nr(h.latex, { decimalSeparator: b }), k = Fd(w, this.scope);
    if (h.intent = k.intent, k.intent === "expression") {
      if (this.variant === "scratchpad") {
        const pe = await this.adapter.parse(w, { decimalSeparator: b });
        let oe = "";
        if (pe.valid && pe.canonicalJson && this.adapter instanceof Kn) {
          const Y = this.adapter.simplifyJson(pe.canonicalJson), Ee = this.adapter.toLatex(Y);
          Ee && Ee !== w && (oe = `Forma simplificada: ${Ee}`);
        }
        h.status = "unverified", h.stepKind = null, h.feedback = {
          message: "Expressão registrada no rascunho.",
          detail: oe || void 0,
          severity: "info"
        }, h.validation = {
          engineId: this.adapter.id,
          method: "scratchpad",
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
      this.mode === "exploratory" ? (h.status = "unverified", h.stepKind = null, h.feedback = {
        message: "Expressão válida registrada sem verificação de igualdade (modo exploratório).",
        severity: "info"
      }) : (h.status = "incomplete", h.stepKind = null, h.feedback = {
        message: "Expressão sem igualdade. Escreva uma afirmação completa (ex.: f(1) = 15 ou f'(x) = ...).",
        severity: "warning"
      }), h.validation = {
        engineId: this.adapter.id,
        validatedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      return;
    }
    const D = k.lhs ?? "", G = k.rhs ?? "", W = await this.adapter.parse(G, { decimalSeparator: b });
    if (!W.valid || W.canonicalJson === void 0) {
      h.status = "invalid_syntax", h.stepKind = null, h.feedback = {
        message: W.error || "Lado direito da igualdade inválido.",
        severity: "error"
      };
      return;
    }
    const ce = W.canonicalJson, se = W.rawJson ?? ce, H = Lr(ce).size > 0;
    if (k.intent === "auxiliary_definition") {
      k.fnName && k.argLatex ? this.scope.registerAuxiliaryFunction(
        k.fnName,
        k.argLatex,
        G,
        ce
      ) : k.varName && this.scope.registerAuxiliaryVariable(
        k.varName,
        G,
        ce,
        h.sequence
      ), h.status = "correct", h.stepKind = "intermediate", h.feedback = {
        message: this.variant === "scratchpad" ? `Definição "${D}" registrada no rascunho.` : `Definição auxiliar "${D}" registrada.`,
        severity: "success"
      }, h.validation = {
        engineId: this.adapter.id,
        method: "scope_definition",
        validatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }, await this.tryMatchExpectedGoal(h, ce, se, H, v);
      return;
    }
    let ne = !1, je = "symbolic";
    if (k.intent === "evaluation") {
      const pe = k.fnName ?? "", oe = this.scope.getFunction(pe);
      if (!oe) {
        h.status = "incorrect", h.stepKind = null, h.feedback = Xt("unknown_function", { fnName: pe }), h.validation = { engineId: this.adapter.id, validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
        return;
      }
      const Y = k.argLatex ?? "", Ee = Y === oe.paramName;
      if (Ee && !oe.locked && this.variant === "scratchpad") {
        this.scope.registerAuxiliaryFunction(pe, oe.paramName, G, ce), h.status = "correct", h.stepKind = "intermediate", h.feedback = {
          message: `Função ${pe}(${oe.paramName}) atualizada no rascunho.`,
          severity: "success"
        }, h.validation = { engineId: this.adapter.id, method: "scope_definition", validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
        return;
      }
      let ve = null;
      if (Ee)
        ve = oe.canonicalRhs ?? null;
      else {
        const At = await this.adapter.parse(Y, { decimalSeparator: b });
        if (At.valid && At.canonicalJson !== void 0 && oe.canonicalRhs !== void 0)
          if (this.adapter instanceof Kn)
            ve = this.adapter.substitute(
              oe.canonicalRhs,
              oe.paramName,
              At.canonicalJson
            );
          else {
            const Ci = oe.rhsLatex.replace(
              new RegExp(`\\b${oe.paramName}\\b`, "g"),
              `(${Y})`
            );
            ve = (await this.adapter.parse(Ci, { decimalSeparator: b })).canonicalJson ?? null;
          }
      }
      if (ve === null) {
        h.status = "incorrect", h.stepKind = null, h.feedback = Xt("arithmetic_or_eval", { fnName: pe });
        return;
      }
      const mt = await this.adapter.checkEquivalence(
        ve,
        ce,
        oe.paramName,
        v
      );
      if (je = mt.method, mt.equivalent === !0 && !(this.mode === "strict" && mt.method === "numerical_check"))
        ne = !0;
      else {
        const At = this.findMatchingGoalHint(k.targetKey);
        h.status = "incorrect", h.stepKind = null, h.feedback = Xt(
          Ee && oe.locked ? "scope_override" : "arithmetic_or_eval",
          {
            fnName: pe,
            matchedGoal: At,
            allowRevealReference: this.mode !== "strict"
          }
        ), h.validation = {
          engineId: this.adapter.id,
          method: mt.method,
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
    } else if (k.intent === "derivative") {
      let pe = k.varName ?? "x", oe = k.innerExprLatex;
      if (k.fnName) {
        const ve = this.scope.getFunction(k.fnName);
        if (!ve) {
          h.status = "incorrect", h.stepKind = null, h.feedback = Xt("unknown_function", {
            fnName: k.fnName
          }), h.validation = { engineId: this.adapter.id, validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
          return;
        }
        oe = ve.rhsLatex, k.evalAtLatex && (pe = ve.paramName);
      }
      if (!oe) {
        h.status = "invalid_syntax", h.stepKind = null, h.feedback = {
          message: "Não foi possível identificar a expressão a derivar.",
          severity: "error"
        };
        return;
      }
      let Y = await this.adapter.differentiate(oe, pe, v);
      if (!Y) {
        h.status = "incorrect", h.stepKind = null, h.feedback = Xt("derivative_error", {
          matchedGoal: this.findMatchingGoalHint(k.targetKey)
        }), h.validation = { engineId: this.adapter.id, validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
        return;
      }
      if (k.evalAtLatex) {
        const ve = await this.adapter.parse(k.evalAtLatex, { decimalSeparator: b });
        if (ve.valid && ve.canonicalJson !== void 0 && this.adapter instanceof Kn) {
          const mt = this.adapter.substitute(Y, pe, ve.canonicalJson);
          mt !== null && (Y = mt);
        }
      }
      const Ee = await this.adapter.checkEquivalence(Y, ce, pe, v);
      if (je = Ee.method, Ee.equivalent === !0 && !(this.mode === "strict" && Ee.method === "numerical_check"))
        ne = !0;
      else {
        h.status = "incorrect", h.stepKind = null, h.feedback = Xt("derivative_error", {
          matchedGoal: this.findMatchingGoalHint(k.targetKey),
          allowRevealReference: this.mode !== "strict"
        }), h.validation = {
          engineId: this.adapter.id,
          method: Ee.method,
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
    } else if (k.intent === "equality") {
      const pe = await this.adapter.parse(D, { decimalSeparator: b });
      if (!pe.valid || pe.canonicalJson === void 0) {
        h.status = "invalid_syntax", h.stepKind = null, h.feedback = {
          message: pe.error || "Lado esquerdo da igualdade inválido.",
          severity: "error"
        };
        return;
      }
      const oe = await this.adapter.checkEquivalence(
        pe.canonicalJson,
        ce,
        void 0,
        v
      );
      if (je = oe.method, oe.equivalent === !0 && !(this.mode === "strict" && oe.method === "numerical_check"))
        ne = !0;
      else {
        h.status = "incorrect", h.stepKind = null, h.feedback = Xt("equality_false"), h.validation = {
          engineId: this.adapter.id,
          method: oe.method,
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
    }
    if (!ne) return;
    const ti = await Ld(
      k.targetKey,
      ce,
      m,
      this.adapter,
      v
    );
    if (!ti.coherent) {
      h.status = "incorrect", h.stepKind = "contradiction", h.feedback = Xt("contradiction", {
        contradictsSequence: ti.contradictsSequence,
        contradictsLatex: ti.contradictsLatex
      }), h.validation = {
        engineId: this.adapter.id,
        method: je,
        validatedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      return;
    }
    h.status = "correct", h.stepKind = "intermediate", h.validation = {
      engineId: this.adapter.id,
      method: je,
      validatedAt: (/* @__PURE__ */ new Date()).toISOString()
    }, await this.tryMatchExpectedGoal(h, ce, se, H, v) || (h.feedback = {
      message: "Passo matematicamente válido.",
      severity: "success"
    });
  }
  async tryMatchExpectedGoal(h, m, v, b, w) {
    const k = this.exercise.expectedResults ?? [];
    if (k.length === 0) return !1;
    const D = this.resolveDecimalSeparator(), G = vi(
      nr(h.latex, { decimalSeparator: D })
    );
    if (!G) return !1;
    for (const W of k) {
      const ce = [W.latex, ...W.acceptedFormsLatex ?? []];
      for (const se of ce) {
        const H = nr(se, { decimalSeparator: D }), ne = vi(H);
        if (!ne || ea(G.lhs) !== ea(ne.lhs))
          continue;
        const je = await this.adapter.parse(ne.rhs, { decimalSeparator: D });
        if (!(!je.valid || je.canonicalJson === void 0 || (await this.adapter.checkEquivalence(
          m,
          je.canonicalJson,
          void 0,
          w
        )).equivalent !== !0))
          return W.requireSimplified && !this.adapter.isSimplified(v, b) ? (h.stepKind = "intermediate", h.feedback = Xt("unsimplified"), !0) : (h.stepKind = "goal_match", h.validation = {
            engineId: this.adapter.id,
            ...h.validation,
            matchedExpectedResultId: W.id
          }, h.feedback = {
            message: W.description ? `Meta concluída: ${W.description}` : "Meta concluída!",
            severity: "success"
          }, !0);
      }
    }
    return !1;
  }
  findMatchingGoalHint(h) {
    if (!h) return;
    const m = ea(h);
    return (this.exercise.expectedResults ?? []).find((v) => {
      const b = vi(nr(v.latex));
      return b && ea(b.lhs) === m;
    });
  }
}
function ea(N) {
  return N.replace(/\s+/g, "");
}
export {
  Kn as CortexEngineAdapter,
  Vd as MathWorkspaceCore,
  Pd as ScopeManager,
  Xt as buildErrorFeedback,
  Ld as checkCoherence,
  Fd as classifyAssertionIntent,
  Od as convertNonMathTextToFormula,
  Mc as countAstNodes,
  Ad as detectNonMathTextSegments,
  bi as evaluateMathJson,
  Lr as extractSymbols,
  nr as normalizeLatex,
  Rd as numericalDerivativeAt,
  Ac as parseDerivativeTarget,
  Ic as parseFunctionCall,
  Ec as preValidateLatex,
  vi as splitTopLevelEquality
};
