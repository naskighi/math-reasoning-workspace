var Vg = Object.defineProperty;
var Bg = (y, c, p) => c in y ? Vg(y, c, { enumerable: !0, configurable: !0, writable: !0, value: p }) : y[c] = p;
var b = (y, c, p) => Bg(y, typeof c != "symbol" ? c + "" : c, p);
var Hr = { exports: {} }, Zg = Hr.exports, _c;
function Gg() {
  return _c || (_c = 1, (function(y, c) {
    (function(p, g) {
      g(c);
    })(Zg, (function(p) {
      var g = (() => {
        var oe, yc, vc, bc, xc, Nc, Ai;
        var d = Object.defineProperty, v = Object.getOwnPropertyDescriptor, w = Object.getOwnPropertyNames, _ = Object.prototype.hasOwnProperty, E = (e, t) => {
          for (var i in t) d(e, i, { get: t[i], enumerable: !0 });
        }, C = (e, t, i, r) => {
          if (t && typeof t == "object" || typeof t == "function") for (let n of w(t)) !_.call(e, n) && n !== i && d(e, n, { get: () => t[n], enumerable: !(r = v(t, n)) || r.enumerable });
          return e;
        }, $ = (e) => C(d({}, "__esModule", { value: !0 }), e), G = {};
        E(G, { BoxedType: () => Y, ComputeEngine: () => hc, NumericValue: () => Ge, version: () => Og });
        var A = Math.cosh || function(e) {
          return Math.abs(e) < 1e-9 ? 1 - e : (Math.exp(e) + Math.exp(-e)) * 0.5;
        }, D = Math.sinh || function(e) {
          return Math.abs(e) < 1e-9 ? e : (Math.exp(e) - Math.exp(-e)) * 0.5;
        }, z = function(e) {
          var t = Math.PI / 4;
          if (-t > e || e > t) return Math.cos(e) - 1;
          var i = e * e;
          return i * (i * (i * (i * (i * (i * (i * (i / 20922789888e3 - 1 / 87178291200) + 1 / 479001600) - 1 / 3628800) + 1 / 40320) - 1 / 720) + 1 / 24) - 1 / 2);
        }, re = function(e, t) {
          var i = Math.abs(e), r = Math.abs(t);
          return i < 3e3 && r < 3e3 ? Math.sqrt(i * i + r * r) : (i < r ? (i = r, r = e / t) : r = t / e, i * Math.sqrt(1 + r * r));
        }, O = function() {
          throw SyntaxError("Invalid Param");
        };
        function P(e, t) {
          var i = Math.abs(e), r = Math.abs(t);
          return e === 0 ? Math.log(r) : t === 0 ? Math.log(i) : i < 3e3 && r < 3e3 ? Math.log(e * e + t * t) * 0.5 : (e = e / 2, t = t / 2, 0.5 * Math.log(e * e + t * t) + Math.LN2);
        }
        var U = function(e, t) {
          var i = { re: 0, im: 0 };
          if (e == null) i.re = i.im = 0;
          else if (t !== void 0) i.re = e, i.im = t;
          else switch (typeof e) {
            case "object":
              if ("im" in e && "re" in e) i.re = e.re, i.im = e.im;
              else if ("abs" in e && "arg" in e) {
                if (!Number.isFinite(e.abs) && Number.isFinite(e.arg)) return j.INFINITY;
                i.re = e.abs * Math.cos(e.arg), i.im = e.abs * Math.sin(e.arg);
              } else if ("r" in e && "phi" in e) {
                if (!Number.isFinite(e.r) && Number.isFinite(e.phi)) return j.INFINITY;
                i.re = e.r * Math.cos(e.phi), i.im = e.r * Math.sin(e.phi);
              } else e.length === 2 ? (i.re = e[0], i.im = e[1]) : O();
              break;
            case "string":
              i.im = i.re = 0;
              var r = e.match(/\d+\.?\d*e[+-]?\d+|\d+\.?\d*|\.\d+|./g), n = 1, a = 0;
              r === null && O();
              for (var s = 0; s < r.length; s++) {
                var o = r[s];
                o === " " || o === "	" || o === `
` || (o === "+" ? n++ : o === "-" ? a++ : o === "i" || o === "I" ? (n + a === 0 && O(), r[s + 1] !== " " && !isNaN(Number(r[s + 1])) ? (i.im += parseFloat((a % 2 ? "-" : "") + r[s + 1]), s++) : i.im += parseFloat((a % 2 ? "-" : "") + "1"), n = a = 0) : ((n + a === 0 || isNaN(Number(o))) && O(), r[s + 1] === "i" || r[s + 1] === "I" ? (i.im += parseFloat((a % 2 ? "-" : "") + o), s++) : i.re += parseFloat((a % 2 ? "-" : "") + o), n = a = 0));
              }
              n + a > 0 && O();
              break;
            case "number":
              i.im = 0, i.re = e;
              break;
            default:
              O();
          }
          return isNaN(i.re) || isNaN(i.im), i;
        }, j = class q {
          constructor(t, i) {
            this.re = 0, this.im = 0;
            var r = U(t, i);
            this.re = r.re, this.im = r.im;
          }
          sign() {
            var t = this.abs();
            return new q(this.re / t, this.im / t);
          }
          add(t, i) {
            var r = new q(t, i);
            return this.isInfinite() && r.isInfinite() ? q.NAN : this.isInfinite() || r.isInfinite() ? q.INFINITY : new q(this.re + r.re, this.im + r.im);
          }
          sub(t, i) {
            var r = new q(t, i);
            return this.isInfinite() && r.isInfinite() ? q.NAN : this.isInfinite() || r.isInfinite() ? q.INFINITY : new q(this.re - r.re, this.im - r.im);
          }
          mul(t, i) {
            var r = new q(t, i);
            return this.isInfinite() && r.isZero() || this.isZero() && r.isInfinite() ? q.NAN : this.isInfinite() || r.isInfinite() ? q.INFINITY : r.im === 0 && this.im === 0 ? new q(this.re * r.re, 0) : new q(this.re * r.re - this.im * r.im, this.re * r.im + this.im * r.re);
          }
          div(t, i) {
            var r = new q(t, i);
            if (this.isZero() && r.isZero() || this.isInfinite() && r.isInfinite()) return q.NAN;
            if (this.isInfinite() || r.isZero()) return q.INFINITY;
            if (this.isZero() || r.isInfinite()) return q.ZERO;
            t = this.re, i = this.im;
            var n = r.re, a = r.im, s, o;
            return a === 0 ? new q(t / n, i / n) : Math.abs(n) < Math.abs(a) ? (o = n / a, s = n * o + a, new q((t * o + i) / s, (i * o - t) / s)) : (o = a / n, s = a * o + n, new q((t + i * o) / s, (i - t * o) / s));
          }
          pow(t, i) {
            var r = new q(t, i);
            if (t = this.re, i = this.im, r.isZero()) return q.ONE;
            if (r.im === 0) {
              if (i === 0 && t > 0) return new q(Math.pow(t, r.re), 0);
              if (t === 0) switch ((r.re % 4 + 4) % 4) {
                case 0:
                  return new q(Math.pow(i, r.re), 0);
                case 1:
                  return new q(0, Math.pow(i, r.re));
                case 2:
                  return new q(-Math.pow(i, r.re), 0);
                case 3:
                  return new q(0, -Math.pow(i, r.re));
              }
            }
            if (t === 0 && i === 0 && r.re > 0 && r.im >= 0) return q.ZERO;
            var n = Math.atan2(i, t), a = P(t, i);
            return t = Math.exp(r.re * a - r.im * n), i = r.im * a + r.re * n, new q(t * Math.cos(i), t * Math.sin(i));
          }
          sqrt() {
            var t = this.re, i = this.im, r = this.abs(), n, a;
            if (t >= 0) {
              if (i === 0) return new q(Math.sqrt(t), 0);
              n = 0.5 * Math.sqrt(2 * (r + t));
            } else n = Math.abs(i) / Math.sqrt(2 * (r - t));
            return t <= 0 ? a = 0.5 * Math.sqrt(2 * (r - t)) : a = Math.abs(i) / Math.sqrt(2 * (r + t)), new q(n, i < 0 ? -a : a);
          }
          exp() {
            var t = Math.exp(this.re);
            return this.im, new q(t * Math.cos(this.im), t * Math.sin(this.im));
          }
          expm1() {
            var t = this.re, i = this.im;
            return new q(Math.expm1(t) * Math.cos(i) + z(i), Math.exp(t) * Math.sin(i));
          }
          log() {
            var t = this.re, i = this.im;
            return new q(P(t, i), Math.atan2(i, t));
          }
          abs() {
            return re(this.re, this.im);
          }
          arg() {
            return Math.atan2(this.im, this.re);
          }
          sin() {
            var t = this.re, i = this.im;
            return new q(Math.sin(t) * A(i), Math.cos(t) * D(i));
          }
          cos() {
            var t = this.re, i = this.im;
            return new q(Math.cos(t) * A(i), -Math.sin(t) * D(i));
          }
          tan() {
            var t = 2 * this.re, i = 2 * this.im, r = Math.cos(t) + A(i);
            return new q(Math.sin(t) / r, D(i) / r);
          }
          cot() {
            var t = 2 * this.re, i = 2 * this.im, r = Math.cos(t) - A(i);
            return new q(-Math.sin(t) / r, D(i) / r);
          }
          sec() {
            var t = this.re, i = this.im, r = 0.5 * A(2 * i) + 0.5 * Math.cos(2 * t);
            return new q(Math.cos(t) * A(i) / r, Math.sin(t) * D(i) / r);
          }
          csc() {
            var t = this.re, i = this.im, r = 0.5 * A(2 * i) - 0.5 * Math.cos(2 * t);
            return new q(Math.sin(t) * A(i) / r, -Math.cos(t) * D(i) / r);
          }
          asin() {
            var t = this.re, i = this.im, r = new q(i * i - t * t + 1, -2 * t * i).sqrt(), n = new q(r.re - i, r.im + t).log();
            return new q(n.im, -n.re);
          }
          acos() {
            var t = this.re, i = this.im, r = new q(i * i - t * t + 1, -2 * t * i).sqrt(), n = new q(r.re - i, r.im + t).log();
            return new q(Math.PI / 2 - n.im, n.re);
          }
          atan() {
            var t = this.re, i = this.im;
            if (t === 0) {
              if (i === 1) return new q(0, 1 / 0);
              if (i === -1) return new q(0, -1 / 0);
            }
            var r = t * t + (1 - i) * (1 - i), n = new q((1 - i * i - t * t) / r, -2 * t / r).log();
            return new q(-0.5 * n.im, 0.5 * n.re);
          }
          acot() {
            var t = this.re, i = this.im;
            if (i === 0) return new q(Math.atan2(1, t), 0);
            var r = t * t + i * i;
            return r !== 0 ? new q(t / r, -i / r).atan() : new q(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).atan();
          }
          asec() {
            var t = this.re, i = this.im;
            if (t === 0 && i === 0) return new q(0, 1 / 0);
            var r = t * t + i * i;
            return r !== 0 ? new q(t / r, -i / r).acos() : new q(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).acos();
          }
          acsc() {
            var t = this.re, i = this.im;
            if (t === 0 && i === 0) return new q(Math.PI / 2, 1 / 0);
            var r = t * t + i * i;
            return r !== 0 ? new q(t / r, -i / r).asin() : new q(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).asin();
          }
          sinh() {
            var t = this.re, i = this.im;
            return new q(D(t) * Math.cos(i), A(t) * Math.sin(i));
          }
          cosh() {
            var t = this.re, i = this.im;
            return new q(A(t) * Math.cos(i), D(t) * Math.sin(i));
          }
          tanh() {
            var t = 2 * this.re, i = 2 * this.im, r = A(t) + Math.cos(i);
            return new q(D(t) / r, Math.sin(i) / r);
          }
          coth() {
            var t = 2 * this.re, i = 2 * this.im, r = A(t) - Math.cos(i);
            return new q(D(t) / r, -Math.sin(i) / r);
          }
          csch() {
            var t = this.re, i = this.im, r = Math.cos(2 * i) - A(2 * t);
            return new q(-2 * D(t) * Math.cos(i) / r, 2 * A(t) * Math.sin(i) / r);
          }
          sech() {
            var t = this.re, i = this.im, r = Math.cos(2 * i) + A(2 * t);
            return new q(2 * A(t) * Math.cos(i) / r, -2 * D(t) * Math.sin(i) / r);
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
            var t = this.re, i = this.im, r = t > 1 && i === 0, n = 1 - t, a = 1 + t, s = n * n + i * i, o = s !== 0 ? new q((a * n - i * i) / s, (i * n + a * i) / s) : new q(t !== -1 ? t / 0 : 0, i !== 0 ? i / 0 : 0), l = o.re;
            return o.re = P(o.re, o.im) / 2, o.im = Math.atan2(o.im, l) / 2, r && (o.im = -o.im), o;
          }
          acoth() {
            var t = this.re, i = this.im;
            if (t === 0 && i === 0) return new q(0, Math.PI / 2);
            var r = t * t + i * i;
            return r !== 0 ? new q(t / r, -i / r).atanh() : new q(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).atanh();
          }
          acsch() {
            var t = this.re, i = this.im;
            if (i === 0) return new q(t !== 0 ? Math.log(t + Math.sqrt(t * t + 1)) : 1 / 0, 0);
            var r = t * t + i * i;
            return r !== 0 ? new q(t / r, -i / r).asinh() : new q(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).asinh();
          }
          asech() {
            var t = this.re, i = this.im;
            if (this.isZero()) return q.INFINITY;
            var r = t * t + i * i;
            return r !== 0 ? new q(t / r, -i / r).acosh() : new q(t !== 0 ? t / 0 : 0, i !== 0 ? -i / 0 : 0).acosh();
          }
          inverse() {
            if (this.isZero()) return q.INFINITY;
            if (this.isInfinite()) return q.ZERO;
            var t = this.re, i = this.im, r = t * t + i * i;
            return new q(t / r, -i / r);
          }
          conjugate() {
            return new q(this.re, -this.im);
          }
          neg() {
            return new q(-this.re, -this.im);
          }
          ceil(t) {
            return t = Math.pow(10, t || 0), new q(Math.ceil(this.re * t) / t, Math.ceil(this.im * t) / t);
          }
          floor(t) {
            return t = Math.pow(10, t || 0), new q(Math.floor(this.re * t) / t, Math.floor(this.im * t) / t);
          }
          round(t) {
            return t = Math.pow(10, t || 0), new q(Math.round(this.re * t) / t, Math.round(this.im * t) / t);
          }
          equals(t, i) {
            var r = new q(t, i);
            return Math.abs(r.re - this.re) <= q.EPSILON && Math.abs(r.im - this.im) <= q.EPSILON;
          }
          clone() {
            return new q(this.re, this.im);
          }
          toString() {
            var t = this.re, i = this.im, r = "";
            return this.isNaN() ? "NaN" : this.isInfinite() ? "Infinity" : (Math.abs(t) < q.EPSILON && (t = 0), Math.abs(i) < q.EPSILON && (i = 0), i === 0 ? r + t : (t !== 0 ? (r += t, r += " ", i < 0 ? (i = -i, r += "-") : r += "+", r += " ") : i < 0 && (i = -i, r += "-"), i !== 1 && (r += i), r + "i"));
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
        j.ZERO = new j(0, 0), j.ONE = new j(1, 0), j.I = new j(0, 1), j.PI = new j(Math.PI, 0), j.E = new j(Math.E, 0), j.INFINITY = new j(1 / 0, 1 / 0), j.NAN = new j(NaN, NaN), j.EPSILON = 1e-15;
        var Ie = 9e15, Ce = 1e9, Xe = "0123456789abcdef", Vt = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", W = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", te = { precision: 20, rounding: 4, modulo: 1, toExpNeg: -7, toExpPos: 21, minE: -Ie, maxE: Ie, crypto: !1 }, ae, ne, L = !0, _e = "[DecimalError] ", me = _e + "Invalid argument: ", pt = _e + "Precision limit exceeded", $e = _e + "crypto unavailable", qe = "[object Decimal]", we = Math.floor, Ve = Math.pow, Kc = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Qc = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Yc = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Qs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Mt = 1e7, ie = 7, Xc = 9007199254740991, ef = Vt.length - 1, fa = W.length - 1, T = { toStringTag: qe };
        T.absoluteValue = T.abs = function() {
          var e = new this.constructor(this);
          return e.s < 0 && (e.s = 1), Q(e);
        }, T.ceil = function() {
          return Q(new this.constructor(this), this.e + 1, 2);
        }, T.clampedTo = T.clamp = function(e, t) {
          var i, r = this, n = r.constructor;
          if (e = new n(e), t = new n(t), !e.s || !t.s) return new n(NaN);
          if (e.gt(t)) throw Error(me + t);
          return i = r.cmp(e), i < 0 ? e : r.cmp(t) > 0 ? t : new n(r);
        }, T.comparedTo = T.cmp = function(e) {
          var t, i, r, n, a = this, s = a.d, o = (e = new a.constructor(e)).d, l = a.s, u = e.s;
          if (!s || !o) return !l || !u ? NaN : l !== u ? l : s === o ? 0 : !s ^ l < 0 ? 1 : -1;
          if (!s[0] || !o[0]) return s[0] ? l : o[0] ? -u : 0;
          if (l !== u) return l;
          if (a.e !== e.e) return a.e > e.e ^ l < 0 ? 1 : -1;
          for (r = s.length, n = o.length, t = 0, i = r < n ? r : n; t < i; ++t) if (s[t] !== o[t]) return s[t] > o[t] ^ l < 0 ? 1 : -1;
          return r === n ? 0 : r > n ^ l < 0 ? 1 : -1;
        }, T.cosine = T.cos = function() {
          var e, t, i = this, r = i.constructor;
          return i.d ? i.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(i.e, i.sd()) + ie, r.rounding = 1, i = tf(r, ro(r, i)), r.precision = e, r.rounding = t, Q(ne == 2 || ne == 3 ? i.neg() : i, e, t, !0)) : new r(1) : new r(NaN);
        }, T.cubeRoot = T.cbrt = function() {
          var e, t, i, r, n, a, s, o, l, u, f = this, h = f.constructor;
          if (!f.isFinite() || f.isZero()) return new h(f);
          for (L = !1, a = f.s * Ve(f.s * f, 0.3333333333333333), !a || Math.abs(a) == 1 / 0 ? (i = et(f.d), e = f.e, (a = (e - i.length + 1) % 3) && (i += a == 1 || a == -2 ? "0" : "00"), a = Ve(i, 0.3333333333333333), e = we((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? i = "5e" + e : (i = a.toExponential(), i = i.slice(0, i.indexOf("e") + 1) + e), r = new h(i), r.s = f.s) : r = new h(a.toString()), s = (e = h.precision) + 3; ; ) if (o = r, l = o.times(o).times(o), u = l.plus(f), r = be(u.plus(f).times(o), u.plus(l), s + 2, 1), et(o.d).slice(0, s) === (i = et(r.d)).slice(0, s)) if (i = i.slice(s - 3, s + 1), i == "9999" || !n && i == "4999") {
            if (!n && (Q(o, e + 1, 0), o.times(o).times(o).eq(f))) {
              r = o;
              break;
            }
            s += 4, n = 1;
          } else {
            (!+i || !+i.slice(1) && i.charAt(0) == "5") && (Q(r, e + 1, 1), t = !r.times(r).times(r).eq(f));
            break;
          }
          return L = !0, Q(r, e, h.rounding, t);
        }, T.decimalPlaces = T.dp = function() {
          var e, t = this.d, i = NaN;
          if (t) {
            if (e = t.length - 1, i = (e - we(this.e / ie)) * ie, e = t[e], e) for (; e % 10 == 0; e /= 10) i--;
            i < 0 && (i = 0);
          }
          return i;
        }, T.dividedBy = T.div = function(e) {
          return be(this, new this.constructor(e));
        }, T.dividedToIntegerBy = T.divToInt = function(e) {
          var t = this, i = t.constructor;
          return Q(be(t, new i(e), 0, 1, 1), i.precision, i.rounding);
        }, T.equals = T.eq = function(e) {
          return this.cmp(e) === 0;
        }, T.floor = function() {
          return Q(new this.constructor(this), this.e + 1, 3);
        }, T.greaterThan = T.gt = function(e) {
          return this.cmp(e) > 0;
        }, T.greaterThanOrEqualTo = T.gte = function(e) {
          var t = this.cmp(e);
          return t == 1 || t === 0;
        }, T.hyperbolicCosine = T.cosh = function() {
          var e, t, i, r, n, a = this, s = a.constructor, o = new s(1);
          if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
          if (a.isZero()) return o;
          i = s.precision, r = s.rounding, s.precision = i + Math.max(a.e, a.sd()) + 4, s.rounding = 1, n = a.d.length, n < 32 ? (e = Math.ceil(n / 3), t = (1 / tn(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = Zi(s, 1, a.times(t), new s(1), !0);
          for (var l, u = e, f = new s(8); u--; ) l = a.times(a), a = o.minus(l.times(f.minus(l.times(f))));
          return Q(a, s.precision = i, s.rounding = r, !0);
        }, T.hyperbolicSine = T.sinh = function() {
          var e, t, i, r, n = this, a = n.constructor;
          if (!n.isFinite() || n.isZero()) return new a(n);
          if (t = a.precision, i = a.rounding, a.precision = t + Math.max(n.e, n.sd()) + 4, a.rounding = 1, r = n.d.length, r < 3) n = Zi(a, 2, n, n, !0);
          else {
            e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, n = n.times(1 / tn(5, e)), n = Zi(a, 2, n, n, !0);
            for (var s, o = new a(5), l = new a(16), u = new a(20); e--; ) s = n.times(n), n = n.times(o.plus(s.times(l.times(s).plus(u))));
          }
          return a.precision = t, a.rounding = i, Q(n, t, i, !0);
        }, T.hyperbolicTangent = T.tanh = function() {
          var e, t, i = this, r = i.constructor;
          return i.isFinite() ? i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, be(i.sinh(), i.cosh(), r.precision = e, r.rounding = t)) : new r(i.s);
        }, T.inverseCosine = T.acos = function() {
          var e = this, t = e.constructor, i = e.abs().cmp(1), r = t.precision, n = t.rounding;
          return i !== -1 ? i === 0 ? e.isNeg() ? Zt(t, r, n) : new t(0) : new t(NaN) : e.isZero() ? Zt(t, r + 4, n).times(0.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = n, e.times(2));
        }, T.inverseHyperbolicCosine = T.acosh = function() {
          var e, t, i = this, r = i.constructor;
          return i.lte(1) ? new r(i.eq(1) ? 0 : NaN) : i.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(i.e), i.sd()) + 4, r.rounding = 1, L = !1, i = i.times(i).minus(1).sqrt().plus(i), L = !0, r.precision = e, r.rounding = t, i.ln()) : new r(i);
        }, T.inverseHyperbolicSine = T.asinh = function() {
          var e, t, i = this, r = i.constructor;
          return !i.isFinite() || i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(i.e), i.sd()) + 6, r.rounding = 1, L = !1, i = i.times(i).plus(1).sqrt().plus(i), L = !0, r.precision = e, r.rounding = t, i.ln());
        }, T.inverseHyperbolicTangent = T.atanh = function() {
          var e, t, i, r, n = this, a = n.constructor;
          return n.isFinite() ? n.e >= 0 ? new a(n.abs().eq(1) ? n.s / 0 : n.isZero() ? n : NaN) : (e = a.precision, t = a.rounding, r = n.sd(), Math.max(r, e) < 2 * -n.e - 1 ? Q(new a(n), e, t, !0) : (a.precision = i = r - n.e, n = be(n.plus(1), new a(1).minus(n), i + e, 1), a.precision = e + 4, a.rounding = 1, n = n.ln(), a.precision = e, a.rounding = t, n.times(0.5))) : new a(NaN);
        }, T.inverseSine = T.asin = function() {
          var e, t, i, r, n = this, a = n.constructor;
          return n.isZero() ? new a(n) : (t = n.abs().cmp(1), i = a.precision, r = a.rounding, t !== -1 ? t === 0 ? (e = Zt(a, i + 4, r).times(0.5), e.s = n.s, e) : new a(NaN) : (a.precision = i + 6, a.rounding = 1, n = n.div(new a(1).minus(n.times(n)).sqrt().plus(1)).atan(), a.precision = i, a.rounding = r, n.times(2)));
        }, T.inverseTangent = T.atan = function() {
          var e, t, i, r, n, a, s, o, l, u = this, f = u.constructor, h = f.precision, m = f.rounding;
          if (u.isFinite()) {
            if (u.isZero()) return new f(u);
            if (u.abs().eq(1) && h + 4 <= fa) return s = Zt(f, h + 4, m).times(0.25), s.s = u.s, s;
          } else {
            if (!u.s) return new f(NaN);
            if (h + 4 <= fa) return s = Zt(f, h + 4, m).times(0.5), s.s = u.s, s;
          }
          for (f.precision = o = h + 10, f.rounding = 1, i = Math.min(28, o / ie + 2 | 0), e = i; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
          for (L = !1, t = Math.ceil(o / ie), r = 1, l = u.times(u), s = new f(u), n = u; e !== -1; ) if (n = n.times(l), a = s.minus(n.div(r += 2)), n = n.times(l), s = a.plus(n.div(r += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
          return i && (s = s.times(2 << i - 1)), L = !0, Q(s, f.precision = h, f.rounding = m, !0);
        }, T.isFinite = function() {
          return !!this.d;
        }, T.isInteger = T.isInt = function() {
          return !!this.d && we(this.e / ie) > this.d.length - 2;
        }, T.isNaN = function() {
          return !this.s;
        }, T.isNegative = T.isNeg = function() {
          return this.s < 0;
        }, T.isPositive = T.isPos = function() {
          return this.s > 0;
        }, T.isZero = function() {
          return !!this.d && this.d[0] === 0;
        }, T.lessThan = T.lt = function(e) {
          return this.cmp(e) < 0;
        }, T.lessThanOrEqualTo = T.lte = function(e) {
          return this.cmp(e) < 1;
        }, T.logarithm = T.log = function(e) {
          var t, i, r, n, a, s, o, l, u = this, f = u.constructor, h = f.precision, m = f.rounding, x = 5;
          if (e == null) e = new f(10), t = !0;
          else {
            if (e = new f(e), i = e.d, e.s < 0 || !i || !i[0] || e.eq(1)) return new f(NaN);
            t = e.eq(10);
          }
          if (i = u.d, u.s < 0 || !i || !i[0] || u.eq(1)) return new f(i && !i[0] ? -1 / 0 : u.s != 1 ? NaN : i ? 0 : 1 / 0);
          if (t) if (i.length > 1) a = !0;
          else {
            for (n = i[0]; n % 10 === 0; ) n /= 10;
            a = n !== 1;
          }
          if (L = !1, o = h + x, s = di(u, o), r = t ? Xr(f, o + 10) : di(e, o), l = be(s, r, o, 1), yr(l.d, n = h, m)) do
            if (o += 10, s = di(u, o), r = t ? Xr(f, o + 10) : di(e, o), l = be(s, r, o, 1), !a) {
              +et(l.d).slice(n + 1, n + 15) + 1 == 1e14 && (l = Q(l, h + 1, 0));
              break;
            }
          while (yr(l.d, n += 10, m));
          return L = !0, Q(l, h, m);
        }, T.minus = T.sub = function(e) {
          var t, i, r, n, a, s, o, l, u, f, h, m, x = this, k = x.constructor;
          if (e = new k(e), !x.d || !e.d) return !x.s || !e.s ? e = new k(NaN) : x.d ? e.s = -e.s : e = new k(e.d || x.s !== e.s ? x : NaN), e;
          if (x.s != e.s) return e.s = -e.s, x.plus(e);
          if (u = x.d, m = e.d, o = k.precision, l = k.rounding, !u[0] || !m[0]) {
            if (m[0]) e.s = -e.s;
            else if (u[0]) e = new k(x);
            else return new k(l === 3 ? -0 : 0);
            return L ? Q(e, o, l) : e;
          }
          if (i = we(e.e / ie), f = we(x.e / ie), u = u.slice(), a = f - i, a) {
            for (h = a < 0, h ? (t = u, a = -a, s = m.length) : (t = m, i = f, s = u.length), r = Math.max(Math.ceil(o / ie), s) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--; ) t.push(0);
            t.reverse();
          } else {
            for (r = u.length, s = m.length, h = r < s, h && (s = r), r = 0; r < s; r++) if (u[r] != m[r]) {
              h = u[r] < m[r];
              break;
            }
            a = 0;
          }
          for (h && (t = u, u = m, m = t, e.s = -e.s), s = u.length, r = m.length - s; r > 0; --r) u[s++] = 0;
          for (r = m.length; r > a; ) {
            if (u[--r] < m[r]) {
              for (n = r; n && u[--n] === 0; ) u[n] = Mt - 1;
              --u[n], u[r] += Mt;
            }
            u[r] -= m[r];
          }
          for (; u[--s] === 0; ) u.pop();
          for (; u[0] === 0; u.shift()) --i;
          return u[0] ? (e.d = u, e.e = Yr(u, i), L ? Q(e, o, l) : e) : new k(l === 3 ? -0 : 0);
        }, T.modulo = T.mod = function(e) {
          var t, i = this, r = i.constructor;
          return e = new r(e), !i.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || i.d && !i.d[0] ? Q(new r(i), r.precision, r.rounding) : (L = !1, r.modulo == 9 ? (t = be(i, e.abs(), 0, 3, 1), t.s *= e.s) : t = be(i, e, 0, r.modulo, 1), t = t.times(e), L = !0, i.minus(t));
        }, T.naturalExponential = T.exp = function() {
          return pa(this);
        }, T.naturalLogarithm = T.ln = function() {
          return di(this);
        }, T.negated = T.neg = function() {
          var e = new this.constructor(this);
          return e.s = -e.s, Q(e);
        }, T.plus = T.add = function(e) {
          var t, i, r, n, a, s, o, l, u, f, h = this, m = h.constructor;
          if (e = new m(e), !h.d || !e.d) return !h.s || !e.s ? e = new m(NaN) : h.d || (e = new m(e.d || h.s === e.s ? h : NaN)), e;
          if (h.s != e.s) return e.s = -e.s, h.minus(e);
          if (u = h.d, f = e.d, o = m.precision, l = m.rounding, !u[0] || !f[0]) return f[0] || (e = new m(h)), L ? Q(e, o, l) : e;
          if (a = we(h.e / ie), r = we(e.e / ie), u = u.slice(), n = a - r, n) {
            for (n < 0 ? (i = u, n = -n, s = f.length) : (i = f, r = a, s = u.length), a = Math.ceil(o / ie), s = a > s ? a + 1 : s + 1, n > s && (n = s, i.length = 1), i.reverse(); n--; ) i.push(0);
            i.reverse();
          }
          for (s = u.length, n = f.length, s - n < 0 && (n = s, i = f, f = u, u = i), t = 0; n; ) t = (u[--n] = u[n] + f[n] + t) / Mt | 0, u[n] %= Mt;
          for (t && (u.unshift(t), ++r), s = u.length; u[--s] == 0; ) u.pop();
          return e.d = u, e.e = Yr(u, r), L ? Q(e, o, l) : e;
        }, T.precision = T.sd = function(e) {
          var t, i = this;
          if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(me + e);
          return i.d ? (t = Ys(i.d), e && i.e + 1 > t && (t = i.e + 1)) : t = NaN, t;
        }, T.round = function() {
          var e = this, t = e.constructor;
          return Q(new t(e), e.e + 1, t.rounding);
        }, T.sine = T.sin = function() {
          var e, t, i = this, r = i.constructor;
          return i.isFinite() ? i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(i.e, i.sd()) + ie, r.rounding = 1, i = nf(r, ro(r, i)), r.precision = e, r.rounding = t, Q(ne > 2 ? i.neg() : i, e, t, !0)) : new r(NaN);
        }, T.squareRoot = T.sqrt = function() {
          var e, t, i, r, n, a, s = this, o = s.d, l = s.e, u = s.s, f = s.constructor;
          if (u !== 1 || !o || !o[0]) return new f(!u || u < 0 && (!o || o[0]) ? NaN : o ? s : 1 / 0);
          for (L = !1, u = Math.sqrt(+s), u == 0 || u == 1 / 0 ? (t = et(o), (t.length + l) % 2 == 0 && (t += "0"), u = Math.sqrt(t), l = we((l + 1) / 2) - (l < 0 || l % 2), u == 1 / 0 ? t = "5e" + l : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + l), r = new f(t)) : r = new f(u.toString()), i = (l = f.precision) + 3; ; ) if (a = r, r = a.plus(be(s, a, i + 2, 1)).times(0.5), et(a.d).slice(0, i) === (t = et(r.d)).slice(0, i)) if (t = t.slice(i - 3, i + 1), t == "9999" || !n && t == "4999") {
            if (!n && (Q(a, l + 1, 0), a.times(a).eq(s))) {
              r = a;
              break;
            }
            i += 4, n = 1;
          } else {
            (!+t || !+t.slice(1) && t.charAt(0) == "5") && (Q(r, l + 1, 1), e = !r.times(r).eq(s));
            break;
          }
          return L = !0, Q(r, l, f.rounding, e);
        }, T.tangent = T.tan = function() {
          var e, t, i = this, r = i.constructor;
          return i.isFinite() ? i.isZero() ? new r(i) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, i = i.sin(), i.s = 1, i = be(i, new r(1).minus(i.times(i)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, Q(ne == 2 || ne == 4 ? i.neg() : i, e, t, !0)) : new r(NaN);
        }, T.times = T.mul = function(e) {
          var t, i, r, n, a, s, o, l, u, f = this, h = f.constructor, m = f.d, x = (e = new h(e)).d;
          if (e.s *= f.s, !m || !m[0] || !x || !x[0]) return new h(!e.s || m && !m[0] && !x || x && !x[0] && !m ? NaN : !m || !x ? e.s / 0 : e.s * 0);
          for (i = we(f.e / ie) + we(e.e / ie), l = m.length, u = x.length, l < u && (a = m, m = x, x = a, s = l, l = u, u = s), a = [], s = l + u, r = s; r--; ) a.push(0);
          for (r = u; --r >= 0; ) {
            for (t = 0, n = l + r; n > r; ) o = a[n] + x[r] * m[n - r - 1] + t, a[n--] = o % Mt | 0, t = o / Mt | 0;
            a[n] = (a[n] + t) % Mt | 0;
          }
          for (; !a[--s]; ) a.pop();
          return t ? ++i : a.shift(), e.d = a, e.e = Yr(a, i), L ? Q(e, h.precision, h.rounding) : e;
        }, T.toBinary = function(e, t) {
          return ha(this, 2, e, t);
        }, T.toDecimalPlaces = T.toDP = function(e, t) {
          var i = this, r = i.constructor;
          return i = new r(i), e === void 0 ? i : (ht(e, 0, Ce), t === void 0 ? t = r.rounding : ht(t, 0, 8), Q(i, e + i.e + 1, t));
        }, T.toExponential = function(e, t) {
          var i, r = this, n = r.constructor;
          return e === void 0 ? i = Bt(r, !0) : (ht(e, 0, Ce), t === void 0 ? t = n.rounding : ht(t, 0, 8), r = Q(new n(r), e + 1, t), i = Bt(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + i : i;
        }, T.toFixed = function(e, t) {
          var i, r, n = this, a = n.constructor;
          return e === void 0 ? i = Bt(n) : (ht(e, 0, Ce), t === void 0 ? t = a.rounding : ht(t, 0, 8), r = Q(new a(n), e + n.e + 1, t), i = Bt(r, !1, e + r.e + 1)), n.isNeg() && !n.isZero() ? "-" + i : i;
        }, T.toFraction = function(e) {
          var t, i, r, n, a, s, o, l, u, f, h, m, x = this, k = x.d, S = x.constructor;
          if (!k) return new S(x);
          if (u = i = new S(1), r = l = new S(0), t = new S(r), a = t.e = Ys(k) - x.e - 1, s = a % ie, t.d[0] = Ve(10, s < 0 ? ie + s : s), e == null) e = a > 0 ? t : u;
          else {
            if (o = new S(e), !o.isInt() || o.lt(u)) throw Error(me + o);
            e = o.gt(t) ? a > 0 ? t : u : o;
          }
          for (L = !1, o = new S(et(k)), f = S.precision, S.precision = a = k.length * ie * 2; h = be(o, t, 0, 1, 1), n = i.plus(h.times(r)), n.cmp(e) != 1; ) i = r, r = n, n = u, u = l.plus(h.times(n)), l = n, n = t, t = o.minus(h.times(n)), o = n;
          return n = be(e.minus(i), r, 0, 1, 1), l = l.plus(n.times(u)), i = i.plus(n.times(r)), l.s = u.s = x.s, m = be(u, r, a, 1).minus(x).abs().cmp(be(l, i, a, 1).minus(x).abs()) < 1 ? [u, r] : [l, i], S.precision = f, L = !0, m;
        }, T.toHexadecimal = T.toHex = function(e, t) {
          return ha(this, 16, e, t);
        }, T.toNearest = function(e, t) {
          var i = this, r = i.constructor;
          if (i = new r(i), e == null) {
            if (!i.d) return i;
            e = new r(1), t = r.rounding;
          } else {
            if (e = new r(e), t === void 0 ? t = r.rounding : ht(t, 0, 8), !i.d) return e.s ? i : e;
            if (!e.d) return e.s && (e.s = i.s), e;
          }
          return e.d[0] ? (L = !1, i = be(i, e, 0, t, 1).times(e), L = !0, Q(i)) : (e.s = i.s, i = e), i;
        }, T.toNumber = function() {
          return +this;
        }, T.toOctal = function(e, t) {
          return ha(this, 8, e, t);
        }, T.toPower = T.pow = function(e) {
          var t, i, r, n, a, s, o = this, l = o.constructor, u = +(e = new l(e));
          if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new l(Ve(+o, u));
          if (o = new l(o), o.eq(1)) return o;
          if (r = l.precision, a = l.rounding, e.eq(1)) return Q(o, r, a);
          if (t = we(e.e / ie), t >= e.d.length - 1 && (i = u < 0 ? -u : u) <= Xc) return n = Xs(l, o, i, r), e.s < 0 ? new l(1).div(n) : Q(n, r, a);
          if (s = o.s, s < 0) {
            if (t < e.d.length - 1) return new l(NaN);
            if ((e.d[t] & 1) == 0 && (s = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1) return o.s = s, o;
          }
          return i = Ve(+o, u), t = i == 0 || !isFinite(i) ? we(u * (Math.log("0." + et(o.d)) / Math.LN10 + o.e + 1)) : new l(i + "").e, t > l.maxE + 1 || t < l.minE - 1 ? new l(t > 0 ? s / 0 : 0) : (L = !1, l.rounding = o.s = 1, i = Math.min(12, (t + "").length), n = pa(e.times(di(o, r + i)), r), n.d && (n = Q(n, r + 5, 1), yr(n.d, r, a) && (t = r + 10, n = Q(pa(e.times(di(o, t + i)), t), t + 5, 1), +et(n.d).slice(r + 1, r + 15) + 1 == 1e14 && (n = Q(n, r + 1, 0)))), n.s = s, L = !0, l.rounding = a, Q(n, r, a));
        }, T.toPrecision = function(e, t) {
          var i, r = this, n = r.constructor;
          return e === void 0 ? i = Bt(r, r.e <= n.toExpNeg || r.e >= n.toExpPos) : (ht(e, 1, Ce), t === void 0 ? t = n.rounding : ht(t, 0, 8), r = Q(new n(r), e, t), i = Bt(r, e <= r.e || r.e <= n.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + i : i;
        }, T.toSignificantDigits = T.toSD = function(e, t) {
          var i = this, r = i.constructor;
          return e === void 0 ? (e = r.precision, t = r.rounding) : (ht(e, 1, Ce), t === void 0 ? t = r.rounding : ht(t, 0, 8)), Q(new r(i), e, t);
        }, T.toString = function() {
          var e = this, t = e.constructor, i = Bt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
          return e.isNeg() && !e.isZero() ? "-" + i : i;
        }, T.truncated = T.trunc = function() {
          return Q(new this.constructor(this), this.e + 1, 1);
        }, T.valueOf = T.toJSON = function() {
          var e = this, t = e.constructor, i = Bt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
          return e.isNeg() ? "-" + i : i;
        };
        function et(e) {
          var t, i, r, n = e.length - 1, a = "", s = e[0];
          if (n > 0) {
            for (a += s, t = 1; t < n; t++) r = e[t] + "", i = ie - r.length, i && (a += mi(i)), a += r;
            s = e[t], r = s + "", i = ie - r.length, i && (a += mi(i));
          } else if (s === 0) return "0";
          for (; s % 10 === 0; ) s /= 10;
          return a + s;
        }
        function ht(e, t, i) {
          if (e !== ~~e || e < t || e > i) throw Error(me + e);
        }
        function yr(e, t, i, r) {
          var n, a, s, o;
          for (a = e[0]; a >= 10; a /= 10) --t;
          return --t < 0 ? (t += ie, n = 0) : (n = Math.ceil((t + 1) / ie), t %= ie), a = Ve(10, ie - t), o = e[n] % a | 0, r == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), s = i < 4 && o == 99999 || i > 3 && o == 49999 || o == 5e4 || o == 0) : s = (i < 4 && o + 1 == a || i > 3 && o + 1 == a / 2) && (e[n + 1] / a / 100 | 0) == Ve(10, t - 2) - 1 || (o == a / 2 || o == 0) && (e[n + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), s = (r || i < 4) && o == 9999 || !r && i > 3 && o == 4999) : s = ((r || i < 4) && o + 1 == a || !r && i > 3 && o + 1 == a / 2) && (e[n + 1] / a / 1e3 | 0) == Ve(10, t - 3) - 1, s;
        }
        function Qr(e, t, i) {
          for (var r, n = [0], a, s = 0, o = e.length; s < o; ) {
            for (a = n.length; a--; ) n[a] *= t;
            for (n[0] += Xe.indexOf(e.charAt(s++)), r = 0; r < n.length; r++) n[r] > i - 1 && (n[r + 1] === void 0 && (n[r + 1] = 0), n[r + 1] += n[r] / i | 0, n[r] %= i);
          }
          return n.reverse();
        }
        function tf(e, t) {
          var i, r, n;
          if (t.isZero()) return t;
          r = t.d.length, r < 32 ? (i = Math.ceil(r / 3), n = (1 / tn(4, i)).toString()) : (i = 16, n = "2.3283064365386962890625e-10"), e.precision += i, t = Zi(e, 1, t.times(n), new e(1));
          for (var a = i; a--; ) {
            var s = t.times(t);
            t = s.times(s).minus(s).times(8).plus(1);
          }
          return e.precision -= i, t;
        }
        var be = /* @__PURE__ */ (function() {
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
            var u, f, h, m, x, k, S, I, Z, X, H, J, R, nt, Rt, sa, Wr, Zs, Ot, oa, la = r.constructor, Gs = r.s == n.s ? 1 : -1, ot = r.d, Ne = n.d;
            if (!ot || !ot[0] || !Ne || !Ne[0]) return new la(!r.s || !n.s || (ot ? Ne && ot[0] == Ne[0] : !Ne) ? NaN : ot && ot[0] == 0 || !Ne ? Gs * 0 : Gs / 0);
            for (l ? (x = 1, f = r.e - n.e) : (l = Mt, x = ie, f = we(r.e / x) - we(n.e / x)), Ot = Ne.length, Wr = ot.length, Z = new la(Gs), X = Z.d = [], h = 0; Ne[h] == (ot[h] || 0); h++) ;
            if (Ne[h] > (ot[h] || 0) && f--, a == null ? (nt = a = la.precision, s = la.rounding) : o ? nt = a + (r.e - n.e) + 1 : nt = a, nt < 0) X.push(1), k = !0;
            else {
              if (nt = nt / x + 2 | 0, h = 0, Ot == 1) {
                for (m = 0, Ne = Ne[0], nt++; (h < Wr || m) && nt--; h++) Rt = m * l + (ot[h] || 0), X[h] = Rt / Ne | 0, m = Rt % Ne | 0;
                k = m || h < Wr;
              } else {
                for (m = l / (Ne[0] + 1) | 0, m > 1 && (Ne = e(Ne, m, l), ot = e(ot, m, l), Ot = Ne.length, Wr = ot.length), sa = Ot, H = ot.slice(0, Ot), J = H.length; J < Ot; ) H[J++] = 0;
                oa = Ne.slice(), oa.unshift(0), Zs = Ne[0], Ne[1] >= l / 2 && ++Zs;
                do
                  m = 0, u = t(Ne, H, Ot, J), u < 0 ? (R = H[0], Ot != J && (R = R * l + (H[1] || 0)), m = R / Zs | 0, m > 1 ? (m >= l && (m = l - 1), S = e(Ne, m, l), I = S.length, J = H.length, u = t(S, H, I, J), u == 1 && (m--, i(S, Ot < I ? oa : Ne, I, l))) : (m == 0 && (u = m = 1), S = Ne.slice()), I = S.length, I < J && S.unshift(0), i(H, S, J, l), u == -1 && (J = H.length, u = t(Ne, H, Ot, J), u < 1 && (m++, i(H, Ot < J ? oa : Ne, J, l))), J = H.length) : u === 0 && (m++, H = [0]), X[h++] = m, u && H[0] ? H[J++] = ot[sa] || 0 : (H = [ot[sa]], J = 1);
                while ((sa++ < Wr || H[0] !== void 0) && nt--);
                k = H[0] !== void 0;
              }
              X[0] || X.shift();
            }
            if (x == 1) Z.e = f, ae = k;
            else {
              for (h = 1, m = X[0]; m >= 10; m /= 10) h++;
              Z.e = h + f * x - 1, Q(Z, o ? a + Z.e + 1 : a, s, k);
            }
            return Z;
          };
        })();
        function Q(e, t, i, r) {
          var n, a, s, o, l, u, f, h, m, x = e.constructor;
          e: if (t != null) {
            if (h = e.d, !h) return e;
            for (n = 1, o = h[0]; o >= 10; o /= 10) n++;
            if (a = t - n, a < 0) a += ie, s = t, f = h[m = 0], l = f / Ve(10, n - s - 1) % 10 | 0;
            else if (m = Math.ceil((a + 1) / ie), o = h.length, m >= o) if (r) {
              for (; o++ <= m; ) h.push(0);
              f = l = 0, n = 1, a %= ie, s = a - ie + 1;
            } else break e;
            else {
              for (f = o = h[m], n = 1; o >= 10; o /= 10) n++;
              a %= ie, s = a - ie + n, l = s < 0 ? 0 : f / Ve(10, n - s - 1) % 10 | 0;
            }
            if (r = r || t < 0 || h[m + 1] !== void 0 || (s < 0 ? f : f % Ve(10, n - s - 1)), u = i < 4 ? (l || r) && (i == 0 || i == (e.s < 0 ? 3 : 2)) : l > 5 || l == 5 && (i == 4 || r || i == 6 && (a > 0 ? s > 0 ? f / Ve(10, n - s) : 0 : h[m - 1]) % 10 & 1 || i == (e.s < 0 ? 8 : 7)), t < 1 || !h[0]) return h.length = 0, u ? (t -= e.e + 1, h[0] = Ve(10, (ie - t % ie) % ie), e.e = -t || 0) : h[0] = e.e = 0, e;
            if (a == 0 ? (h.length = m, o = 1, m--) : (h.length = m + 1, o = Ve(10, ie - a), h[m] = s > 0 ? (f / Ve(10, n - s) % Ve(10, s) | 0) * o : 0), u) for (; ; ) if (m == 0) {
              for (a = 1, s = h[0]; s >= 10; s /= 10) a++;
              for (s = h[0] += o, o = 1; s >= 10; s /= 10) o++;
              a != o && (e.e++, h[0] == Mt && (h[0] = 1));
              break;
            } else {
              if (h[m] += o, h[m] != Mt) break;
              h[m--] = 0, o = 1;
            }
            for (a = h.length; h[--a] === 0; ) h.pop();
          }
          return L && (e.e > x.maxE ? (e.d = null, e.e = NaN) : e.e < x.minE && (e.e = 0, e.d = [0])), e;
        }
        function Bt(e, t, i) {
          if (!e.isFinite()) return io(e);
          var r, n = e.e, a = et(e.d), s = a.length;
          return t ? (i && (r = i - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + mi(r) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : n < 0 ? (a = "0." + mi(-n - 1) + a, i && (r = i - s) > 0 && (a += mi(r))) : n >= s ? (a += mi(n + 1 - s), i && (r = i - n - 1) > 0 && (a = a + "." + mi(r))) : ((r = n + 1) < s && (a = a.slice(0, r) + "." + a.slice(r)), i && (r = i - s) > 0 && (n + 1 === s && (a += "."), a += mi(r))), a;
        }
        function Yr(e, t) {
          var i = e[0];
          for (t *= ie; i >= 10; i /= 10) t++;
          return t;
        }
        function Xr(e, t, i) {
          if (t > ef) throw L = !0, i && (e.precision = i), Error(pt);
          return Q(new e(Vt), t, 1, !0);
        }
        function Zt(e, t, i) {
          if (t > fa) throw Error(pt);
          return Q(new e(W), t, i, !0);
        }
        function Ys(e) {
          var t = e.length - 1, i = t * ie + 1;
          if (t = e[t], t) {
            for (; t % 10 == 0; t /= 10) i--;
            for (t = e[0]; t >= 10; t /= 10) i++;
          }
          return i;
        }
        function mi(e) {
          for (var t = ""; e--; ) t += "0";
          return t;
        }
        function Xs(e, t, i, r) {
          var n, a = new e(1), s = Math.ceil(r / ie + 4);
          for (L = !1; ; ) {
            if (i % 2 && (a = a.times(t), no(a.d, s) && (n = !0)), i = we(i / 2), i === 0) {
              i = a.d.length - 1, n && a.d[i] === 0 && ++a.d[i];
              break;
            }
            t = t.times(t), no(t.d, s);
          }
          return L = !0, a;
        }
        function eo(e) {
          return e.d[e.d.length - 1] & 1;
        }
        function to(e, t, i) {
          for (var r, n, a = new e(t[0]), s = 0; ++s < t.length; ) {
            if (n = new e(t[s]), !n.s) {
              a = n;
              break;
            }
            r = a.cmp(n), (r === i || r === 0 && a.s === i) && (a = n);
          }
          return a;
        }
        function pa(e, t) {
          var i, r, n, a, s, o, l, u = 0, f = 0, h = 0, m = e.constructor, x = m.rounding, k = m.precision;
          if (!e.d || !e.d[0] || e.e > 17) return new m(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
          for (t == null ? (L = !1, l = k) : l = t, o = new m(0.03125); e.e > -2; ) e = e.times(o), h += 5;
          for (r = Math.log(Ve(2, h)) / Math.LN10 * 2 + 5 | 0, l += r, i = a = s = new m(1), m.precision = l; ; ) {
            if (a = Q(a.times(e), l, 1), i = i.times(++f), o = s.plus(be(a, i, l, 1)), et(o.d).slice(0, l) === et(s.d).slice(0, l)) {
              for (n = h; n--; ) s = Q(s.times(s), l, 1);
              if (t == null) if (u < 3 && yr(s.d, l - r, x, u)) m.precision = l += 10, i = a = o = new m(1), f = 0, u++;
              else return Q(s, m.precision = k, x, L = !0);
              else return m.precision = k, s;
            }
            s = o;
          }
        }
        function di(e, t) {
          var i, r, n, a, s, o, l, u, f, h, m, x = 1, k = 10, S = e, I = S.d, Z = S.constructor, X = Z.rounding, H = Z.precision;
          if (S.s < 0 || !I || !I[0] || !S.e && I[0] == 1 && I.length == 1) return new Z(I && !I[0] ? -1 / 0 : S.s != 1 ? NaN : I ? 0 : S);
          if (t == null ? (L = !1, f = H) : f = t, Z.precision = f += k, i = et(I), r = i.charAt(0), Math.abs(a = S.e) < 15e14) {
            for (; r < 7 && r != 1 || r == 1 && i.charAt(1) > 3; ) S = S.times(e), i = et(S.d), r = i.charAt(0), x++;
            a = S.e, r > 1 ? (S = new Z("0." + i), a++) : S = new Z(r + "." + i.slice(1));
          } else return u = Xr(Z, f + 2, H).times(a + ""), S = di(new Z(r + "." + i.slice(1)), f - k).plus(u), Z.precision = H, t == null ? Q(S, H, X, L = !0) : S;
          for (h = S, l = s = S = be(S.minus(1), S.plus(1), f, 1), m = Q(S.times(S), f, 1), n = 3; ; ) {
            if (s = Q(s.times(m), f, 1), u = l.plus(be(s, new Z(n), f, 1)), et(u.d).slice(0, f) === et(l.d).slice(0, f)) if (l = l.times(2), a !== 0 && (l = l.plus(Xr(Z, f + 2, H).times(a + ""))), l = be(l, new Z(x), f, 1), t == null) if (yr(l.d, f - k, X, o)) Z.precision = f += k, u = s = S = be(h.minus(1), h.plus(1), f, 1), m = Q(S.times(S), f, 1), n = o = 1;
            else return Q(l, Z.precision = H, X, L = !0);
            else return Z.precision = H, l;
            l = u, n += 2;
          }
        }
        function io(e) {
          return String(e.s * e.s / 0);
        }
        function en(e, t) {
          var i, r, n;
          for ((i = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (i < 0 && (i = r), i += +t.slice(r + 1), t = t.substring(0, r)) : i < 0 && (i = t.length), r = 0; t.charCodeAt(r) === 48; r++) ;
          for (n = t.length; t.charCodeAt(n - 1) === 48; --n) ;
          if (t = t.slice(r, n), t) {
            if (n -= r, e.e = i = i - r - 1, e.d = [], r = (i + 1) % ie, i < 0 && (r += ie), r < n) {
              for (r && e.d.push(+t.slice(0, r)), n -= ie; r < n; ) e.d.push(+t.slice(r, r += ie));
              t = t.slice(r), r = ie - t.length;
            } else r -= n;
            for (; r--; ) t += "0";
            e.d.push(+t), L && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
          } else e.e = 0, e.d = [0];
          return e;
        }
        function rf(e, t) {
          var i, r, n, a, s, o, l, u, f;
          if (t.indexOf("_") > -1) {
            if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Qs.test(t)) return en(e, t);
          } else if (t === "Infinity" || t === "NaN") return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
          if (Qc.test(t)) i = 16, t = t.toLowerCase();
          else if (Kc.test(t)) i = 2;
          else if (Yc.test(t)) i = 8;
          else throw Error(me + t);
          for (a = t.search(/p/i), a > 0 ? (l = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, r = e.constructor, s && (t = t.replace(".", ""), o = t.length, a = o - a, n = Xs(r, new r(i), a, a * 2)), u = Qr(t, i, Mt), f = u.length - 1, a = f; u[a] === 0; --a) u.pop();
          return a < 0 ? new r(e.s * 0) : (e.e = Yr(u, f), e.d = u, L = !1, s && (e = be(e, n, o * 4)), l && (e = e.times(Math.abs(l) < 54 ? Ve(2, l) : he.pow(2, l))), L = !0, e);
        }
        function nf(e, t) {
          var i, r = t.d.length;
          if (r < 3) return t.isZero() ? t : Zi(e, 2, t, t);
          i = 1.4 * Math.sqrt(r), i = i > 16 ? 16 : i | 0, t = t.times(1 / tn(5, i)), t = Zi(e, 2, t, t);
          for (var n, a = new e(5), s = new e(16), o = new e(20); i--; ) n = t.times(t), t = t.times(a.plus(n.times(s.times(n).minus(o))));
          return t;
        }
        function Zi(e, t, i, r, n) {
          var a, s, o, l, u = e.precision, f = Math.ceil(u / ie);
          for (L = !1, l = i.times(i), o = new e(r); ; ) {
            if (s = be(o.times(l), new e(t++ * t++), u, 1), o = n ? r.plus(s) : r.minus(s), r = be(s.times(l), new e(t++ * t++), u, 1), s = o.plus(r), s.d[f] !== void 0) {
              for (a = f; s.d[a] === o.d[a] && a--; ) ;
              if (a == -1) break;
            }
            a = o, o = r, r = s, s = a;
          }
          return L = !0, s.d.length = f + 1, s;
        }
        function tn(e, t) {
          for (var i = e; --t; ) i *= e;
          return i;
        }
        function ro(e, t) {
          var i, r = t.s < 0, n = Zt(e, e.precision, 1), a = n.times(0.5);
          if (t = t.abs(), t.lte(a)) return ne = r ? 4 : 1, t;
          if (i = t.divToInt(n), i.isZero()) ne = r ? 3 : 2;
          else {
            if (t = t.minus(i.times(n)), t.lte(a)) return ne = eo(i) ? r ? 2 : 3 : r ? 4 : 1, t;
            ne = eo(i) ? r ? 1 : 4 : r ? 3 : 2;
          }
          return t.minus(n).abs();
        }
        function ha(e, t, i, r) {
          var n, a, s, o, l, u, f, h, m, x = e.constructor, k = i !== void 0;
          if (k ? (ht(i, 1, Ce), r === void 0 ? r = x.rounding : ht(r, 0, 8)) : (i = x.precision, r = x.rounding), !e.isFinite()) f = io(e);
          else {
            for (f = Bt(e), s = f.indexOf("."), k ? (n = 2, t == 16 ? i = i * 4 - 3 : t == 8 && (i = i * 3 - 2)) : n = t, s >= 0 && (f = f.replace(".", ""), m = new x(1), m.e = f.length - s, m.d = Qr(Bt(m), 10, n), m.e = m.d.length), h = Qr(f, 10, n), a = l = h.length; h[--l] == 0; ) h.pop();
            if (!h[0]) f = k ? "0p+0" : "0";
            else {
              if (s < 0 ? a-- : (e = new x(e), e.d = h, e.e = a, e = be(e, m, i, r, 0, n), h = e.d, a = e.e, u = ae), s = h[i], o = n / 2, u = u || h[i + 1] !== void 0, u = r < 4 ? (s !== void 0 || u) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : s > o || s === o && (r === 4 || u || r === 6 && h[i - 1] & 1 || r === (e.s < 0 ? 8 : 7)), h.length = i, u) for (; ++h[--i] > n - 1; ) h[i] = 0, i || (++a, h.unshift(1));
              for (l = h.length; !h[l - 1]; --l) ;
              for (s = 0, f = ""; s < l; s++) f += Xe.charAt(h[s]);
              if (k) {
                if (l > 1) if (t == 16 || t == 8) {
                  for (s = t == 16 ? 4 : 3, --l; l % s; l++) f += "0";
                  for (h = Qr(f, n, t), l = h.length; !h[l - 1]; --l) ;
                  for (s = 1, f = "1."; s < l; s++) f += Xe.charAt(h[s]);
                } else f = f.charAt(0) + "." + f.slice(1);
                f = f + (a < 0 ? "p" : "p+") + a;
              } else if (a < 0) {
                for (; ++a; ) f = "0" + f;
                f = "0." + f;
              } else if (++a > l) for (a -= l; a--; ) f += "0";
              else a < l && (f = f.slice(0, a) + "." + f.slice(a));
            }
            f = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + f;
          }
          return e.s < 0 ? "-" + f : f;
        }
        function no(e, t) {
          if (e.length > t) return e.length = t, !0;
        }
        function af(e) {
          return new this(e).abs();
        }
        function sf(e) {
          return new this(e).acos();
        }
        function of(e) {
          return new this(e).acosh();
        }
        function lf(e, t) {
          return new this(e).plus(t);
        }
        function uf(e) {
          return new this(e).asin();
        }
        function cf(e) {
          return new this(e).asinh();
        }
        function ff(e) {
          return new this(e).atan();
        }
        function pf(e) {
          return new this(e).atanh();
        }
        function hf(e, t) {
          e = new this(e), t = new this(t);
          var i, r = this.precision, n = this.rounding, a = r + 4;
          return !e.s || !t.s ? i = new this(NaN) : !e.d && !t.d ? (i = Zt(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), i.s = e.s) : !t.d || e.isZero() ? (i = t.s < 0 ? Zt(this, r, n) : new this(0), i.s = e.s) : !e.d || t.isZero() ? (i = Zt(this, a, 1).times(0.5), i.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, i = this.atan(be(e, t, a, 1)), t = Zt(this, a, 1), this.precision = r, this.rounding = n, i = e.s < 0 ? i.minus(t) : i.plus(t)) : i = this.atan(be(e, t, a, 1)), i;
        }
        function mf(e) {
          return new this(e).cbrt();
        }
        function df(e) {
          return Q(e = new this(e), e.e + 1, 2);
        }
        function gf(e, t, i) {
          return new this(e).clamp(t, i);
        }
        function yf(e) {
          if (!e || typeof e != "object") throw Error(_e + "Object expected");
          var t, i, r, n = e.defaults === !0, a = ["precision", 1, Ce, "rounding", 0, 8, "toExpNeg", -Ie, 0, "toExpPos", 0, Ie, "maxE", 0, Ie, "minE", -Ie, 0, "modulo", 0, 9];
          for (t = 0; t < a.length; t += 3) if (i = a[t], n && (this[i] = te[i]), (r = e[i]) !== void 0) if (we(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[i] = r;
          else throw Error(me + i + ": " + r);
          if (i = "crypto", n && (this[i] = te[i]), (r = e[i]) !== void 0) if (r === !0 || r === !1 || r === 0 || r === 1) if (r) if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[i] = !0;
          else throw Error($e);
          else this[i] = !1;
          else throw Error(me + i + ": " + r);
          return this;
        }
        function vf(e) {
          return new this(e).cos();
        }
        function bf(e) {
          return new this(e).cosh();
        }
        function ao(e) {
          var t, i, r;
          function n(a) {
            var s, o, l, u = this;
            if (!(u instanceof n)) return new n(a);
            if (u.constructor = n, so(a)) {
              u.s = a.s, L ? !a.d || a.e > n.maxE ? (u.e = NaN, u.d = null) : a.e < n.minE ? (u.e = 0, u.d = [0]) : (u.e = a.e, u.d = a.d.slice()) : (u.e = a.e, u.d = a.d ? a.d.slice() : a.d);
              return;
            }
            if (l = typeof a, l === "number") {
              if (a === 0) {
                u.s = 1 / a < 0 ? -1 : 1, u.e = 0, u.d = [0];
                return;
              }
              if (a < 0 ? (a = -a, u.s = -1) : u.s = 1, a === ~~a && a < 1e7) {
                for (s = 0, o = a; o >= 10; o /= 10) s++;
                L ? s > n.maxE ? (u.e = NaN, u.d = null) : s < n.minE ? (u.e = 0, u.d = [0]) : (u.e = s, u.d = [a]) : (u.e = s, u.d = [a]);
                return;
              }
              if (a * 0 !== 0) {
                a || (u.s = NaN), u.e = NaN, u.d = null;
                return;
              }
              return en(u, a.toString());
            }
            if (l === "string") return (o = a.charCodeAt(0)) === 45 ? (a = a.slice(1), u.s = -1) : (o === 43 && (a = a.slice(1)), u.s = 1), Qs.test(a) ? en(u, a) : rf(u, a);
            if (l === "bigint") return a < 0 ? (a = -a, u.s = -1) : u.s = 1, en(u, a.toString());
            throw Error(me + a);
          }
          if (n.prototype = T, n.ROUND_UP = 0, n.ROUND_DOWN = 1, n.ROUND_CEIL = 2, n.ROUND_FLOOR = 3, n.ROUND_HALF_UP = 4, n.ROUND_HALF_DOWN = 5, n.ROUND_HALF_EVEN = 6, n.ROUND_HALF_CEIL = 7, n.ROUND_HALF_FLOOR = 8, n.EUCLID = 9, n.config = n.set = yf, n.clone = ao, n.isDecimal = so, n.abs = af, n.acos = sf, n.acosh = of, n.add = lf, n.asin = uf, n.asinh = cf, n.atan = ff, n.atanh = pf, n.atan2 = hf, n.cbrt = mf, n.ceil = df, n.clamp = gf, n.cos = vf, n.cosh = bf, n.div = xf, n.exp = Nf, n.floor = _f, n.hypot = wf, n.ln = kf, n.log = Sf, n.log10 = Af, n.log2 = Tf, n.max = Ef, n.min = Mf, n.mod = If, n.mul = $f, n.pow = Cf, n.random = qf, n.round = Df, n.sign = Pf, n.sin = Lf, n.sinh = zf, n.sqrt = Ff, n.sub = Rf, n.sum = Of, n.tan = Vf, n.tanh = Bf, n.trunc = Zf, e === void 0 && (e = {}), e && e.defaults !== !0) for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < r.length; ) e.hasOwnProperty(i = r[t++]) || (e[i] = this[i]);
          return n.config(e), n;
        }
        function xf(e, t) {
          return new this(e).div(t);
        }
        function Nf(e) {
          return new this(e).exp();
        }
        function _f(e) {
          return Q(e = new this(e), e.e + 1, 3);
        }
        function wf() {
          var e, t, i = new this(0);
          for (L = !1, e = 0; e < arguments.length; ) if (t = new this(arguments[e++]), t.d) i.d && (i = i.plus(t.times(t)));
          else {
            if (t.s) return L = !0, new this(1 / 0);
            i = t;
          }
          return L = !0, i.sqrt();
        }
        function so(e) {
          return e instanceof he || e && e.toStringTag === qe || !1;
        }
        function kf(e) {
          return new this(e).ln();
        }
        function Sf(e, t) {
          return new this(e).log(t);
        }
        function Tf(e) {
          return new this(e).log(2);
        }
        function Af(e) {
          return new this(e).log(10);
        }
        function Ef() {
          return to(this, arguments, -1);
        }
        function Mf() {
          return to(this, arguments, 1);
        }
        function If(e, t) {
          return new this(e).mod(t);
        }
        function $f(e, t) {
          return new this(e).mul(t);
        }
        function Cf(e, t) {
          return new this(e).pow(t);
        }
        function qf(e) {
          var t, i, r, n, a = 0, s = new this(1), o = [];
          if (e === void 0 ? e = this.precision : ht(e, 1, Ce), r = Math.ceil(e / ie), this.crypto) if (crypto.getRandomValues) for (t = crypto.getRandomValues(new Uint32Array(r)); a < r; ) n = t[a], n >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : o[a++] = n % 1e7;
          else if (crypto.randomBytes) {
            for (t = crypto.randomBytes(r *= 4); a < r; ) n = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), n >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (o.push(n % 1e7), a += 4);
            a = r / 4;
          } else throw Error($e);
          else for (; a < r; ) o[a++] = Math.random() * 1e7 | 0;
          for (r = o[--a], e %= ie, r && e && (n = Ve(10, ie - e), o[a] = (r / n | 0) * n); o[a] === 0; a--) o.pop();
          if (a < 0) i = 0, o = [0];
          else {
            for (i = -1; o[0] === 0; i -= ie) o.shift();
            for (r = 1, n = o[0]; n >= 10; n /= 10) r++;
            r < ie && (i -= ie - r);
          }
          return s.e = i, s.d = o, s;
        }
        function Df(e) {
          return Q(e = new this(e), e.e + 1, this.rounding);
        }
        function Pf(e) {
          return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
        }
        function Lf(e) {
          return new this(e).sin();
        }
        function zf(e) {
          return new this(e).sinh();
        }
        function Ff(e) {
          return new this(e).sqrt();
        }
        function Rf(e, t) {
          return new this(e).sub(t);
        }
        function Of() {
          var e = 0, t = arguments, i = new this(t[e]);
          for (L = !1; i.s && ++e < t.length; ) i = i.plus(t[e]);
          return L = !0, Q(i, this.precision, this.rounding);
        }
        function Vf(e) {
          return new this(e).tan();
        }
        function Bf(e) {
          return new this(e).tanh();
        }
        function Zf(e) {
          return Q(e = new this(e), e.e + 1, 1);
        }
        T[Symbol.for("nodejs.util.inspect.custom")] = T.toString, T[Symbol.toStringTag] = "Decimal";
        var he = T.constructor = ao(te);
        Vt = new he(Vt), W = new he(W);
        var rn = he, mt = "\x1B[0m", vr = "\x1B[30;1m", Gf = "\x1B[33m", oo = "\x1B[34;1m", nn = "\x1B[36;1m", jf = "\x1B[101;97m", ma = "\x1B[1m", da;
        function lo(e) {
          if (!da) {
            let t = `^[${["Zyyy", "Zinh", "Arab", "Armn", "Beng", "Bopo", "Cyrl", "Deva", "Ethi", "Geor", "Grek", "Gujr", "Guru", "Hang", "Hani", "Hebr", "Hira", "Kana", "Knda", "Khmr", "Laoo", "Latn", "Mlym", "Mymr", "Orya", "Sinh", "Taml", "Telu", "Thaa", "Thai", "Tibt"].map((i) => `\\p{Script=${i}}`).join("")}]*$`;
            da = new RegExp(t, "u");
          }
          return da.test(e);
        }
        function yt(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || an.test(e) ? !0 : lo(e) ? new RegExp("^[\\p{XIDS}_]\\p{XIDC}*$", "u").test(e) : !1;
        }
        var Uf = "\\u{FE0F}", Wf = "\\u{20E3}", Jf = "\\u{200D}", Hf = "\\p{RI}\\p{RI}", Kf = "(?:[\\u{E0020}-\\u{E007E}]+\\u{E007F})", uo = `(?:\\p{EMod}|${Uf}${Wf}?|${Kf})`, Qf = "(?:(?=\\P{XIDC})\\p{Emoji})", co = `(?:${Qf}${uo}*|\\p{Emoji}${uo}+|${Hf})`, fo = `(?:${co})(${Jf}${co})*`, Yf = new RegExp(`(?:${fo})+`, "u"), an = new RegExp(`^(?:${fo})+$`, "u");
        function $i(e) {
          return typeof e != "string" ? "not-a-string" : e === "" ? "empty-string" : e.normalize() !== e ? "expected-nfc" : /[\u200E\u200F\u2066-\u2069\u202A-\u202E]/.test(e) ? "unexpected-bidi-marker" : an.test(e) ? "valid" : new RegExp("\\p{XIDC}", "u").test(e) && Yf.test(e) ? "unexpected-mixed-emoji" : lo(e) ? yt(e) ? "valid" : yt(e[0]) ? "invalid-char" : "invalid-first-char" : "unexpected-script";
        }
        var ga = ["number", "finite_number", "complex", "finite_complex", "imaginary", "real", "finite_real", "rational", "finite_rational", "integer", "finite_integer", "non_finite_number"], po = ["indexed_collection", "list", "tuple"], ya = [...po, "collection", "set", "record", "dictionary"], va = ["scalar", ...ga, "boolean", "string"], ho = ["value", ...ya, ...va], mo = ["expression", "symbol", "function", ...ho], sn = ["any", "unknown", "nothing", "never", "error", ...mo], Xf = { number: ga, non_finite_number: [], finite_number: ["finite_complex", "finite_real", "finite_integer", "finite_rational"], complex: ["finite_complex", "imaginary", "finite_real", "finite_rational", "finite_integer", "non_finite_number"], finite_complex: ["imaginary", "finite_real", "finite_rational", "finite_integer"], imaginary: [], real: ["rational", "integer", "finite_real", "finite_rational", "finite_integer", "non_finite_number"], finite_real: ["finite_rational", "finite_integer"], rational: ["finite_rational", "finite_integer", "integer", "non_finite_number"], finite_rational: ["finite_integer"], integer: ["finite_integer", "non_finite_number"], finite_integer: [], any: sn, unknown: [], nothing: [], never: [], error: [], value: ho, scalar: va, collection: ya, indexed_collection: po, list: [], set: [], tuple: [], record: [], dictionary: [], function: [], symbol: [], boolean: [], string: [], expression: mo };
        function br(e, t) {
          return t === "any" || e === "never" ? !0 : e === "unknown" || t === "unknown" ? !1 : e === t ? !0 : Xf[t].includes(e);
        }
        function F(e, t) {
          if (typeof e == "string" && (e = ce(e)), typeof t == "string" && (t = ce(t)), t === "any") return !0;
          if (t === "never") return !1;
          if (t === "error") return e === "error";
          if (t === "nothing") return e === "nothing";
          if (e === "nothing") return !1;
          if (t === "unknown") return !0;
          if (e === "unknown") return !1;
          if (typeof t == "string") return typeof e == "string" ? br(e, t) : e.kind === "value" ? typeof e.value == "boolean" ? t === "boolean" : typeof e.value == "number" ? Number.isInteger(e.value) ? br("integer", t) : br("number", t) : typeof e.value == "boolean" ? br("boolean", t) : typeof e.value == "string" ? br("string", t) : !1 : e.kind === "union" ? e.types.every((i) => F(i, t)) : e.kind === "intersection" ? e.types.some((i) => F(i, t)) : e.kind === "negation" ? !F(e.type, t) : e.kind === "numeric" ? !!F(e.type, t) : t === "number" ? go(e) : t === "symbol" ? ba(e) : t === "expression" ? ep(e) : t === "function" ? No(e) : t === "scalar" ? yo(e) : t === "value" ? xo(e) : t === "indexed_collection" ? bo(e) : t === "collection" ? vo(e) : t === "tuple" ? e.kind === "tuple" : t === "list" ? e.kind === "list" : t === "set" ? e.kind === "set" : t === "record" ? e.kind === "record" : t === "dictionary" ? e.kind === "dictionary" : !1;
          if (t.kind === "union") return typeof e != "string" && e.kind === "union" ? e.types.every((i) => t.types.some((r) => F(i, r))) : t.types.some((i) => F(e, i));
          if (t.kind === "expression") {
            if (e === "symbol") return !0;
            if (typeof e == "string") return !1;
            if (e.kind === "expression") return t.operator === "Symbol" ? ba(e) : e.operator === t.operator;
            if (e.kind === "symbol") return !0;
          }
          if (typeof e == "string") return !1;
          if (t.kind === "reference") {
            if (e.kind === "reference") return e.name === t.name;
            if (t.alias === !0 && t.def) return F(e, t.def);
          }
          if (e.kind === "union") return e.types.some((i) => F(i, t));
          if (e.kind === "intersection" && t.kind === "intersection") return t.types.every((i) => e.types.some((r) => F(r, i)));
          if (e.kind === "intersection") return e.types.every((i) => F(i, t));
          if (t.kind === "intersection") return t.types.every((i) => F(e, i));
          if (e.kind === "signature" && t.kind === "signature") {
            if (!F(e.result, t.result)) return !1;
            if (e.optArgs || e.variadicArg) {
              if (t.args) {
                if (!e.args || e.args.length !== t.args.length) return !1;
                for (let i = 0; i < t.args.length; i++) if (!F(t.args[i].type, e.args[i].type)) return !1;
              } else if (e.args) return !1;
              if (t.optArgs) {
                if (!e.optArgs || e.optArgs.length !== t.optArgs.length) return !1;
                for (let i = 0; i < e.optArgs.length; i++) if (!F(t.optArgs[i].type, e.optArgs[i].type)) return !1;
              } else if (e.optArgs) return !1;
              if (t.variadicArg) {
                if (!e.variadicArg || e.variadicMin != t.variadicMin || !F(t.variadicArg.type, e.variadicArg.type)) return !1;
              } else if (e.variadicArg) return !1;
            } else {
              if (t.args && !e.args) return !1;
              let i = 0;
              if (t.args) {
                if (e.args.length < t.args.length) return !1;
                for (; i < t.args.length; ) {
                  if (!F(t.args[i].type, e.args[i].type)) return !1;
                  i += 1;
                }
              }
              if (t.optArgs) {
                if (i >= e.args.length) return !0;
                for (let r = 0; r < t.optArgs.length; r++) {
                  if (!F(t.optArgs[r].type, e.args[i].type)) return !1;
                  if (i += 1, i >= e.args.length) return !0;
                }
              }
              if (t.variadicArg) {
                if (i >= e.args.length && t.variadicMin === 0) return !0;
                if (t.variadicMin > 0 && i + t.variadicMin > e.args.length) return !1;
                for (; i < e.args.length; ) {
                  if (!F(t.variadicArg.type, e.args[i].type)) return !1;
                  i += 1;
                }
              }
            }
            return !0;
          }
          if (e.kind === "record" && t.kind === "record") {
            for (let i of Object.keys(t.elements)) if (!(i in e.elements) || !F(e.elements[i], t.elements[i])) return !1;
            return !0;
          }
          if (e.kind === "dictionary" && t.kind === "dictionary") return F(e.values, t.values);
          if (t.kind === "indexed_collection") return e.kind === "indexed_collection" || e.kind === "list" ? F(e.elements, t.elements) : e.kind === "tuple" ? e.elements.every((i) => F(i.type, t.elements)) : !1;
          if (t.kind === "collection") {
            if (e.kind === "collection" || e.kind === "indexed_collection" || e.kind === "list") return F(e.elements, t.elements);
            if (e.kind === "tuple") return e.elements.every((i) => F(i.type, t.elements));
            if (e.kind === "set") return F(e.elements, t.elements);
            if (e.kind === "dictionary") return F(ce(`tuple<string, ${xe(e.values)}>`), t.elements);
            if (e.kind === "record") return F(ce(`tuple<$string, ${xe(lt(...Object.values(e.elements)))}>`), t.elements);
          }
          if (e.kind === "tuple" && t.kind === "tuple") {
            if (e.elements.length !== t.elements.length) return !1;
            for (let i = 0; i < e.elements.length; i++) {
              let r = e.elements[i], n = t.elements[i];
              if (!F(r.type, n.type) || r.name !== n.name) return !1;
            }
            return !0;
          }
          if (t.kind === "list" && e.kind === "list") {
            if (!F(e.elements, t.elements)) return !1;
            if (t.dimensions) {
              if (!e.dimensions || e.dimensions.length !== t.dimensions.length) return !1;
              for (let i = 0; i < e.dimensions.length; i++) if (t.dimensions[i] !== -1 && e.dimensions[i] !== t.dimensions[i]) return !1;
            }
            return !0;
          }
          if (e.kind === "symbol" && t.kind === "symbol") return e.name === t.name;
          if (e.kind === "numeric" && t.kind === "numeric") return !(!F(e.type, t.type) || (e.lower ?? -1 / 0) < (t.lower ?? -1 / 0) || (e.upper ?? 1 / 0) > (t.upper ?? 1 / 0));
          if (t.kind === "set" && e.kind === "set") return !!F(e.elements, t.elements);
          if (e.kind === "negation" && t.kind === "negation") return F(e.type, t.type);
          if (t.kind === "negation") return !F(e, t.type);
          if (t.kind === "value" && e.kind === "value") return t.value === e.value;
          if (e.kind === "value") {
            if (typeof e.value == "boolean") return F("boolean", t);
            if (typeof e.value == "number") return Number.isInteger(e.value) ? F("integer", t) : F("real", t);
            if (typeof e.value == "string") return F("string", t);
          }
          return !1;
        }
        function go(e) {
          return typeof e == "string" ? ga.includes(e) : e.kind === "value" ? typeof e.value == "number" : e.kind === "numeric";
        }
        function yo(e) {
          return go(e) ? !0 : typeof e == "string" ? va.includes(e) : e.kind === "value" ? ["string", "boolean", "number"].includes(typeof e.value) : !1;
        }
        function vo(e) {
          return bo(e) ? !0 : typeof e == "string" ? ya.includes(e) : ["collection", "set", "record", "dictionary"].includes(e.kind);
        }
        function bo(e) {
          return typeof e == "string" ? !1 : ["indexed_collection", "list", "tuple"].includes(e.kind);
        }
        function xo(e) {
          return yo(e) || vo(e);
        }
        function No(e) {
          return e === "function" || typeof e != "string" && e.kind === "signature";
        }
        function ep(e) {
          return typeof e == "string" && ["expression", "symbol", "function"].includes(e) || xo(e) || No(e) || ba(e) ? !0 : typeof e == "string" ? !1 : e.kind === "expression";
        }
        function ba(e) {
          return e === "symbol" ? !0 : typeof e == "string" ? !1 : e.kind === "symbol" ? !0 : e.kind === "expression" ? e.operator === "Symbol" : !1;
        }
        var _o = 3, wo = 1, ko = 2, tp = 4, ip = 5, rp = 6, np = 7, ap = 8, sp = 9, op = 10, lp = 11;
        function xe(e, t = 0) {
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
              i = `!${xe(e.type, _o)}`;
              break;
            case "union":
              i = e.types.map((s) => xe(s, wo)).join(" | ");
              break;
            case "intersection":
              i = e.types.map((s) => xe(s, ko)).join(" & ");
              break;
            case "expression":
              i = `expression<${So(e.operator)}>`;
              break;
            case "symbol":
              i = `symbol<${So(e.name)}>`;
              break;
            case "numeric":
              Number.isFinite(e.lower) && Number.isFinite(e.upper) ? i = `${e.type}<${e.lower}..${e.upper}>` : Number.isFinite(e.lower) ? i = `${e.type}<${e.lower}..>` : Number.isFinite(e.upper) ? i = `${e.type}<..${e.upper}>` : i = `${e.type}`;
              break;
            case "list":
              if (e.dimensions && F(e.elements, "number")) {
                if (e.dimensions === void 0) e.elements === "number" && (i = "tensor");
                else if (e.dimensions.length === 1) e.elements === "number" ? e.dimensions[0] < 0 ? i = "vector" : i = `vector<${e.dimensions[0]}>` : e.dimensions[0] < 0 ? i = `vector<${xe(e.elements)}>` : i = `vector<${xe(e.elements)}^${e.dimensions[0]}>`;
                else if (e.dimensions.length === 2) {
                  let s = e.dimensions;
                  e.elements === "number" ? s[0] < 0 && s[1] < 0 ? i = "matrix" : i = `matrix<${s[0]}x${s[1]}>` : s[0] < 0 && s[1] < 0 ? i = `matrix<${xe(e.elements)}>` : i = `matrix<${xe(e.elements)}^(${s[0]}x${s[1]})>`;
                }
              }
              if (!i) {
                let s = e.dimensions ? e.dimensions.length === 1 ? `^${e.dimensions[0].toString()}` : `^(${e.dimensions.join("x")})` : "";
                i = `list<${xe(e.elements)}${s}>`;
              }
              break;
            case "record":
              i = `record<${Object.entries(e.elements).map(([s, o]) => `${s}: ${xe(o)}`).join(", ")}>`;
              break;
            case "dictionary":
              i = `dictionary<${xe(e.values)}>`;
              break;
            case "set":
              i = `set<${xe(e.elements)}>`;
              break;
            case "collection":
              i = `collection<${xe(e.elements)}>`;
              break;
            case "indexed_collection":
              i = `indexed_collection<${xe(e.elements)}>`;
              break;
            case "tuple":
              if (e.elements.length === 0) i = "tuple";
              else if (e.elements.length === 1) {
                let [s] = e.elements;
                i = `tuple<${Gi(s)}>`;
              } else i = "tuple<" + e.elements.map((s) => Gi(s)).join(", ") + ">";
              break;
            case "signature":
              let r = e.args ? e.args.map((s) => Gi(s)).join(", ") : "", n = e.optArgs ? e.optArgs.map((s) => Gi(s) + "?").join(", ") : "", a = e.variadicArg ? e.variadicMin === 0 ? `${Gi(e.variadicArg)}*` : `${Gi(e.variadicArg)}+` : "";
              i = `(${[r, n, a].filter((s) => s).join(", ")}) -> ${xe(e.result)}`;
              break;
            default:
              i = "error";
          }
          return t > 0 && t > up(e.kind) ? `(${i})` : i;
        }
        function Gi(e) {
          return e.name ? `${e.name}: ${xe(e.type)}` : xe(e.type);
        }
        function So(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) ? e : `\`${e}\``;
        }
        function up(e) {
          switch (e) {
            case "negation":
              return _o;
            case "union":
              return wo;
            case "intersection":
              return ko;
            case "list":
              return tp;
            case "record":
              return ip;
            case "dictionary":
              return rp;
            case "set":
              return np;
            case "collection":
            case "indexed_collection":
              return ap;
            case "tuple":
              return sp;
            case "signature":
              return op;
            case "value":
              return lp;
            default:
              return 0;
          }
        }
        function cp(e, t) {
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
        function xa(e, t) {
          let i = null, r = 1 / 0, n = e.length;
          for (let a of t) {
            if (Math.abs(n - a.length) > 7) continue;
            let s = cp(e, a);
            if (s === 0) return a;
            s <= 7 && s < r && (r = s, i = a);
          }
          return i;
        }
        var fp = class {
          constructor(e, t) {
            b(this, "buffer");
            b(this, "pos");
            b(this, "_valueParser");
            b(this, "_typeResolver");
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
            for (let e of sn) if (this.match(e)) return e;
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
            let a = pp([...e, ...t, ...r ? [r] : []]);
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
                this.error("Optional qualifier must come after the type", `Use "${t}: ${i ? xe(i) : "number"}?"`);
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
              i === null && this.error("Expected a name for the key.", "For example `record<key: string>`.", "Use backticks for special characters.", "For example `record<`duración`: number>`"), this.skipWhitespace(), this.match(":") || this.error("Expected a type separated by a `:` after the key.", `For example \`record<${ln(i)}: string>\``, "Use backticks for special characters.", "For example `record<`duración`: string>`");
              let r = this.parseTypeMaybe();
              if (r === null && this.error("Expected a type for the value. Use `any` for any type.", `For example \`record<${ln(i)}: any>.\``), e.push([i, r]), this.skipWhitespace(), !this.match(",")) break;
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
                this.match("?") && this.error('Unexpected token "?".', `To indicate an optional key, use a specific type, for example \`record<${ln(t[0])}: ${t[1]} | nothing>\``), this.error("Expected a closing `>`.", `For example \`record<${ln(t[0])}: ${t[1]}>\``);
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
              let r = on(i);
              if (typeof r != "number" && i.error("Expected a number"), i.skipWhitespace(), i.match("..")) return r;
              i.error('Expected ".." after lower bound', "For example `integer<-oo..10>` or `integer<0..10>`");
            }, t = (i) => {
              if (i.skipWhitespace(), i.match(">")) return;
              let r = on(i);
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
              this.parseNamedElement() !== null && (this.match("?"), this.match("*"), this.match("+"), this.skipWhitespace(), (this.match("->") || this.match(",")) && this.error("Function arguments must be enclosed in parentheses", "For example `(x: number) -> number`"), this.match(")") && this.error("An opening parenthesis seems to be missing")), this.pos = t, on(this) !== null && this.error("Unexpected value"), this.pos = t, this.error('Unexpected token"', this.parseUnexpectedToken());
            }
            return e;
          }
          parseUnexpectedToken() {
            let e = this.pos, t, i = "";
            for (; !this.isEOF() && /[a-zA-Z0-9_]/.test(this.peek()); ) i += this.consume();
            if (!i) return;
            let r = null;
            return i === "map" && (r = "dictionary"), r ?? (r = xa(i, [...this._typeResolver.names, ...sn, "vector", "matrix"])), r && (t = `Did you mean "${r}"?`), this.pos = e, t;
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
        function on(e) {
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
        function ce(e, t) {
          return e === void 0 ? void 0 : cn(e) ? e : typeof e != "string" ? void 0 : new fp(e, { valueParser: on, typeResolver: t }).parse();
        }
        function pp(e) {
          let t = /* @__PURE__ */ new Set();
          for (let { name: i } of e) if (i) {
            if (t.has(i)) return i;
            t.add(i);
          }
          return "";
        }
        function ln(e) {
          return /[^a-zA-Z0-9_]/.test(e) ? "`" + e.replace(/`/g, "\\`") + "`" : e;
        }
        function hp(e, t) {
          return e === t ? e : e === "nothing" || t === "nothing" ? "nothing" : e === "any" ? t : t === "any" ? e : e === "never" ? t : t === "never" ? e : e === "unknown" ? t : t === "unknown" || F(e, t) ? e : F(t, e) ? t : Ao(e, t);
        }
        function mp(e, t) {
          return e === t ? e : e === "any" || t === "any" ? "any" : e === "never" ? t : t === "never" ? e : e === "unknown" ? t : t === "unknown" ? e : e === "nothing" ? t : t === "nothing" ? e : F(e, t) ? t : F(t, e) ? e : Ao(e, t);
        }
        function un(...e) {
          return e.length === 0 ? "nothing" : e.length === 1 ? e[0] : e.reduce((t, i) => hp(t, i));
        }
        function lt(...e) {
          return e.length === 0 ? "nothing" : e.length === 1 ? e[0] : e.reduce((t, i) => mp(t, i));
        }
        function To(e) {
          return e = typeof e == "string" ? ce(e) : e, typeof e != "string" && e.kind === "signature";
        }
        function gi(e) {
          if (e) {
            if (e === "function") return "any";
            if (typeof e != "string" && e.kind === "signature") return e.result;
          }
        }
        function Yt(e) {
          if (e === "collection" || e === "indexed_collection" || e === "list" || e === "set" || e === "tuple" || e === "dictionary" || e === "record") return "any";
          if (typeof e != "string") {
            if (e.kind === "collection" || e.kind === "indexed_collection" || e.kind === "list" || e.kind === "set") return e.elements;
            if (e.kind === "tuple") return lt(...e.elements.map((t) => t.type));
            if (e.kind === "dictionary") return ce(`tuple<string, ${e.values}>`);
            if (e.kind === "record") return ce(`tuple<string, ${xe(lt(...Object.values(e.elements)))}>`);
          }
        }
        function dp(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e);
        }
        function cn(e) {
          return typeof e == "string" ? sn.includes(e) : typeof e != "object" || !("kind" in e) ? !1 : e.kind === "signature" || e.kind === "union" || e.kind === "intersection" || e.kind === "negation" || e.kind === "tuple" || e.kind === "list" || e.kind === "record" || e.kind === "dictionary" || e.kind === "set" || e.kind === "function" || e.kind === "collection" || e.kind === "indexed_collection" || e.kind === "reference";
        }
        function Ao(e, t) {
          return e === t ? e : e === "any" || t === "any" ? "any" : e === "never" ? t : t === "never" ? e : e === "unknown" ? t : t === "unknown" ? e : e === "nothing" ? t : t === "nothing" ? e : ke(e, t, "non_finite_number") ? "non_finite_number" : ke(e, t, "finite_integer") ? "finite_integer" : ke(e, t, "integer") ? "integer" : ke(e, t, "finite_rational") ? "finite_rational" : ke(e, t, "rational") ? "rational" : ke(e, t, "finite_real") ? "finite_real" : ke(e, t, "real") ? "real" : ke(e, t, "imaginary") ? "imaginary" : ke(e, t, "finite_complex") ? "finite_complex" : ke(e, t, "complex") ? "complex" : ke(e, t, "finite_number") ? "finite_number" : ke(e, t, "number") ? "number" : ke(e, t, "list") ? "list" : ke(e, t, "record") ? "record" : ke(e, t, "dictionary") ? "dictionary" : ke(e, t, "set") ? "set" : ke(e, t, "tuple") ? "tuple" : ke(e, t, "indexed_collection") ? "indexed_collection" : ke(e, t, "collection") ? "collection" : ke(e, t, "scalar") ? "scalar" : ke(e, t, "value") ? "value" : ke(e, t, "function") ? "function" : ke(e, t, "expression") ? "expression" : "any";
        }
        function ke(e, t, i) {
          return !!(F(e, i) && F(t, i));
        }
        var Y = (oe = class {
          constructor(t, i) {
            b(this, "type");
            typeof t == "string" ? this.type = ce(t, i) : this.type = t;
          }
          static widen(...t) {
            return new oe(lt(...t.map((i) => i instanceof oe ? i.type : i)));
          }
          static narrow(...t) {
            return new oe(un(...t.map((i) => i instanceof oe ? i.type : i)));
          }
          matches(t) {
            return t instanceof oe ? F(this.type, t.type) : F(this.type, t);
          }
          is(t) {
            return F(this.type, t) && F(t, this.type);
          }
          get isUnknown() {
            return this.type === "unknown";
          }
          toString() {
            return xe(this.type);
          }
          toJSON() {
            return xe(this.type);
          }
          [Symbol.toPrimitive](t) {
            return t === "string" ? this.toString() : null;
          }
          valueOf() {
            return xe(this.type);
          }
        }, b(oe, "unknown", new oe("unknown")), b(oe, "number", new oe("number")), b(oe, "non_finite_number", new oe("non_finite_number")), b(oe, "finite_number", new oe("finite_number")), b(oe, "finite_integer", new oe("finite_integer")), b(oe, "finite_real", new oe("finite_real")), b(oe, "string", new oe("string")), b(oe, "dictionary", new oe("dictionary")), b(oe, "setNumber", new oe("set<number>")), b(oe, "setComplex", new oe("set<complex>")), b(oe, "setImaginary", new oe("set<imaginary>")), b(oe, "setReal", new oe("set<real>")), b(oe, "setRational", new oe("set<rational>")), b(oe, "setFiniteInteger", new oe("set<finite_integer>")), b(oe, "setInteger", new oe("set<integer>")), oe);
        function gp(e) {
          let t = [], i = (r, n = []) => {
            if (r.length === 0) t.push(n);
            else for (let a = 0; a < r.length; a++) {
              let s = r.slice(), o = s.splice(a, 1);
              i(s.slice(), n.concat(o));
            }
          };
          return i(e), t;
        }
        function yp(e) {
          for (let t in e) t.startsWith("_") && e.hasOwnProperty(t) && Object.defineProperty(e, t, { enumerable: !1, configurable: !0, writable: !0, value: e[t] });
        }
        var vp = class {
          constructor() {
            b(this, "_listeners", new Array(300));
            b(this, "_pending", !1);
            b(this, "_version", 0);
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
        function Eo(e, t, i = {}) {
          let { contract: r = 0.125, step: n = 1, power: a = 2, atol: s = 1e-16, rtol: o = s > 0 ? 0 : Math.sqrt(Number.EPSILON), maxeval: l = 1e6, breaktol: u = 2 } = i;
          if (!isFinite(t)) return Eo((I) => e(1 / I), 1 / t, { rtol: o, atol: s, maxeval: l, contract: Math.abs(r) > 1 ? 1 / r : r, step: 1 / n, power: a });
          let f = n, h = Math.pow(1 / r, a), m = e(t + f), x = [m], k = 1 / 0, S = 1;
          for (; S < l; ) {
            S += 1, f *= r, x.push(e(t + f));
            let I = h, Z = 1 / 0;
            for (let X = x.length - 2; X >= 0; X--) {
              let H = x[X];
              x[X] = x[X + 1] + (x[X + 1] - x[X]) / (I - 1);
              let J = Math.abs(x[X] - H);
              Z = Math.min(Z, J), J < k && (m = x[X], k = J), I *= h;
            }
            if (Z > u * k || !isFinite(Z) || k <= Math.max(o * Math.abs(m), s)) break;
          }
          return [m, k];
        }
        function Je(e) {
          if (typeof e == "bigint") return e;
          if (typeof e == "number") return Number.isInteger(e) ? e >= Number.MAX_SAFE_INTEGER && e <= Number.MAX_SAFE_INTEGER ? BigInt(e) : Je(e.toString()) : null;
          if (e instanceof he) return e.isInteger() ? Je(e.toString()) : null;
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
        var bp = 1125899906842597, Na = /* @__PURE__ */ new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997, 1009, 1013, 1019, 1021, 1031, 1033, 1039, 1049, 1051, 1061, 1063, 1069, 1087, 1091, 1093, 1097, 1103, 1109, 1117, 1123, 1129, 1151, 1153, 1163, 1171, 1181, 1187, 1193, 1201, 1213, 1217, 1223, 1229, 1231, 1237, 1249, 1259, 1277, 1279, 1283, 1289, 1291, 1297, 1301, 1303, 1307, 1319, 1321, 1327, 1361, 1367, 1373, 1381, 1399, 1409, 1423, 1427, 1429, 1433, 1439, 1447, 1451, 1453, 1459, 1471, 1481, 1483, 1487, 1489, 1493, 1499, 1511, 1523, 1531, 1543, 1549, 1553, 1559, 1567, 1571, 1579, 1583, 1597, 1601, 1607, 1609, 1613, 1619, 1621, 1627, 1637, 1657, 1663, 1667, 1669, 1693, 1697, 1699, 1709, 1721, 1723, 1733, 1741, 1747, 1753, 1759, 1777, 1783, 1787, 1789, 1801, 1811, 1823, 1831, 1847, 1861, 1867, 1871, 1873, 1877, 1879, 1889, 1901, 1907, 1913, 1931, 1933, 1949, 1951, 1973, 1979, 1987, 1993, 1997, 1999, 2003, 2011, 2017, 2027, 2029, 2039, 2053, 2063, 2069, 2081, 2083, 2087, 2089, 2099, 2111, 2113, 2129, 2131, 2137, 2141, 2143, 2153, 2161, 2179, 2203, 2207, 2213, 2221, 2237, 2239, 2243, 2251, 2267, 2269, 2273, 2281, 2287, 2293, 2297, 2309, 2311, 2333, 2339, 2341, 2347, 2351, 2357, 2371, 2377, 2381, 2383, 2389, 2393, 2399, 2411, 2417, 2423, 2437, 2441, 2447, 2459, 2467, 2473, 2477, 2503, 2521, 2531, 2539, 2543, 2549, 2551, 2557, 2579, 2591, 2593, 2609, 2617, 2621, 2633, 2647, 2657, 2659, 2663, 2671, 2677, 2683, 2687, 2689, 2693, 2699, 2707, 2711, 2713, 2719, 2729, 2731, 2741, 2749, 2753, 2767, 2777, 2789, 2791, 2797, 2801, 2803, 2819, 2833, 2837, 2843, 2851, 2857, 2861, 2879, 2887, 2897, 2903, 2909, 2917, 2927, 2939, 2953, 2957, 2963, 2969, 2971, 2999, 3001, 3011, 3019, 3023, 3037, 3041, 3049, 3061, 3067, 3079, 3083, 3089, 3109, 3119, 3121, 3137, 3163, 3167, 3169, 3181, 3187, 3191, 3203, 3209, 3217, 3221, 3229, 3251, 3253, 3257, 3259, 3271, 3299, 3301, 3307, 3313, 3319, 3323, 3329, 3331, 3343, 3347, 3359, 3361, 3371, 3373, 3389, 3391, 3407, 3413, 3433, 3449, 3457, 3461, 3463, 3467, 3469, 3491, 3499, 3511, 3517, 3527, 3529, 3533, 3539, 3541, 3547, 3557, 3559, 3571, 3581, 3583, 3593, 3607, 3613, 3617, 3623, 3631, 3637, 3643, 3659, 3671, 3673, 3677, 3691, 3697, 3701, 3709, 3719, 3727, 3733, 3739, 3761, 3767, 3769, 3779, 3793, 3797, 3803, 3821, 3823, 3833, 3847, 3851, 3853, 3863, 3877, 3881, 3889, 3907, 3911, 3917, 3919, 3923, 3929, 3931, 3943, 3947, 3967, 3989, 4001, 4003, 4007, 4013, 4019, 4021, 4027, 4049, 4051, 4057, 4073, 4079, 4091, 4093, 4099, 4111, 4127, 4129, 4133, 4139, 4153, 4157, 4159, 4177, 4201, 4211, 4217, 4219, 4229, 4231, 4241, 4243, 4253, 4259, 4261, 4271, 4273, 4283, 4289, 4297, 4327, 4337, 4339, 4349, 4357, 4363, 4373, 4391, 4397, 4409, 4421, 4423, 4441, 4447, 4451, 4457, 4463, 4481, 4483, 4493, 4507, 4513, 4517, 4519, 4523, 4547, 4549, 4561, 4567, 4583, 4591, 4597, 4603, 4621, 4637, 4639, 4643, 4649, 4651, 4657, 4663, 4673, 4679, 4691, 4703, 4721, 4723, 4729, 4733, 4751, 4759, 4783, 4787, 4789, 4793, 4799, 4801, 4813, 4817, 4831, 4861, 4871, 4877, 4889, 4903, 4909, 4919, 4931, 4933, 4937, 4943, 4951, 4957, 4967, 4969, 4973, 4987, 4993, 4999, 5003, 5009, 5011, 5021, 5023, 5039, 5051, 5059, 5077, 5081, 5087, 5099, 5101, 5107, 5113, 5119, 5147, 5153, 5167, 5171, 5179, 5189, 5197, 5209, 5227, 5231, 5233, 5237, 5261, 5273, 5279, 5281, 5297, 5303, 5309, 5323, 5333, 5347, 5351, 5381, 5387, 5393, 5399, 5407, 5413, 5417, 5419, 5431, 5437, 5441, 5443, 5449, 5471, 5477, 5479, 5483, 5501, 5503, 5507, 5519, 5521, 5527, 5531, 5557, 5563, 5569, 5573, 5581, 5591, 5623, 5639, 5641, 5647, 5651, 5653, 5657, 5659, 5669, 5683, 5689, 5693, 5701, 5711, 5717, 5737, 5741, 5743, 5749, 5779, 5783, 5791, 5801, 5807, 5813, 5821, 5827, 5839, 5843, 5849, 5851, 5857, 5861, 5867, 5869, 5879, 5881, 5897, 5903, 5923, 5927, 5939, 5953, 5981, 5987, 6007, 6011, 6029, 6037, 6043, 6047, 6053, 6067, 6073, 6079, 6089, 6091, 6101, 6113, 6121, 6131, 6133, 6143, 6151, 6163, 6173, 6197, 6199, 6203, 6211, 6217, 6221, 6229, 6247, 6257, 6263, 6269, 6271, 6277, 6287, 6299, 6301, 6311, 6317, 6323, 6329, 6337, 6343, 6353, 6359, 6361, 6367, 6373, 6379, 6389, 6397, 6421, 6427, 6449, 6451, 6469, 6473, 6481, 6491, 6521, 6529, 6547, 6551, 6553, 6563, 6569, 6571, 6577, 6581, 6599, 6607, 6619, 6637, 6653, 6659, 6661, 6673, 6679, 6689, 6691, 6701, 6703, 6709, 6719, 6733, 6737, 6761, 6763, 6779, 6781, 6791, 6793, 6803, 6823, 6827, 6829, 6833, 6841, 6857, 6863, 6869, 6871, 6883, 6899, 6907, 6911, 6917, 6947, 6949, 6959, 6961, 6967, 6971, 6977, 6983, 6991, 6997, 7001, 7013, 7019, 7027, 7039, 7043, 7057, 7069, 7079, 7103, 7109, 7121, 7127, 7129, 7151, 7159, 7177, 7187, 7193, 7207, 7211, 7213, 7219, 7229, 7237, 7243, 7247, 7253, 7283, 7297, 7307, 7309, 7321, 7331, 7333, 7349, 7351, 7369, 7393, 7411, 7417, 7433, 7451, 7457, 7459, 7477, 7481, 7487, 7489, 7499, 7507, 7517, 7523, 7529, 7537, 7541, 7547, 7549, 7559, 7561, 7573, 7577, 7583, 7589, 7591, 7603, 7607, 7621, 7639, 7643, 7649, 7669, 7673, 7681, 7687, 7691, 7699, 7703, 7717, 7723, 7727, 7741, 7753, 7757, 7759, 7789, 7793, 7817, 7823, 7829, 7841, 7853, 7867, 7873, 7877, 7879, 7883, 7901, 7907, 7919]), Mo = 7919;
        function xp(e) {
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
        function Io(e) {
          if (!Number.isInteger(e) || !Number.isFinite(e) || Number.isNaN(e) || e <= 1) return !1;
          if (e <= Mo) return Na.has(e);
          for (let t of Na) if (e % t === 0) return !1;
          return wp(e, 30) ? void 0 : !1;
        }
        function Np(e) {
          if (e <= 1) return !1;
          if (e <= Mo) return Io(Number(e));
          for (let t of Na) if (e % BigInt(t) === BigInt(0)) return !1;
          return e < bp && (e = _p(e)), kp(e, 30) ? void 0 : !1;
        }
        function _p(e) {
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
        function wp(e, t) {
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
        function kp(e, t) {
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
        var $o = 21, Sp = 53, Ci = Math.floor(Math.log10(Math.pow(2, Sp))), Co = 1e-10, de = 1e6, Tp = 1024, fn = 1e6;
        function _a(e, t) {
          if (e >= Number.MAX_SAFE_INTEGER) return [1, e];
          if (e === 0) return [0, 0];
          if (e === 1) return [1, 1];
          if (t === 2) {
            let a = [[0, 0], [1, 1], [1, 2], [1, 3], [2, 1], [1, 5], [1, 6], [1, 7], [1, 8], [3, 1], [1, 10], [1, 11], [2, 3], [1, 13], [1, 14], [1, 15], [4, 1], [1, 17], [3, 2], [1, 19], [1, 20]][e];
            if (a) return a;
          }
          let i = xp(e), r = 1, n = 1;
          for (let a of Object.keys(i)) {
            let s = parseInt(a);
            r = r * Math.pow(s, Math.floor(i[a] / t)), n = n * Math.pow(s, i[a] % t);
          }
          return [r, n];
        }
        function It(e, t) {
          if (e === 0) return t;
          if (t === 0 || e === t) return e;
          if (!Number.isInteger(e) || !Number.isInteger(t)) return NaN;
          for (; t !== 0; ) [e, t] = [t, e % t];
          return e < 0 ? -e : e;
        }
        function wa(e, t) {
          return e * t / It(e, t);
        }
        function qo(e) {
          if (!Number.isInteger(e) || e < 0) return NaN;
          if (e >= 170) return 1 / 0;
          let t = 1;
          for (let i = 2; i <= e; i++) t = t * i;
          return t;
        }
        function Ap(e) {
          if (!Number.isInteger(e) || e < 0) return NaN;
          if (e < 0) return NaN;
          if (e <= 1) return 1;
          let t = e;
          for (; e > 2; ) e -= 2, t *= e;
          return t;
        }
        function Do(e, t = Co) {
          return typeof e == "number" && Math.abs(e) <= t ? 0 : e;
        }
        function Ep(e, t, i = 0.1) {
          return (e(t - 4 * i) / 280 - 4 * e(t - 3 * i) / 105 + e(t - 2 * i) / 5 - 4 * e(t - i) / 5 + 4 * e(t + i) / 5 - e(t + 2 * i) / 5 + 4 * e(t + 3 * i) / 105 - e(t + 4 * i) / 280) / i;
        }
        function ji(e, t, i = 1) {
          if (i === 0) {
            let a = ji(e, t, -1), s = ji(e, t, 1);
            return a === void 0 || s === void 0 ? NaN : Math.abs(a - s) > 1e-5 ? NaN : (a + s) / 2;
          }
          let [r, n] = Eo(e, t, { step: i > 0 ? 1 : -1 });
          return r;
        }
        function* Po() {
          yield [0, 1];
          for (let e = 1; ; e++) for (let t = 0; t <= e; t++) {
            let i = e - t;
            i !== 0 && It(t, i) === 1 && (yield [t, i], yield [-t, i]);
          }
        }
        function* Mp() {
          yield [0, 1];
          for (let e = 1; ; e++) for (let t = 0; t <= e; t++) {
            let i = e - t;
            i !== 0 && It(t, i) === 1 && (yield [t, i]);
          }
        }
        function* Ip() {
          yield [0, 0];
          for (let e = 1; ; e++) for (let t = 0; t <= e; t++) {
            let i = e - t;
            if (i === 0 || It(t, i) !== 1) continue;
            let r = t / i;
            for (let n = 0; n <= e; n++) {
              let a = e - n;
              if (a === 0 || It(n, a) !== 1) continue;
              let s = n / a;
              yield [r, s], yield [-r, s], yield [r, -s], yield [-r, -s];
            }
          }
        }
        function* $p() {
          yield 0;
          for (let e = 1; ; e++) yield e, yield -e;
        }
        var pn = ["Error", "'missing'"];
        function Ui(e) {
          return !!(typeof e == "number" || hn(e) || typeof e == "string" && yi(e));
        }
        function hn(e) {
          return e !== null && typeof e == "object" && "num" in e;
        }
        function Lo(e) {
          return e !== null && typeof e == "object" && "sym" in e;
        }
        function Cp(e) {
          return e !== null && typeof e == "object" && "str" in e;
        }
        function qp(e) {
          return e !== null && typeof e == "object" && "dict" in e && typeof e.dict == "object" && !Array.isArray(e.dict) && e.dict !== null;
        }
        function xr(e) {
          return e !== null && typeof e == "object" && "fn" in e && Array.isArray(e.fn) && e.fn.length > 0 && typeof e.fn[0] == "string";
        }
        function ye(e) {
          return e == null ? null : typeof e == "object" && "str" in e ? e.str : typeof e != "string" ? null : e.length >= 2 && e.at(0) === "'" && e.at(-1) === "'" ? e.substring(1, e.length - 1) : yi(e) || Xt(e) ? null : e;
        }
        function zo(e) {
          if (e == null || ye(e) !== null) return null;
          let t = M(e);
          return t ? [t, ...B(e).map((i) => zo(i)).filter((i) => i !== null)] : e;
        }
        function M(e) {
          return Array.isArray(e) ? e[0] : e == null ? "" : xr(e) ? e.fn[0] : "";
        }
        function B(e) {
          return Array.isArray(e) ? e.slice(1) : e !== void 0 && xr(e) ? e.fn.slice(1) : [];
        }
        function N(e, t) {
          return Array.isArray(e) ? e[t] ?? null : e === null || !xr(e) ? null : e.fn[t] ?? null;
        }
        function Se(e) {
          return e == null ? 0 : Array.isArray(e) ? Math.max(0, e.length - 1) : xr(e) ? Math.max(0, e.fn.length - 1) : 0;
        }
        function Fo(e) {
          return e == null ? null : M(e) === "Hold" ? N(e, 1) : e;
        }
        function ee(e) {
          return typeof e == "string" && Xt(e) ? e.length >= 2 && e.at(0) === "`" && e.at(-1) === "`" ? e.slice(1, -1) : e : e == null ? null : Lo(e) ? e.sym : null;
        }
        function Ro(e) {
          let t = M(e);
          if (t === "KeyValuePair" || t === "Tuple" || t === "Pair") {
            let [i, r] = B(e), n = ye(i);
            return n ? [n, r ?? "Nothing"] : null;
          }
          return null;
        }
        function Oo(e) {
          if (e === null) return null;
          if (qp(e)) return e;
          let t = Ro(e);
          if (t) return { [t[0]]: t[1] };
          if (M(e) === "Dictionary") {
            let i = {}, r = B(e);
            for (let n = 1; n < Se(e); n++) {
              let a = Ro(r[n]);
              a && (i[a[0]] = a[1]);
            }
            return i;
          }
          return null;
        }
        function Vo(e) {
          return { dict: e };
        }
        function Dp(e) {
          if (e = e.toLowerCase().replace(/[nd]$/, "").replace(/[\u0009-\u000d\u0020\u00a0]/g, ""), e === "nan") return NaN;
          if (/^(infinity|\+infinity|oo|\+oo)$/i.test(e)) return 1 / 0;
          if (/^(-infinity|-oo)$/.test(e)) return -1 / 0;
          if (/\([0-9]+\)/.test(e)) {
            let [t, i, r, n] = e.match(/(.+)\(([0-9]+)\)(.*)$/) ?? [];
            e = i + r.repeat(Math.ceil(16 / r.length)) + (n ?? "");
          }
          return parseFloat(e);
        }
        function le(e) {
          return typeof e == "number" ? e : typeof e == "string" && yi(e) ? Dp(e) : e !== void 0 && hn(e) ? le(e.num) : null;
        }
        function Nr(e) {
          if (e == null) return null;
          if (ee(e) === "Half") return [1, 2];
          let t = M(e);
          if (!t) return null;
          let i = null, r = null;
          if (t === "Negate") {
            let n = Nr(B(e)[0]);
            if (n) return [-n[0], n[1]];
          }
          if (t === "Rational" || t === "Divide") {
            let [n, a] = B(e);
            i = le(n) ?? NaN, r = le(a) ?? NaN;
          }
          if (t === "Power") {
            let [n, a] = B(e), s = le(a);
            s === 1 ? (i = le(n), r = 1) : s === -1 && (i = 1, r = le(n));
          }
          if (t === "Multiply") {
            let [n, a] = B(e);
            if (M(a) === "Power") {
              let [s, o] = B(a);
              le(o) === -1 && (i = le(n), r = le(s));
            }
          }
          return i === null || r === null ? null : Number.isInteger(i) && Number.isInteger(r) ? [i, r] : null;
        }
        function ka(e, t) {
          let i = null;
          if (Array.isArray(e) && (i = e), xr(e) && (i = e.fn), i === null) return [];
          let r = 1, n = [];
          for (; r < i.length; ) n.push(t(i[r])), r += 1;
          return n;
        }
        function mn(e, t, i) {
          let r = M(t), n = M(i);
          return r === e && n === e ? [e, ...B(t), ...B(i)] : r === e ? [e, ...B(t), i] : n === e ? [e, t, ...B(i)] : [e, t, i];
        }
        function _r(e) {
          if (e == null) return null;
          let t = M(e);
          if (t === "Delimiter") {
            if (e = N(e, 1), e === null) return [];
            if (t = M(e), t !== "Sequence") return [e];
          }
          return t !== "Sequence" ? null : B(e);
        }
        function De(e) {
          return e == null || e === "Nothing" ? !0 : M(e) === "Sequence" && Se(e) === 0;
        }
        function ge(e) {
          return De(e) ? pn : e;
        }
        function Sa(e) {
          return e[0] === "Square" ? Sa(e.slice(1)) + 2 : e.reduce((t, i) => t + dn(i), 0);
        }
        function dn(e) {
          if (e === null) return 0;
          if (typeof e == "number" || typeof e == "string" || Ui(e) || Lo(e) || Cp(e)) return 1;
          if (Array.isArray(e)) return Sa(e);
          if ("fn" in e) return Sa(e.fn);
          let t = Oo(e);
          if (t) {
            let i = Object.keys(t);
            return 1 + i.length + i.reduce((r, n) => r + dn(t[n]), 0);
          }
          return 0;
        }
        function yi(e) {
          return /^(nan|oo|\+oo|-oo|infinity|\+infinity|-infinity)$/i.test(e) || /^[+-]?(0|[1-9][0-9]*)(\.[0-9]+)?(\([0-9]+\))?([eE][+-]?[0-9]+)?$/.test(e);
        }
        function Xt(e) {
          return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(e) || e.length >= 2 && e[0] === "`" && e[e.length - 1] === "`";
        }
        function Bo(e) {
          return e.length >= 2 && e[0] === "'" && e[e.length - 1] === "'" ? !0 : !yi(e) && !Xt(e);
        }
        function Pp(e) {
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
        var gn = 8205, Zo = [127462, 127487];
        function Go(e) {
          return e === gn || e === 65038 || e === 65039 || e >= 127995 && e <= 128e3 || e >= 129456 && e <= 129460 || e >= 917536 && e <= 917632;
        }
        function Lp(e) {
          return e >= Zo[0] && e <= Zo[1];
        }
        function zp(e) {
          if (/^[\u0020-\u00FF]*$/.test(e)) return e;
          let t = [], i = Pp(e), r = 0;
          for (; r < i.length; ) {
            let n = i[r++], a = i[r];
            if (a === gn) {
              let s = r - 1;
              for (r += 2; i[r] === gn; ) r += 2;
              t.push(String.fromCodePoint(...i.slice(s, 2 * r - s + 1)));
            } else if (Go(a)) {
              let s = r - 1;
              for (; Go(i[r]); ) r += i[r] === gn ? 2 : 1;
              t.push(String.fromCodePoint(...i.slice(s, 2 * r - s - 1)));
            } else Lp(n) ? (r += 1, t.push(String.fromCodePoint(...i.slice(r - 2, 2)))) : t.push(String.fromCodePoint(n));
          }
          return t;
        }
        var Fp = class {
          constructor(e) {
            b(this, "s");
            b(this, "pos");
            b(this, "obeyspaces", !1);
            e = e.replace(/[\u200E\u200F\u2066-\u2069\u202A-\u202E]/g, ""), e = e.replace(/\u2212/g, "-"), this.s = zp(e), this.pos = 0;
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
        function Rp(e, t) {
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
                  s = He((t == null ? void 0 : t[o]) ?? (t == null ? void 0 : t["?"]) ?? "\\placeholder{}", t), i = s[0];
                } else i = e.next(), s = i ? [i] : [];
                a = s.length === 0, !a && i === "\\endcsname" && (a = !0, s.shift()), a || (a = i === "<$>" || i === "<$$>" || i === "<{>" || i === "<}>" || !!i && i.length > 1 && i[0] === "\\"), a || (n += s.shift());
              } while (!a);
              n && r.push("\\" + n), r = r.concat(s);
            } else if (i !== "\\endcsname") if (i.length > 1 && i[0] === "#") {
              let n = i.slice(1);
              r = r.concat(He((t == null ? void 0 : t[n]) ?? (t == null ? void 0 : t["?"]) ?? "\\placeholder{}", t));
            } else r.push(i);
          }
          return r;
        }
        function He(e, t = []) {
          let i = e.toString().split(/\r?\n/), r = "", n = "";
          for (let o of i) {
            r += n, n = " ";
            let l = o.match(/((?:\\%)|[^%])*/);
            l !== null && (r += l[0]);
          }
          let a = new Fp(r), s = [];
          do
            s.push(...Rp(a, t));
          while (!a.end());
          return s;
        }
        function jo(e) {
          return He(e).length;
        }
        function V(e) {
          let t = "", i = "";
          for (let r of e) r != null && (typeof r == "string" && (/[a-zA-Z]/.test(r[0]) && (i += t), /\\[a-zA-Z]+\*?$/.test(r) ? t = " " : t = ""), i += r.toString());
          return i;
        }
        function yn(e, t, i) {
          return t.includes(e) && (t = `{${t}}`), /^[0-9]$/.test(i) ? `${t}${e}${i}` : `${t}${e}{${i}}`;
        }
        function ei(e) {
          let t = [];
          if (Array.isArray(e)) for (let i of e) Array.isArray(i) ? t = [...t, ...i] : t.push(i);
          else t = [e];
          return V(t.map((i) => ({ "<space>": " ", "<$$>": "$$", "<$>": "$", "<{>": "{", "<}>": "}" })[i] ?? i));
        }
        var fe = 245, vn = 260, qi = 270, Be = 275, $t = 390, vi = 600, Uo = 650, Wo = 700, Jo = 810;
        function Op(e) {
          return !("kind" in e) || e.kind === "expression";
        }
        function Vp(e) {
          return "kind" in e && e.kind === "symbol";
        }
        function bn(e) {
          return "kind" in e && e.kind === "matchfix";
        }
        function Ho(e) {
          return "kind" in e && e.kind === "infix";
        }
        function Ta(e) {
          return "kind" in e && e.kind === "prefix";
        }
        function Ko(e) {
          return "kind" in e && e.kind === "postfix";
        }
        function Bp(e) {
          return "kind" in e && e.kind === "environment";
        }
        var Zp = [{ name: "To", latexTrigger: ["\\to"], kind: "infix", precedence: 270 }, { latexTrigger: ["\\rightarrow"], kind: "infix", precedence: 270, parse: "To" }];
        function Gp(e, t) {
          return "normal";
        }
        function jp(e, t) {
          return "normal";
        }
        function Up(e, t) {
          return t > 2 ? "solidus" : "radical";
        }
        function Wp(e, t) {
          if (t > 3) return "inline-solidus";
          if (M(e) === "Divide") {
            let [i, r] = B(e), [n, a] = [dn(i), dn(r)];
            if (a <= 2 && n > 5) return "factor";
            if (n <= 2 && a > 5) return "reciprocal";
          }
          return "quotient";
        }
        function Jp(e, t) {
          return "boolean";
        }
        function Hp(e, t) {
          return "solidus";
        }
        function Kp(e, t) {
          return "compact";
        }
        function wr(e, t, i) {
          e.indexOf("#1") < 0 && e.indexOf("#2") < 0 && (e = `#1 ${e} #2`);
          let r = e.split(/(#\d+)/).filter((n) => n.trim() !== "").map((n) => n.trim());
          return V(r.map((n) => {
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
        function Qp(e) {
          if (M(e) !== "Multiply") return [[], []];
          let t = [], i = [];
          for (let r of B(e)) if (M(r) === "Power") {
            let n = N(r, 1), a = N(r, 2);
            if (M(a) === "Negate") {
              let s = N(a, 1);
              n && s && i.push(["Power", n, s]);
            } else {
              let s = le(a) ?? NaN;
              s === -1 ? n && i.push(n) : s < 0 ? n && i.push(["Power", n, -s]) : t.push(r);
            }
          } else if (M(r) === "Rational" && Se(r) === 2 || M(r) === "Divide") {
            let n = N(r, 1), a = N(r, 2);
            le(n) !== 1 && t.push(n), le(a) !== 1 && i.push(a);
          } else {
            let n = Nr(r);
            n !== null ? (n[0] !== 1 && t.push(n[0]), i.push(n[1])) : t.push(r);
          }
          return [t, i];
        }
        function Yp(e) {
          let t = e.parseOptionalGroup(), i = e.parseGroup() ?? e.parseToken();
          return De(i) ? t !== null ? ["Root", pn, ge(t)] : ["Sqrt", pn] : t !== null ? ["Root", i, t] : ["Sqrt", i];
        }
        function kr(e, t, i, r) {
          return i == null ? "\\sqrt{}" : (r = r ?? 2, t === "solidus" ? e.wrapShort(i) + "^{1/" + e.serialize(r) + "}" : t === "quotient" ? e.wrapShort(i) + "^{\\frac{1}{" + e.serialize(r) + "}}" : le(r) === 2 ? "\\sqrt{" + e.serialize(i) + "}" : "\\sqrt[" + e.serialize(r) + "]{" + e.serialize(i) + "}");
        }
        function Xp(e, t) {
          e.level -= 1;
          let i = M(t), r = "", n = N(t, 1);
          if (i === "Negate") r = "-" + e.wrap(n, Be + 1);
          else if (i === "Subtract") {
            r = e.wrap(n, Be);
            let a = N(t, 2);
            if (a !== null) {
              let s = e.wrap(a, Be);
              s[0] === "-" ? r += "+" + s.slice(1) : s[0] === "+" ? r += "-" + s.slice(1) : r = r + "-" + s;
            }
          } else if (i === "Add") {
            if (e.options.prettify && Se(t) === 2 && e.options.invisiblePlus !== "+") {
              let [o, l] = [N(t, 1), N(t, 2)], [u, f] = [o, l], h = le(u), m = Nr(f);
              if ((h === null || m === null) && ([u, f] = [l, o], h = le(u), m = Nr(f)), h !== null && m !== null && isFinite(h) && Number.isInteger(h) && h >= 0 && h <= 1e3 && isFinite(m[0]) && isFinite(m[1]) && m[0] > 0 && m[0] <= 100 && m[1] <= 100) return r = wr(e.options.invisiblePlus, e.serialize(u), e.serialize(f)), e.level += 1, r;
            }
            if (e.options.prettify && Se(t) === 2) {
              let [o, l] = Sr(n), [u, f] = Sr(N(t, 2));
              if (l < 0 && f > 0) return r = e.wrap(u, Be) + "-" + e.wrap(o, Be), e.level += 1, r;
            }
            r = e.serialize(n);
            let a = Se(t) + 1, s = B(t);
            for (let o = 2; o < a; o++) if (n = s[o - 1], e.options.prettify) {
              let [l, u] = Sr(n), f = e.wrap(l, Be);
              u > 0 ? f.startsWith("+") || f.startsWith("-") ? r += f : r += "+" + f : f.startsWith("+") ? r += "-" + f.slice(1) : f.startsWith("-") ? r += "+" + f.slice(1) : r += "-" + f;
            } else {
              let l = e.wrap(n, Be);
              l[0] === "-" || l[0] === "+" ? r += l : r += "+" + l;
            }
          }
          return e.level += 1, r;
        }
        function Qo(e, t) {
          if (t === null) return "";
          e.level -= 1;
          let i = "";
          if (e.options.prettify === !0) {
            let [l, u] = Qp(t);
            u.length > 0 && (u.length === 1 && u[0] === 1 ? l.length === 0 ? i = "1" : l.length === 1 ? i = e.serialize(l[0]) : i = Qo(e, ["Multiply", ...l]) : i = e.serialize(["Divide", l.length === 1 ? l[0] : ["Multiply", ...l], u.length === 1 ? u[0] : ["Multiply", ...u]]));
          }
          if (i) return e.level += 1, i;
          let r = !1, n = null, a = Se(t) + 1, s = B(t);
          e.options.prettify === !0 && s.length === 2 && Ui(s[1]) && !Ui(s[0]) && (s = [s[1], s[0]]);
          let o = !1;
          for (let l = 1; l < a; l++) {
            if (n = s[l - 1], n === null) continue;
            let u;
            if (Ui(n)) {
              u = e.serialize(n), u === "-1" && !i ? (i = "", r = !r) : (u[0] === "-" && (u = u.slice(1), r = !r), i ? i = wr(e.options.multiply, i, u) : i = u), o = !0;
              continue;
            }
            if (M(n) === "Power") {
              let f = Nr(N(n, 2));
              if (f != null) {
                let [h, m] = f;
                if (h === 1 && m !== null) {
                  i += kr(e, e.rootStyle(n, e.level), N(n, 1), m), o = !1;
                  continue;
                }
              }
            }
            if (M(n) === "Power" && !isNaN(le(N(n, 1)) ?? NaN)) {
              u = e.serialize(n), i ? i = wr(e.options.multiply, i, u) : i = u, o = !0;
              continue;
            }
            if (M(n) === "Negate" && (n = N(n, 1), r = !r), u = e.wrap(n, $t), !i) i = u;
            else {
              let f = M(n);
              o && (f === "Divide" || f === "Rational") ? i = wr(e.options.multiply, i, u) : e.options.invisibleMultiply ? i = wr(e.options.invisibleMultiply, i, u) : i = V([i, u]);
            }
            o = !1;
          }
          return e.level += 1, r ? "-" + i : i;
        }
        function eh(e) {
          let t = e.parseGroup(), i = null;
          if (t === null ? (t = e.parseToken(), i = e.parseToken()) : i = e.parseGroup(), t = ge(t), i = ge(i), M(t) === "PartialDerivative" && (M(i) === "PartialDerivative" || M(i) === "Multiply" && M(N(i, 1)) === "PartialDerivative")) {
            let r = N(t, 3) ?? null, n = N(t, 1);
            n == null && (n = ge(e.parseExpression()));
            let a = [];
            if (M(i) === "Multiply") {
              for (let s of B(i)) if (M(s) === "PartialDerivative") {
                let o = N(s, 2);
                o && a.push(o);
              }
            } else {
              let s = N(i, 2);
              s && a.push(s);
            }
            return a.length > 1 && (a = ["List", ...a]), ["PartialDerivative", n, ...a, r === null ? 1 : r];
          }
          return ["Divide", t, i];
        }
        function Yo(e, t) {
          if (t === null) return "";
          let i = ge(N(t, 1)), r = ge(N(t, 2)), n = e.options.prettify ? e.fractionStyle(t, e.level) : "quotient";
          if (n === "inline-solidus" || n === "nice-solidus") {
            let l = e.wrapShort(i), u = e.wrapShort(r);
            return n === "inline-solidus" ? `${l}/${u}` : `{}^{${l}}\\!\\!/\\!{}_{${u}}`;
          } else {
            if (n === "reciprocal") return le(i) === 1 ? e.wrap(r) + "^{-1}" : e.wrap(i) + e.wrap(r) + "^{-1}";
            if (n === "factor") return le(r) === 1 ? e.wrap(i) : "\\frac{1}{" + e.serialize(r) + "}" + e.wrapString(e.serialize(i), e.groupStyle(t, 1));
          }
          let a = "\\frac";
          n === "block-quotient" ? a = "\\dfrac" : n === "inline-quotient" && (a = "\\tfrac");
          let s = e.serialize(i), o = e.serialize(r);
          return `${a}{${s}}{${o}}`;
        }
        function Aa(e, t) {
          if (!t) return "";
          let i = M(t), r = ge(N(t, 1));
          if (i === "Sqrt") return kr(e, e.rootStyle(t, e.level - 1), r, 2);
          let n = ge(N(t, 2));
          if (i === "Root") return kr(e, e.rootStyle(t, e.level - 1), r, n);
          if (e.options.prettify) {
            let a = le(n) ?? 1;
            if (a === -1) return e.serialize(["Divide", "1", r]);
            if (a < 0) return e.serialize(["Divide", "1", ["Power", r, -a]]);
            if (M(n) === "Divide" || M(n) === "Rational") {
              if (le(N(n, 1)) === 1) {
                let s = e.rootStyle(t, e.level);
                return kr(e, s, r, N(n, 2));
              }
              if (le(N(n, 2)) === 2) return `${e.serialize(["Sqrt", r])}^{${e.serialize(N(n, 1))}}`;
            } else if (M(n) === "Power" && le(N(n, 2)) === -1) {
              let s = e.rootStyle(t, e.level);
              return kr(e, s, r, N(n, 1));
            }
          }
          if (M(r) === "Power") {
            let a = N(r, 1), s = N(r, 2);
            return `
      ${e.wrapShort(a)}^{${yn("^", e.wrapShort(s), e.serialize(n))}}`;
          }
          return yn("^", e.wrapShort(r), e.serialize(n));
        }
        var th = [{ name: "CatalanConstant", symbolTrigger: "G" }, { name: "GoldenRatio", latexTrigger: "\\varphi" }, { name: "EulerGamma", latexTrigger: "\\gamma" }, { name: "Degrees", latexTrigger: ["\\degree"], kind: "postfix", precedence: 880, parse: (e, t) => ["Degrees", t], serialize: (e, t) => V([e.serialize(N(t, 1)), "\\degree"]) }, { latexTrigger: ["\\degree"], kind: "postfix", precedence: 880, parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["^", "<{>", "\\circ", "<}>"], kind: "postfix", parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["^", "\\circ"], kind: "postfix", parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["°"], kind: "postfix", precedence: 880, parse: (e, t) => ["Degrees", t] }, { latexTrigger: ["\\ang"], parse: (e) => {
          let t = e.parseGroup();
          return t === null ? ["Degrees"] : ["Degrees", t];
        } }, { latexTrigger: ["\\infty"], parse: "PositiveInfinity" }, { name: "PositiveInfinity", serialize: (e) => e.options.positiveInfinity }, { name: "NegativeInfinity", serialize: (e) => e.options.negativeInfinity }, { name: "ComplexInfinity", latexTrigger: ["\\tilde", "\\infty"], serialize: "\\tilde\\infty" }, { latexTrigger: ["\\tilde", "<{>", "\\infty", "<}>"], parse: "ComplexInfinity" }, { name: "Pi", kind: "symbol", latexTrigger: ["\\pi"] }, { latexTrigger: ["π"], parse: "Pi" }, { name: "ExponentialE", latexTrigger: ["\\exponentialE"], parse: "ExponentialE", serialize: "\\exponentialE" }, { latexTrigger: "\\operatorname{e}", parse: "ExponentialE" }, { latexTrigger: "\\mathrm{e}", parse: "ExponentialE" }, { kind: "function", symbolTrigger: "exp", parse: "Exp" }, { latexTrigger: "\\exp", parse: "Exp" }, { name: "ImaginaryUnit", latexTrigger: ["\\imaginaryI"] }, { latexTrigger: "\\operatorname{i}", parse: "ImaginaryUnit" }, { latexTrigger: "\\mathrm{i}", parse: "ImaginaryUnit" }, { name: "Abs", kind: "matchfix", openTrigger: "|", closeTrigger: "|", parse: (e, t) => De(t) ? null : ["Abs", t] }, { kind: "matchfix", openTrigger: ["\\vert"], closeTrigger: ["\\vert"], parse: (e, t) => De(t) ? null : ["Abs", t] }, { symbolTrigger: "abs", kind: "function", parse: "Abs" }, { name: "Add", latexTrigger: ["+"], kind: "infix", associativity: "any", precedence: Be, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: Be });
          return r === null ? null : mn("Add", t, r);
        }, serialize: Xp }, { kind: "prefix", latexTrigger: ["+"], precedence: Be, parse: (e, t) => e.parseExpression({ ...t, minPrec: 400 }) }, { name: "Ceil", kind: "matchfix", openTrigger: "\\lceil", closeTrigger: "\\rceil", parse: (e, t) => De(t) ? null : ["Ceil", t] }, { kind: "matchfix", openTrigger: ["⌈"], closeTrigger: ["⌉"], parse: (e, t) => De(t) ? null : ["Ceil", t] }, { symbolTrigger: "ceil", kind: "function", parse: "Ceil" }, { name: "Chop", symbolTrigger: "chop", kind: "function", parse: "Chop" }, { name: "Complex", precedence: Be - 1, serialize: (e, t) => {
          let i = e.serialize(N(t, 1)), r = le(N(t, 2));
          if (r === 0) return i;
          let n = r === 1 ? "\\imaginaryI" : r === -1 ? "-\\imaginaryI" : V([e.serialize(N(t, 2)), "\\imaginaryI"]);
          return le(N(t, 1)) === 0 ? n : r !== null && r < 0 ? V([i, n]) : V([i, "+", n]);
        } }, { name: "Divide", latexTrigger: "\\frac", precedence: vi, parse: eh, serialize: Yo }, { kind: "infix", latexTrigger: "\\over", associativity: "none", precedence: vi, parse: "Divide" }, { latexTrigger: ["\\/"], kind: "infix", associativity: "left", precedence: vi, parse: "Divide" }, { latexTrigger: ["/"], kind: "infix", associativity: "left", precedence: vi, parse: "Divide" }, { latexTrigger: ["\\div"], kind: "infix", associativity: "left", precedence: vi, parse: "Divide" }, { name: "Exp", serialize: (e, t) => {
          let i = N(t, 1);
          return ee(i) || le(i) !== null ? V(["\\exponentialE^{", e.serialize(i), "}"]) : V(["\\exp", e.wrap(ge(i))]);
        } }, { name: "Factorial", latexTrigger: ["!"], kind: "postfix", precedence: Jo }, { name: "Factorial2", latexTrigger: ["!", "!"], kind: "postfix", precedence: Jo }, { name: "Floor", kind: "matchfix", openTrigger: "\\lfloor", closeTrigger: "\\rfloor", parse: (e, t) => De(t) ? null : ["Floor", t] }, { kind: "matchfix", openTrigger: ["⌊"], closeTrigger: ["⌋"], parse: (e, t) => De(t) ? null : ["Floor", t] }, { symbolTrigger: "floor", kind: "function", parse: "Floor" }, { latexTrigger: ["\\Gamma"], parse: "Gamma" }, { name: "GCD", latexTrigger: ["\\gcd"] }, { symbolTrigger: "gcd", kind: "function", parse: "GCD" }, { symbolTrigger: "GCD", kind: "function", parse: "GCD" }, { name: "Half", serialize: "\\frac12" }, { name: "Lg", latexTrigger: ["\\lg"], serialize: (e, t) => "\\log_{10}" + e.wrapArguments(t), parse: (e) => {
          let t = e.parseArguments("implicit");
          return t === null ? "Lg" : ["Log", ...t, 10];
        } }, { name: "Lb", latexTrigger: "\\lb", parse: (e) => {
          let t = e.parseArguments("implicit");
          return t === null ? "Log" : ["Log", t[0], 2];
        } }, { name: "Ln", latexTrigger: ["\\ln"], parse: (e) => tl("Ln", e), serialize: (e, t) => "\\ln" + e.wrapArguments(t) }, { name: "Log", latexTrigger: ["\\log"], parse: (e) => tl("Log", e), serialize: (e, t) => {
          let [i, r] = B(t);
          return r ? V(["\\log_{", e.serialize(r), "}", e.wrap(i)]) : "\\log" + e.wrapArguments(t);
        } }, { name: "LCM", symbolTrigger: "lcm", kind: "function" }, { symbolTrigger: "LCM", kind: "function", parse: "LCM" }, { symbolTrigger: "max", kind: "function", parse: "Max" }, { symbolTrigger: "min", kind: "function", parse: "Min" }, { name: "Max", latexTrigger: "\\max", kind: "function" }, { name: "Min", latexTrigger: "\\min", kind: "function" }, { name: "Supremum", latexTrigger: "\\sup", kind: "function" }, { name: "Infimum", latexTrigger: "\\inf", kind: "function" }, { name: "Limit", latexTrigger: "\\lim", kind: "expression", parse: (e) => {
          if (!e.match("_")) return null;
          let t = e.parseGroup();
          if (M(t) !== "To") return null;
          let i = e.parseArguments("implicit");
          return i ? ["Limit", ["Function", i[0], N(t, 1)], N(t, 2)] : null;
        }, serialize: (e, t) => {
          let i = N(t, 1), r = N(i, 2), n = N(t, 2);
          return V(["\\lim_{", e.serialize(r), "\\to", e.serialize(n), "}", e.serialize(N(i, 1))]);
        } }, { name: "MinusPlus", latexTrigger: ["\\mp"], kind: "infix", associativity: "any", precedence: qi }, { name: "Multiply", latexTrigger: ["\\times"], kind: "infix", associativity: "any", precedence: $t, serialize: Qo }, { latexTrigger: ["\\cdot"], kind: "infix", associativity: "any", precedence: $t, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: $t + 2 });
          return r === null ? null : mn("Multiply", t, r);
        } }, { latexTrigger: ["*"], kind: "infix", associativity: "any", precedence: $t, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: $t + 2 });
          return r === null ? ["Multiply", t, pn] : mn("Multiply", t, r);
        } }, { name: "Mod", latexTrigger: "\\bmod", kind: "infix", precedence: vi, serialize: (e, t) => {
          if (Se(t) !== 2) return "";
          let i = e.serialize(N(t, 1)), r = e.serialize(N(t, 2));
          return V([i, "\\bmod", r]);
        } }, { latexTrigger: "\\mod", kind: "infix", precedence: vi, parse: "Mod" }, { latexTrigger: "\\pmod", kind: "prefix", precedence: fe, parse: (e) => {
          let t = e.parseGroup() ?? e.parseToken();
          return ["Mod", ge(t)];
        } }, { name: "Congruent", serialize: (e, t) => {
          let i = e.serialize(N(t, 1)), r = e.serialize(N(t, 2));
          if (N(t, 3) === null) return V([i, "\\equiv", r]);
          let n = e.serialize(N(t, 3));
          return V([i, "\\equiv", r, "\\pmod{", n, "}"]);
        } }, { name: "Negate", latexTrigger: ["-"], kind: "prefix", precedence: Wo + 1, parse: (e, t) => {
          e.skipSpace();
          let i = e.parseExpression({ ...t, minPrec: Wo + 3 });
          return i === null ? null : ["Negate", i];
        } }, { kind: "matchfix", openTrigger: "||", closeTrigger: "||", parse: (e, t) => De(t) ? null : ["Norm", t] }, { name: "Norm", kind: "matchfix", openTrigger: ["\\left", "\\Vert"], closeTrigger: ["\\right", "\\Vert"], parse: (e, t) => De(t) ? null : ["Norm", t] }, { name: "PlusMinus", latexTrigger: ["\\pm"], kind: "infix", associativity: "any", precedence: qi, serialize: (e, t) => {
          let i = N(t, 1);
          if (i === null) return "\\pm";
          if (Se(t) === 1) return V(["\\pm", e.serialize(i)]);
          let r = N(t, 2);
          return V([e.serialize(i), "\\pm", e.serialize(r)]);
        } }, { latexTrigger: ["\\pm"], kind: "prefix", precedence: qi, parse: (e, t) => {
          let i = e.parseExpression({ ...t, minPrec: 400 });
          return ["PlusMinus", 0, ge(i)];
        } }, { latexTrigger: ["\\plusmn"], kind: "infix", associativity: "any", precedence: qi, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: 400 });
          return ["PlusMinus", t, ge(r)];
        } }, { latexTrigger: ["\\plusmn"], kind: "prefix", precedence: qi, parse: (e, t) => {
          let i = e.parseExpression({ ...t, minPrec: 400 });
          return ["PlusMinus", ge(i)];
        } }, { name: "Power", latexTrigger: ["^"], kind: "infix", serialize: Aa }, { latexTrigger: "\\prod", precedence: $t, name: "Product", parse: Xo("Product", "Multiply", $t), serialize: el("\\prod") }, { name: "Rational", precedence: vi, serialize: (e, t) => t && Se(t) === 1 ? "\\operatorname{Rational}" + e.wrapArguments(t) : Yo(e, t) }, { name: "Reduce", serialize: (e, t) => {
          let i = N(t, 1);
          if (!i) return "";
          let r = N(t, 2);
          return ee(r) === "Add" ? `\\sum ${e.serialize(i)}` : ee(r) === "Multiply" ? `\\prod ${e.serialize(i)}` : `\\operatorname{Reduce}\\left(${e.serialize(i)}, ${e.serialize(N(t, 2))}\\right)`;
        } }, { name: "Root", serialize: Aa }, { name: "Round", symbolTrigger: "round", kind: "function" }, { name: "Square", precedence: 720, serialize: (e, t) => e.wrapShort(N(t, 1)) + "^2" }, { latexTrigger: ["\\sum"], precedence: Be, name: "Sum", parse: Xo("Sum", "Add", $t), serialize: el("\\sum") }, { name: "Sign", symbolTrigger: "sgn", kind: "function" }, { name: "Sqrt", latexTrigger: ["\\sqrt"], parse: Yp, serialize: Aa }, { name: "Subtract", latexTrigger: ["-"], kind: "infix", associativity: "left", precedence: Be + 2, parse: (e, t, i) => {
          e.index -= 1;
          let r = e.parseExpression({ ...i, minPrec: Be + 3 });
          return r === null ? null : ["Add", t, r];
        }, serialize: (e, t) => {
          let i = e.wrap(N(t, 1), Be + 2), r = e.wrap(N(t, 2), Be + 3);
          return V([i, "-", r]);
        } }];
        function ih(e, t) {
          if (e !== null) {
            if (ee(e)) return { index: ee(e) ?? "Nothing", upper: t };
            if (M(e) === "GreaterEqual") {
              let i = ee(N(e, 1)) ?? "Nothing", r = N(e, 2) ?? 1;
              return { index: i, lower: r, upper: t };
            }
            if (M(e) === "Equal") {
              let i = ee(N(e, 1)) ?? "Nothing", r = N(e, 2);
              if (M(r) === "Range") {
                let n = N(r, 1) ?? 1, a = N(r, 2) ?? void 0;
                return { index: i, lower: n, upper: a };
              }
              return { index: i, lower: r ?? 1, upper: t };
            }
          }
        }
        function rh(e, t) {
          De(e) && (e = null), De(t) && (t = null);
          let i = e === null ? [] : _r(e) ?? [e], r = t === null ? [] : _r(t) ?? [t];
          return i.map((n, a) => ih(n, r[a])).filter((n) => n !== void 0);
        }
        function Xo(e, t, i) {
          return (r) => {
            r.skipSpace();
            let n = null, a = null;
            for (; !(a && n) && (r.peek === "_" || r.peek === "^"); ) r.match("_") ? a = r.parseGroup() ?? r.parseToken() : r.match("^") && (n = r.parseGroup() ?? r.parseToken()), r.skipSpace();
            if (!n && !a) {
              let u = r.parseExpression({ minPrec: i });
              if (u) return ["Reduce", u, t];
            }
            let s = rh(a, n);
            r.pushSymbolTable();
            for (let u of s) r.addSymbol(u.index, "symbol");
            let o = r.parseExpression({ minPrec: i });
            if (r.popSymbolTable(), o === null) return [e];
            let l = [];
            for (let u of s) {
              let f = u.lower, h = u.upper, m = u.index ?? "Nothing";
              h != null ? l.push(["Tuple", m, f ?? 1, h]) : f != null ? l.push(["Tuple", m, f]) : l.push(["Tuple", m]);
            }
            return [e, o, ...l];
          };
        }
        function el(e) {
          return (t, i) => {
            if (!N(i, 1)) return e;
            let r = N(i, 2), n = M(r);
            n !== "Tuple" && n !== "Triple" && n !== "Pair" && n !== "Single" && (r = null);
            let a = N(r, 1);
            a !== null && M(a) === "Hold" && (a = N(a, 1));
            let s = N(i, 1);
            if (r != null) return N(i, 2) !== null ? V([e, t.serialize(s)]) : V([e, "_{", t.serialize(N(i, 2)), "}", t.serialize(s)]);
            let o = N(r, 2), l = [];
            a && ee(a) !== "Nothing" && o ? l = [t.serialize(a), "=", t.serialize(o)] : a && ee(a) !== "Nothing" ? l = [t.serialize(a)] : o !== null && (l = [t.serialize(o)]), l.length > 0 && (l = ["_{", ...l, "}"]);
            let u = [];
            return N(r, 3) !== null && (u = ["^{", t.serialize(N(r, 3)), "}"]), V([e, ...u, ...l, t.serialize(s)]);
          };
        }
        function tl(e, t) {
          let i = null;
          t.match("_") && (i = t.parseGroup() ?? t.parseToken());
          let r = t.parseArguments("implicit");
          return r === null && i === null ? [e] : r === null ? [e, i] : i === null ? [e, ...r] : i === 10 ? ["Log", r[0]] : i === 2 ? ["Lb", ...r] : ["Log", r[0], i];
        }
        function Sr(e) {
          let t = 1, i = e;
          do {
            e = i;
            let r = M(e);
            if (r === "Negate") t *= -1, i = N(e, 1);
            else if (r === "Multiply") {
              let [n, a] = Sr(N(e, 1));
              a < 0 && (t *= -1, n === 1 ? i = ["Multiply", ...B(e).slice(1)] : i = ["Multiply", n, ...B(e).slice(1)]);
            } else if (r === "Divide" || r === "Rational") {
              let [n, a] = Sr(N(e, 1));
              a < 0 && (t *= -1, i = [r, n, N(e, 2)]);
            } else {
              let n = le(e);
              n !== null && n < 0 && (t *= -1, i = -n);
            }
          } while (i !== e);
          return [e, t];
        }
        var xn = [{ latexTrigger: ["\\not", "<"], kind: "infix", associativity: "any", precedence: 246, parse: "NotLess" }, { name: "NotLess", latexTrigger: ["\\nless"], kind: "infix", associativity: "any", precedence: 246 }, { latexTrigger: ["<"], kind: "infix", associativity: "any", precedence: 245, parse: "Less" }, { name: "Less", latexTrigger: ["\\lt"], kind: "infix", associativity: "any", precedence: 245 }, { latexTrigger: ["<", "="], kind: "infix", associativity: "any", precedence: 241, parse: "LessEqual" }, { name: "LessEqual", latexTrigger: ["\\le"], kind: "infix", associativity: "any", precedence: 241 }, { latexTrigger: ["\\leq"], kind: "infix", associativity: "any", precedence: 241, parse: "LessEqual" }, { latexTrigger: ["\\leqslant"], kind: "infix", associativity: "any", precedence: fe + 5, parse: "LessEqual" }, { name: "LessNotEqual", latexTrigger: ["\\lneqq"], kind: "infix", associativity: "any", precedence: fe }, { name: "NotLessNotEqual", latexTrigger: ["\\nleqq"], kind: "infix", associativity: "any", precedence: fe }, { name: "LessOverEqual", latexTrigger: ["\\leqq"], kind: "infix", associativity: "any", precedence: fe + 5 }, { name: "GreaterOverEqual", latexTrigger: ["\\geqq"], kind: "infix", associativity: "any", precedence: fe + 5, parse: "GreaterEqual" }, { name: "Equal", latexTrigger: ["="], kind: "infix", associativity: "right", precedence: fe }, { latexTrigger: ["*", "="], kind: "infix", associativity: "right", precedence: fe, parse: "StarEqual" }, { name: "StarEqual", latexTrigger: ["\\star", "="], kind: "infix", associativity: "right", precedence: fe }, { name: "PlusEqual", latexTrigger: ["+", "="], kind: "infix", associativity: "right", precedence: fe }, { name: "MinusEqual", latexTrigger: ["-", "="], kind: "infix", associativity: "right", precedence: fe }, { name: "SlashEqual", latexTrigger: ["/", "="], kind: "infix", associativity: "right", precedence: fe }, { name: "EqualEqual", latexTrigger: ["=", "="], kind: "infix", associativity: "right", precedence: fe }, { name: "EqualEqualEqual", latexTrigger: ["=", "=", "="], kind: "infix", associativity: "right", precedence: fe + 5 }, { name: "TildeFullEqual", latexTrigger: ["\\cong"], kind: "infix", associativity: "right", precedence: fe }, { name: "NotTildeFullEqual", latexTrigger: ["\\ncong"], kind: "infix", associativity: "right", precedence: fe }, { name: "Approx", latexTrigger: ["\\approx"], kind: "infix", associativity: "right", precedence: 247 }, { name: "NotApprox", latexTrigger: ["\\not", "\\approx"], kind: "infix", associativity: "right", precedence: 247 }, { name: "ApproxEqual", latexTrigger: ["\\approxeq"], kind: "infix", associativity: "right", precedence: fe }, { name: "NotApproxEqual", latexTrigger: ["\\not", "\\approxeq"], kind: "infix", associativity: "right", precedence: 250 }, { name: "NotEqual", latexTrigger: ["\\ne"], kind: "infix", associativity: "right", precedence: 255 }, { name: "Unequal", latexTrigger: ["!", "="], kind: "infix", associativity: "right", precedence: fe }, { name: "GreaterEqual", latexTrigger: ["\\ge"], kind: "infix", associativity: "right", precedence: 242 }, { latexTrigger: ["\\geq"], kind: "infix", associativity: "right", precedence: 242, parse: "GreaterEqual" }, { latexTrigger: [">", "="], kind: "infix", associativity: "right", precedence: 243, parse: "GreaterEqual" }, { latexTrigger: ["\\geqslant"], kind: "infix", associativity: "right", precedence: fe + 5, parse: "GreaterEqual" }, { name: "GreaterNotEqual", latexTrigger: ["\\gneqq"], kind: "infix", associativity: "right", precedence: fe }, { name: "NotGreaterNotEqual", latexTrigger: ["\\ngeqq"], kind: "infix", associativity: "right", precedence: fe }, { latexTrigger: [">"], kind: "infix", associativity: "right", precedence: 245, parse: "Greater" }, { name: "Greater", latexTrigger: ["\\gt"], kind: "infix", associativity: "right", precedence: 245 }, { name: "NotGreater", latexTrigger: ["\\ngtr"], kind: "infix", associativity: "right", precedence: 244 }, { latexTrigger: ["\\not", ">"], kind: "infix", associativity: "right", precedence: 244, parse: "NotGreater" }, { name: "RingEqual", latexTrigger: ["\\circeq"], kind: "infix", associativity: "right", precedence: fe }, { name: "TriangleEqual", latexTrigger: ["\\triangleq"], kind: "infix", associativity: "right", precedence: fe }, { name: "DotEqual", latexTrigger: ["\\doteq"], kind: "infix", associativity: "right", precedence: fe + 5 }, { name: "DotEqualDot", latexTrigger: ["\\doteqdot"], kind: "infix", associativity: "right", precedence: fe + 5 }, { name: "FallingDotEqual", latexTrigger: ["\\fallingdotseq"], kind: "infix", associativity: "right", precedence: fe + 5 }, { name: "RisingDotEqual", latexTrigger: ["\\fallingdotseq"], kind: "infix", associativity: "right", precedence: fe + 5 }, { name: "QuestionEqual", latexTrigger: ["\\questeq"], kind: "infix", associativity: "right", precedence: fe }, { name: "MuchLess", latexTrigger: ["\\ll"], kind: "infix", associativity: "right", precedence: fe }, { name: "MuchGreater", latexTrigger: ["\\gg"], kind: "infix", associativity: "right", precedence: fe }, { name: "Precedes", latexTrigger: ["\\prec"], kind: "infix", associativity: "right", precedence: fe }, { name: "Succeeds", latexTrigger: ["\\succ"], kind: "infix", associativity: "right", precedence: fe }, { name: "PrecedesEqual", latexTrigger: ["\\preccurlyeq"], kind: "infix", associativity: "right", precedence: fe }, { name: "SucceedsEqual", latexTrigger: ["\\curlyeqprec"], kind: "infix", associativity: "right", precedence: fe }, { name: "NotPrecedes", latexTrigger: ["\\nprec"], kind: "infix", associativity: "right", precedence: fe }, { name: "NotSucceeds", latexTrigger: ["\\nsucc"], kind: "infix", associativity: "right", precedence: fe }, { name: "Between", latexTrigger: ["\\between"], kind: "infix", associativity: "right", precedence: fe + 5 }];
        function Ea(e) {
          return typeof e == "string" ? e.startsWith("$") && e.endsWith("$") : !1;
        }
        function Tr(e) {
          if (typeof e == "number") return e.toString();
          if (typeof e == "string") {
            let t = e.trim();
            if (t.startsWith("$$") && t.endsWith("$$")) return t.slice(2, -2);
            if (t.startsWith("$") && t.endsWith("$")) return t.slice(1, -1);
          }
          return Array.isArray(e) ? Tr(V(e)) : null;
        }
        function Di(e) {
          return typeof e != "string" ? !1 : xn.some((t) => t.name === e);
        }
        function Wi(e) {
          return typeof e != "string" ? !1 : ["Less", "LessEqual", "Greater", "GreaterEqual"].includes(e);
        }
        function Nn(e) {
          return typeof e != "string" ? !1 : ["Equal", "NotEqual"].includes(e);
        }
        function Ma(e, t, i, r, n) {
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
        function Gt(e = "") {
          return (t, i) => {
            if (!i) return "";
            let r = B(i);
            if (r.length === 0) return "";
            if (r.length === 1) return t.serialize(r[0]);
            e = { "&": "\\&", ":": "\\colon", "|": "\\mvert", "-": "-", "·": "\\cdot", "‒": "-", "–": "--", "—": "---", "―": "-", "•": "\\bullet", "…": "\\ldots" }[e] ?? e;
            let n = r.reduce((a, s) => (a.push(t.serialize(s), e), a), []);
            return n.pop(), V(n);
          };
        }
        var nh = [{ latexTrigger: ["\\placeholder"], kind: "symbol", parse: (e) => {
          for (; e.match("<space>"); ) ;
          if (e.match("[")) for (; !e.match("]") && !e.atBoundary; ) e.nextToken();
          for (; e.match("<space>"); ) ;
          if (e.match("<{>")) for (; !e.match("<}>") && !e.atBoundary; ) e.nextToken();
          return "Nothing";
        } }, { name: "ContinuationPlaceholder", latexTrigger: ["\\dots"] }, { latexTrigger: ["\\ldots"], parse: "ContinuationPlaceholder" }, { latexTrigger: [".", ".", "."], parse: "ContinuationPlaceholder" }, { name: "Function", latexTrigger: ["\\mapsto"], kind: "infix", precedence: qi, parse: (e, t) => {
          let i = [];
          if (M(t) === "Delimiter" && (t = N(t, 1) ?? "Nothing"), M(t) === "Sequence") for (let n of B(t)) {
            if (!ee(n)) return null;
            i.push(ee(n));
          }
          else {
            if (!ee(t)) return null;
            i = [ee(t)];
          }
          let r = e.parseExpression({ minPrec: qi }) ?? "Nothing";
          return M(r) === "Delimiter" && (r = N(r, 1) ?? "Nothing"), M(r) === "Sequence" && (r = ["Block", ...B(r)]), ["Function", r, ...i];
        }, serialize: (e, t) => {
          var r;
          let i = B(t);
          return i.length < 1 ? "()\\mapsto()" : i.length === 1 ? V(["()", "\\mapsto", e.serialize(N(t, 1))]) : i.length === 2 ? V([e.serialize(N(t, 2)), "\\mapsto", e.serialize(N(t, 1))]) : V([e.wrapString((r = B(t)) == null ? void 0 : r.slice(1).map((n) => e.serialize(n)).join(", "), "normal"), "\\mapsto", e.serialize(N(t, 1))]);
        } }, { name: "Apply", kind: "function", symbolTrigger: "apply", serialize: (e, t) => {
          let i = N(t, 1), r = M(i);
          if (r === "InverseFunction" || r === "Derivative") {
            let s = e.options.applyFunctionStyle(t, e.level), o = B(t).slice(1);
            return e.serializeFunction(i, e.dictionary.ids.get(r)) + e.wrapString(o.map((l) => e.serialize(l)).join(", "), s);
          }
          let n = N(t, 2);
          if (typeof i == "string" || !n) {
            let s = B(t).slice(1);
            return e.serialize(s);
          }
          if (Se(t) === 2) return V([e.wrap(i, 20), "\\lhd", e.wrap(n, 20)]);
          let a = e.options.applyFunctionStyle(t, e.level);
          return V(["\\operatorname{apply}", e.wrapString(e.serialize(r) + ", " + e.serialize(["List", ...B(t)]), a)]);
        } }, { latexTrigger: "\\lhd", kind: "infix", precedence: 20, parse: "Apply" }, { latexTrigger: "\\rhd", kind: "infix", precedence: 20, parse: (e, t) => ["Apply", e.parseExpression({ minPrec: 21 }) ?? "Nothing", t] }, { name: "EvaluateAt", openTrigger: ".", closeTrigger: "|", kind: "matchfix", serialize: (e, t) => {
          let i = N(t, 1);
          if (!i) return "";
          let r = B(t).slice(1);
          if (M(i) === "Function") {
            let n = B(i).slice(1), a = N(i, 1);
            if (M(a) === "Block" && Se(a) === 1 && (a = N(a, 1)), n.length > 0) return `\\left.\\left(${e.serialize(a)}\\right)\\right|_{${n.map((s, o) => `${e.serialize(s)}=${e.serialize(r[o])}`).join(", ")}}`;
          }
          return `\\left.\\left(${e.serialize(i)}\\right)\\right|_{${r.map((n) => e.serialize(n)).join(", ")}}`;
        } }, { name: "Assign", latexTrigger: "\\coloneq", kind: "infix", associativity: "right", precedence: vn, serialize: (e, t) => {
          let i = Fo(N(t, 1));
          if (M(N(t, 2)) === "Function") {
            let r = N(t, 2), n = Fo(N(r, 1)), a = B(r).slice(1);
            return V([e.serialize(i), e.wrapString(a.map((s) => e.serialize(s)).join(", "), e.options.applyFunctionStyle(t, e.level)), "\\coloneq", e.serialize(n)]);
          }
          return V([e.serialize(i), "\\coloneq", e.serialize(N(t, 2))]);
        }, parse: wn }, { latexTrigger: "\\coloneqq", kind: "infix", associativity: "right", precedence: vn, parse: wn }, { latexTrigger: "\\colonequals", kind: "infix", associativity: "right", precedence: vn, parse: wn }, { latexTrigger: [":", "="], kind: "infix", associativity: "right", precedence: vn, parse: wn }, { name: "BaseForm", serialize: (e, t) => {
          let i = le(N(t, 2)) ?? NaN;
          if (isFinite(i) && i >= 2 && i <= 36) {
            let r = le(N(t, 1)) ?? NaN;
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
          return "\\operatorname{BaseForm}(" + e.serialize(N(t, 1)) + ", " + e.serialize(N(t, 2)) + ")";
        } }, { name: "Sequence", serialize: Gt(" ") }, { name: "InvisibleOperator", serialize: Gt("") }, { name: "Delimiter", serialize: (e, t) => {
          let i = e.options.groupStyle(t, e.level + 1), r = N(t, 1), n = { Set: "{,}", List: "[,]", Tuple: "(,)", Single: "(,)", Pair: "(,)", Triple: "(,)", Sequence: "(,)", String: '""' }[M(r)], a = n ? r : ["Sequence", r];
          if (n ?? (n = "(,)"), Se(t) > 1) {
            let f = ye(N(t, 2));
            typeof f == "string" && f.length <= 3 && (n = f);
          }
          let [s, o, l] = ["", "", ""];
          n.length === 3 ? [s, o, l] = n : n.length === 2 ? [s, l] = n : n.length === 1 && (o = n);
          let u = r ? a ? Gt(o)(e, a) : e.serialize(r) : "";
          return e.wrapString(u, i, s + l);
        } }, { name: "Tuple", serialize: (e, t) => V(["(", Gt(",")(e, t), ")"]) }, { name: "Pair", serialize: (e, t) => V(["(", Gt(",")(e, t), ")"]) }, { name: "Triple", serialize: (e, t) => V(["(", Gt(",")(e, t), ")"]) }, { name: "Single", serialize: (e, t) => V(["(", Gt(",")(e, t), ")"]) }, { name: "Domain", serialize: (e, t) => M(t) === "Error" ? e.serialize(t) : `\\mathbf{${e.serialize(N(t, 1))}}` }, { latexTrigger: ["\\mathtip"], parse: (e) => {
          let t = e.parseGroup();
          return e.parseGroup(), t;
        } }, { latexTrigger: ["\\texttip"], parse: (e) => {
          let t = e.parseGroup();
          return e.parseGroup(), t;
        } }, { latexTrigger: ["\\error"], parse: (e) => ["Error", e.parseGroup()] }, { name: "Error", serialize: (e, t) => {
          let i = N(t, 1);
          if (ye(i) === "missing") return `\\error{${e.options.missingSymbol ?? "\\placeholder{}"}}`;
          let r = oh(e, t) || "\\blacksquare", n = M(i) === "ErrorCode" ? ye(N(i, 1)) : ye(i);
          return n === "incompatible-type" ? ee(N(i, 3)) === "Undefined" ? `\\mathtip{\\error{${r}}}{\\notin ${e.serialize(N(i, 2))}}` : `\\mathtip{\\error{${r}}}{\\in ${e.serialize(N(i, 3))}\\notin ${e.serialize(N(i, 2))}}` : typeof n == "string" ? `\\error{${r}}` : `\\error{${r}}`;
        } }, { name: "ErrorCode", serialize: (e, t) => {
          let i = ye(N(t, 1));
          return i === "missing" ? e.options.missingSymbol ?? "\\placeholder{}" : i === "unexpected-command" || i === "unexpected-operator" || i === "unexpected-token" || i === "invalid-symbol" || i === "unknown-environment" || i === "unexpected-base" || i === "incompatible-type" ? "" : `\\texttip{\\error{\\blacksquare}}{\\mathtt{${i}}}`;
        } }, { name: "FromLatex", serialize: (e, t) => `\\texttt{${sh(ye(N(t, 1)))}}` }, { name: "Latex", serialize: (e, t) => t === null ? "" : V(ka(t, (i) => ye(i) ?? e.serialize(i))) }, { name: "LatexString", serialize: (e, t) => t === null ? "" : V(ka(t, (i) => e.serialize(i))) }, { name: "LatexTokens", serialize: ah }, { name: "At", kind: "postfix", precedence: 810, latexTrigger: ["["], parse: $a("]"), serialize: (e, t) => V(["\\lbrack", Gt(", ")(e, t), "\\rbrack"]) }, { kind: "postfix", precedence: 810, latexTrigger: ["\\lbrack"], parse: $a("\\rbrack") }, { kind: "postfix", precedence: 810, latexTrigger: ["\\left", "\\lbrack"], parse: $a("\\right", "\\rbrack") }, { kind: "postfix", latexTrigger: ["_"], parse: (e, t, i) => {
          let r = e.parseGroup() ?? e.parseToken();
          return ["Subscript", t, r];
        } }, { name: "List", kind: "matchfix", openTrigger: "[", closeTrigger: "]", parse: il, serialize: uh }, { kind: "matchfix", openTrigger: "(", closeTrigger: ")", parse: lh }, { latexTrigger: [","], kind: "infix", precedence: 20, parse: (e, t, i) => {
          let r = Ma(e, i, t, 20, ",");
          return r === null ? null : ["Delimiter", ["Sequence", ...r], { str: "," }];
        } }, { latexTrigger: [","], kind: "prefix", precedence: 20, parse: (e, t) => {
          let i = Ma(e, t, null, 20, ",");
          return i === null ? null : ["Delimiter", ["Sequence", ...i], { str: "," }];
        } }, { name: "Range", latexTrigger: [".", "."], kind: "infix", precedence: 800, parse: ch, serialize: (e, t) => {
          let i = B(t);
          if (i.length === 0) return "";
          if (i.length === 1) return "1.." + e.serialize(N(t, 1));
          if (i.length === 2) return e.wrap(N(t, 1), 10) + ".." + e.wrap(N(t, 2), 10);
          if (i.length === 3) {
            let r = le(N(t, 3)), n = le(N(t, 1));
            return r !== null && n !== null ? e.wrap(N(t, 1), 10) + ".." + e.wrap(n + r, 10) + ".." + e.wrap(N(t, 2), 10) : e.wrap(N(t, 1), 10) + "..(" + (e.wrap(N(t, 1), Be) + "+" + e.wrap(N(t, 3), Be)) + ").." + e.wrap(N(t, 2), 10);
          }
          return "";
        } }, { latexTrigger: [";"], kind: "infix", precedence: 19, parse: (e, t, i) => {
          let r = Ma(e, i, t, 19, ";");
          return r === null ? null : ["Delimiter", ["Sequence", ...r], "';'"];
        } }, { name: "String", latexTrigger: ["\\text"], parse: (e) => ti(e), serialize: (e, t) => {
          let i = B(t);
          return i.length === 0 ? "\\text{}" : V(["\\text{", i.map((r) => e.serialize(r)).join(""), "}"]);
        } }, { name: "Subscript", latexTrigger: ["_"], kind: "infix", serialize: (e, t) => Se(t) === 2 ? e.serialize(N(t, 1)) + "_{" + e.serialize(N(t, 2)) + "}" : "_{" + e.serialize(N(t, 1)) + "}" }, { name: "Superplus", latexTrigger: ["^", "+"], kind: "postfix" }, { name: "Subplus", latexTrigger: ["_", "+"], kind: "postfix" }, { name: "Superminus", latexTrigger: ["^", "-"], kind: "postfix" }, { name: "Subminus", latexTrigger: ["_", "-"], kind: "postfix" }, { latexTrigger: ["^", "*"], kind: "postfix", parse: (e, t) => ["Superstar", t] }, { latexTrigger: ["_", "*"], kind: "postfix", parse: (e, t) => ["Substar", t] }, { name: "Substar", latexTrigger: ["_", "\\star"], kind: "postfix" }, { name: "Superdagger", latexTrigger: ["^", "\\dagger"], kind: "postfix" }, { latexTrigger: ["^", "\\dag"], kind: "postfix", parse: (e, t) => ["Superdagger", t] }, { name: "Prime", latexTrigger: ["^", "\\prime"], kind: "postfix", parse: (e, t) => ii(e, t, 1), serialize: (e, t) => {
          let i = le(N(t, 2)) ?? 1, r = e.serialize(N(t, 1));
          return i === 1 ? r + "^\\prime" : i === 2 ? r + "^\\doubleprime" : i === 3 ? r + "^\\tripleprime" : r + "^{(" + e.serialize(N(t, 2)) + ")}";
        } }, { latexTrigger: "^{\\prime\\prime}", kind: "postfix", parse: (e, t) => ii(e, t, 2) }, { latexTrigger: "^{\\prime\\prime\\prime}", kind: "postfix", parse: (e, t) => ii(e, t, 3) }, { latexTrigger: ["^", "\\doubleprime"], kind: "postfix", parse: (e, t) => ii(e, t, 2) }, { latexTrigger: ["^", "\\tripleprime"], kind: "postfix", parse: (e, t) => ii(e, t, 3) }, { latexTrigger: "'", kind: "postfix", precedence: 810, parse: (e, t) => ii(e, t, 1) }, { latexTrigger: "\\prime", kind: "postfix", precedence: 810, parse: (e, t) => ii(e, t, 1) }, { latexTrigger: "\\doubleprime", kind: "postfix", precedence: 810, parse: (e, t) => ii(e, t, 2) }, { latexTrigger: "\\tripleprime", kind: "postfix", precedence: 810, parse: (e, t) => ii(e, t, 3) }, { latexTrigger: ["^", "<{>", "("], kind: "postfix", parse: (e, t, i) => {
          let r = ee(t);
          if (!r || !e.getSymbolType(r).matches("function")) return null;
          e.addBoundary([")"]);
          let n = e.parseExpression(i);
          return !e.matchBoundary() || !e.match("<}>") ? null : ["Derivative", t, n];
        } }, { name: "InverseFunction", latexTrigger: "^{-1", kind: "postfix", parse: (e, t) => {
          let i = ee(t);
          if (!i || !e.getSymbolType(i).matches("function")) return null;
          let r = 0;
          for (; !e.atEnd && !e.match("<}>"); ) if (e.match("'")) r++;
          else if (e.match("\\prime")) r++;
          else if (e.match("\\doubleprime")) r += 2;
          else if (e.match("\\tripleprime")) r += 3;
          else return null;
          return r === 1 ? ["Derivative", ["InverseFunction", t]] : r > 0 ? ["Derivative", ["InverseFunction", t], r] : ["InverseFunction", t];
        }, serialize: (e, t) => e.serialize(N(t, 1)) + "^{-1}" }, { name: "Derivative", serialize: (e, t) => {
          let i = le(N(t, 2)) ?? 1, r = e.serialize(N(t, 1));
          return i === 1 ? r + "^{\\prime}" : i === 2 ? r + "^{\\doubleprime}" : i === 3 ? r + "^{\\tripleprime}" : r + "^{(" + e.serialize(N(t, 2)) + ")}";
        } }, { kind: "environment", name: "Which", symbolTrigger: "cases", parse: Ia, serialize: (e, t) => {
          let i = [], r = B(t);
          if (r.length > 0) for (let n = 0; n <= r.length - 2; n += 2) {
            let a = [];
            a.push(e.serialize(r[n + 1])), a.push(e.serialize(r[n])), i.push(a.join("&"));
          }
          return V(["\\begin{cases}", i.join("\\\\"), "\\end{cases}"]);
        } }, { kind: "environment", symbolTrigger: "dcases", parse: Ia }, { kind: "environment", symbolTrigger: "rcases", parse: Ia }];
        function ti(e, t) {
          if (!e.match("<{>")) return "''";
          let i = [], r = "", n = null, a = () => {
            n !== null && r ? i.push(["Annotated", `'${r}'`, Vo(n)]) : r && i.push(`'${r}'`), r = "", n = null;
          };
          for (; !e.atEnd && !e.match("<}>"); ) if (e.peek === "<{>") a(), i.push(ti(e));
          else if (e.match("\\textbf")) a(), i.push(ti(e, { fontWeight: "bold" }));
          else if (e.match("\\textmd")) a(), i.push(ti(e, { fontStyle: "normal" }));
          else if (e.match("\\textup")) a(), i.push(ti(e, { fontStyle: "normal" }));
          else if (e.match("\\textsl")) a(), i.push(ti(e, { fontStyle: "italic" }));
          else if (e.match("\\textit")) a(), i.push(ti(e, { fontStyle: "italic" }));
          else if (e.match("\\texttt")) a(), i.push(ti(e, { fontFamily: "monospace" }));
          else if (e.match("\\textsf")) a(), i.push(ti(e, { fontFamily: "sans-serif" }));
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
          return i.length === 1 ? s = i[0] : i.every((o) => ye(o) !== null) ? s = "'" + i.map((o) => ye(o)).join() + "'" : s = ["Text", ...i], t ? ["Annotated", s, Vo(t)] : s;
        }
        function ah(e, t) {
          return t === null ? "" : V(ka(t, (i) => {
            let r = ye(i);
            return r === null ? e.serialize(i) : r === "<{>" ? "{" : r === "<}>" ? "}" : r === "<$>" ? "$" : r === "<$$>" ? "$$" : r === "<space>" ? " " : r;
          }));
        }
        function sh(e) {
          return e === null ? "" : e.replace(/[{}\[\]\\:\-\$%]/g, (t) => ({ "{": "\\lbrace ", "}": "\\rbrace ", "[": "\\lbrack ", "]": "\\rbrack ", ":": "\\colon ", "\\": "\\backslash " })[t] ?? "\\" + t);
        }
        function oh(e, t) {
          let i = N(t, 2);
          return i ? M(i) === "LatexString" ? ye(N(i, 1)) ?? "" : M(i) === "Hold" ? e.serialize(N(i, 1)) : e.serialize(i) : "";
        }
        function ii(e, t, i) {
          let r = M(t);
          if (r === "Derivative" || r === "Prime") {
            let a = le(N(t, 2)) ?? 1;
            return [r, ge(N(t, 1)), a + i];
          }
          let n = ee(t);
          return n && e.getSymbolType(n).matches("function") || M(t) ? i === 1 ? ["Derivative", t] : ["Derivative", t, i] : i === 1 ? ["Prime", ge(t)] : ["Prime", ge(t), i];
        }
        function lh(e, t) {
          if (De(t)) return ["Delimiter"];
          let i = M(t);
          if (i === "Delimiter" && N(t, 2) !== null) {
            let r = ye(N(t, 2));
            if ((r == null ? void 0 : r.length) === 1) return ["Delimiter", N(t, 1) ?? "Nothing", { str: `(${r})` }];
          }
          return i === "Matrix" && (ye(N(t, 2)) ?? "..") === ".." ? ["Matrix", N(t, 1)] : ["Delimiter", t];
        }
        function il(e, t) {
          if (De(t)) return ["List"];
          let i = M(t);
          if (i === "Range" || i === "Linspace") return t;
          if (i === "Sequence") return ["List", ...B(t)];
          if (i === "Delimiter") {
            let r = ye(N(t, 2)) ?? "...";
            if (r === ";" || r === ".;.") return ["List", ...(B(N(t, 1)) ?? []).map((n) => il(e, n))];
            if (r === "," || r === ".,.") return t = N(t, 1), M(t) === "Sequence" ? ["List", ...B(t)] : ["List", t ?? "Nothing"];
          }
          return ["List", t];
        }
        function uh(e, t) {
          return Se(t) > 1 && B(t).every((i) => {
            let r = M(i);
            return Nn(r) || Wi(r);
          }) ? V(["\\begin{cases}", Gt("\\\\")(e, t), "\\end{cases}"]) : V(["\\bigl\\lbrack", Gt(", ")(e, t), "\\bigr\\rbrack"]);
        }
        function ch(e, t) {
          if (t === null) return null;
          let i = e.parseExpression({ minPrec: 270 });
          if (i === null) return null;
          if (M(i) === "Range") {
            let r = N(i, 1), n = N(i, 2);
            return r && n ? ["Range", t, n, ["Subtract", r, t]] : null;
          }
          return ["Range", t, i];
        }
        var _n = { "(": "(", ")": ")", "[": "\\lbrack", "]": "\\rbrack", "⟦": "\\llbrack", "⟧": "\\rrbrack", "{": "\\lbrace", "}": "\\rbrace", "<": "\\langle", ">": "\\rangle", "‖": "\\Vert", "\\": "\\backslash", "⌈": "\\lceil", "⌉": "\\rceil", "⌊": "\\lfloor", "⌋": "\\rfloor", "⌜": "\\ulcorner", "⌝": "\\urcorner", "⌞": "\\llcorner", "⌟": "\\lrcorner", "⎰": "\\lmoustache", "⎱": "\\rmoustache" };
        function wn(e, t) {
          if (M(t) === "InvisibleOperator" && Se(t) === 2 && M(N(t, 2)) === "Delimiter") {
            let n = ee(N(t, 1));
            if (!n) return null;
            let a = e.parseExpression({ minPrec: 0 });
            if (a === null) return null;
            let s = N(N(t, 2), 1), o = [];
            return M(s) === "Sequence" ? o = [...B(s)] : s && (o = [s]), ["Assign", n, ["Function", a, ...o ?? []]];
          }
          if (M(t) === "Subscript" && ee(N(t, 1))) {
            let n = ee(N(t, 1));
            if (!n) return null;
            let a = e.parseExpression({ minPrec: 0 });
            if (a === null) return null;
            let s = N(t, 2);
            return ye(s) !== null ? ["Assign", t, a] : ee(s) ? ["Assign", n, ["Function", a, s]] : ["Assign", t, a];
          }
          let i = M(t);
          if (i) {
            let n = B(t), a = e.parseExpression({ minPrec: 0 });
            return a === null ? null : ["Assign", i, ["Function", a, ...n]];
          }
          if (!ee(t)) return null;
          let r = e.parseExpression({ minPrec: 0 });
          return r === null ? null : ["Assign", t, r];
        }
        function Ia(e) {
          let t = e.parseTabular();
          if (!t) return ["List"];
          if (t.every((r) => {
            if (r.length !== 1) return !1;
            let n = M(r[0]);
            return Wi(n) || Nn(n);
          })) return ["List", ...t.map((r) => r[0])];
          let i = [];
          for (let r of t) if (r.length === 1) i.push("True"), i.push(r[0]);
          else if (r.length === 2) {
            let n = ye(r[1]);
            i.push(n ? "True" : zo(r[1]) ?? "True"), i.push(r[0]);
          }
          return ["Which", ...i];
        }
        function $a(...e) {
          return (t, i) => {
            if (!ee(i) && M(i) !== "List") return null;
            let r = null;
            return e.length === 0 && (r = t.parseGroup()), r ?? (r = t.parseExpression({ minPrec: 0 })), r === null || e.length > 0 && !t.matchAll(e) || ye(r) !== null ? null : (M(r) === "Delimiter" && (r = N(r, 1) ?? "Nothing"), M(r) === "Sequence" ? ["At", i, ...B(r)] : ["At", i, r]);
          };
        }
        var fh = [{ name: "Matrix", serialize: (e, t) => {
          let i = B(N(t, 1));
          return rl(e, i, ye(N(t, 2)), ye(N(t, 3)));
        } }, { name: "Vector", serialize: (e, t) => {
          let i = B(t);
          return rl(e, i.map((r) => ["List", r]), ye(N(t, 2)), ye(N(t, 3)));
        } }, { kind: "environment", symbolTrigger: "pmatrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: "()" }, { str: t }] : [i, r];
        } }, { kind: "environment", symbolTrigger: "bmatrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: "[]" }, { str: t }] : [i, r, { str: "[]" }];
        } }, { kind: "environment", symbolTrigger: "Bmatrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: "{}" }, { str: t }] : [i, r, { str: "{}" }];
        } }, { kind: "environment", symbolTrigger: "vmatrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: "||" }, { str: t }] : [i, r, { str: "||" }];
        } }, { kind: "environment", symbolTrigger: "Vmatrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: "‖‖" }, { str: t }] : [i, r, { str: "‖‖" }];
        } }, { kind: "environment", symbolTrigger: "smallmatrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: "()" }, { str: t }] : [i, r];
        } }, { kind: "environment", symbolTrigger: "array", parse: (e) => {
          let t = ni(e, !1), [i, r] = ri(e);
          return t ? [i, r, { str: ".." }, { str: t }] : [i, r, { str: ".." }];
        } }, { kind: "environment", symbolTrigger: "matrix", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: ".." }, { str: t }] : [i, r, { str: ".." }];
        } }, { kind: "environment", symbolTrigger: "matrix*", parse: (e) => {
          let t = ni(e), [i, r] = ri(e);
          return t ? [i, r, { str: ".." }, { str: t }] : [i, r, { str: ".." }];
        } }, { name: "ConjugateTranspose", kind: "postfix", latexTrigger: ["^", "\\star"] }, { kind: "postfix", latexTrigger: ["^", "\\H"], parse: "ConjugateTranspose" }, { kind: "postfix", latexTrigger: ["^", "\\dagger"], parse: (e, t) => ["ConjugateTranspose", t] }, { kind: "postfix", latexTrigger: ["^", "\\ast"], parse: (e, t) => ["ConjugateTranspose", t] }, { kind: "postfix", latexTrigger: ["^", "\\top"], parse: (e, t) => ["Transpose", t] }, { kind: "postfix", latexTrigger: ["^", "\\intercal"], parse: (e, t) => ["Transpose", t] }, { name: "Transpose", kind: "postfix", latexTrigger: ["^", "T"] }, { name: "PseudoInverse", kind: "postfix", latexTrigger: ["^", "+"] }, { name: "Trace", kind: "function", symbolTrigger: "tr" }, { name: "Determinant", kind: "function", symbolTrigger: "det" }];
        function ri(e) {
          let t = e.parseTabular();
          return t ? ["Matrix", ["List", ...t.map((i) => ["List", ...i])]] : ["", null];
        }
        function ni(e, t = !0) {
          var n;
          let i = (n = e.parseStringGroup(t)) == null ? void 0 : n.trim();
          if (!i) return "";
          let r = "";
          for (let a of i) a === "c" && (r += "="), a === "l" && (r += "<"), a === "r" && (r += ">"), a === "|" && (r += "|"), a === ":" && (r += ":");
          return r;
        }
        function rl(e, t, i, r) {
          i ?? (i = "()");
          let [n, a] = ["", ""];
          typeof i == "string" && i.length === 2 && ([n, a] = i);
          let s = "";
          if (r) for (let f of r) f === "<" ? s += "l" : f === ">" ? s += "r" : f === "=" ? s += "c" : f === "|" ? s += "|" : f === ":" && (s += ":");
          let o = [];
          for (let f of t ?? []) {
            let h = [];
            for (let m of B(f)) h.push(e.serialize(m));
            o.push(h.join(" & "));
          }
          let l = o.join(`\\\\
`), u = s.length > 0 ? `[${s}]` : "";
          return V(n === "(" && a === ")" ? ["\\begin{pmatrix}", u, l, "\\end{pmatrix}"] : n === "[" && a === "]" ? ["\\begin{bmatrix}", u, l, "\\end{bmatrix}"] : n === "{" && a === "}" ? ["\\begin{Bmatrix}", u, l, "\\end{Bmatrix}"] : n === "|" && a === "|" ? ["\\begin{vmatrix}", u, l, "\\end{vmatrix}"] : n === "‖" && a === "‖" ? ["\\begin{Vmatrix}", u, l, "\\end{Vmatrix}"] : n === "{" && a === "." ? ["\\begin{dcases}", u, l, "\\end{dcases}"] : n === "." && a === "}" ? ["\\begin{rcases}", u, l, "\\end{rcases}"] : s || n !== "." || a !== "." ? ["\\left", _n[n] ?? n, "\\begin{array}", `{${s}}`, l, "\\end{array}", "\\right", _n[a] ?? a] : ["\\begin{matrix}", l, "\\end{matrix}"]);
        }
        var ph = [{ name: "True", kind: "symbol", latexTrigger: ["\\top"] }, { kind: "symbol", latexTrigger: "\\mathrm{True}", parse: "True" }, { kind: "symbol", latexTrigger: "\\operatorname{True}", parse: "True" }, { kind: "symbol", latexTrigger: "\\mathsf{T}", parse: "True" }, { name: "False", kind: "symbol", latexTrigger: ["\\bot"] }, { kind: "symbol", latexTrigger: "\\operatorname{False}", parse: "False" }, { kind: "symbol", latexTrigger: "\\mathsf{F}", parse: "False" }, { name: "And", kind: "infix", latexTrigger: ["\\land"], precedence: 317 }, { kind: "infix", latexTrigger: ["\\wedge"], parse: "And", precedence: 317 }, { kind: "infix", latexTrigger: "\\&", parse: "And", precedence: 317 }, { kind: "infix", latexTrigger: "\\operatorname{and}", parse: "And", precedence: 317 }, { name: "Or", kind: "infix", latexTrigger: ["\\lor"], precedence: 310 }, { kind: "infix", latexTrigger: ["\\vee"], parse: "Or", precedence: 310 }, { kind: "infix", latexTrigger: "\\parallel", parse: "Or", precedence: 310 }, { kind: "infix", latexTrigger: "\\operatorname{or}", parse: "Or", precedence: 310 }, { name: "Xor", kind: "infix", latexTrigger: ["\\veebar"], precedence: 315 }, { name: "Not", kind: "prefix", latexTrigger: ["\\lnot"], precedence: 880 }, { kind: "prefix", latexTrigger: ["\\neg"], parse: "Not", precedence: 880 }, { name: "Nand", kind: "infix", latexTrigger: ["\\barwedge"], precedence: 315 }, { name: "Nor", kind: "infix", latexTrigger: ["⊽"], precedence: 315 }, { kind: "function", symbolTrigger: "and", parse: "And" }, { kind: "function", symbolTrigger: "or", parse: "Or" }, { kind: "function", symbolTrigger: "not", parse: "Not" }, { name: "Implies", kind: "infix", precedence: 220, associativity: "right", latexTrigger: ["\\implies"], serialize: "\\implies" }, { latexTrigger: ["\\Rightarrow"], kind: "infix", precedence: 220, associativity: "right", parse: "Implies" }, { name: "Equivalent", latexTrigger: ["\\iff"], kind: "infix", associativity: "right", precedence: 219 }, { latexTrigger: ["\\Leftrightarrow"], kind: "infix", associativity: "right", precedence: 219, parse: "Equivalent" }, { latexTrigger: ["\\equiv"], kind: "infix", associativity: "right", precedence: 219, parse: (e, t, i) => {
          let r = e.parseExpression({ ...i, minPrec: 219 }), n = e.index, a = e.parseExpression({ ...i, minPrec: 219 });
          return a !== null && M(a) === "Mod" ? ["Congruent", t, r, ge(N(a, 1))] : (e.index = n, ["Equivalent", t, ge(r)]);
        } }, { name: "Proves", kind: "infix", latexTrigger: ["\\vdash"], precedence: 220, associativity: "right", serialize: "\\vdash" }, { name: "Entails", kind: "infix", latexTrigger: ["\\vDash"], precedence: 220, associativity: "right", serialize: "\\vDash" }, { name: "Satisfies", kind: "infix", latexTrigger: ["\\models"], precedence: 220, associativity: "right", serialize: "\\models" }, { name: "ForAll", kind: "prefix", latexTrigger: ["\\forall"], precedence: 200, serialize: "\\forall", parse: Ar("ForAll") }, { name: "Exists", kind: "prefix", latexTrigger: ["\\exists"], precedence: 200, serialize: "\\exists", parse: Ar("Exists") }, { name: "ExistsUnique", kind: "prefix", latexTrigger: ["\\exists", "!"], precedence: 200, serialize: "\\exists!", parse: Ar("ExistsUnique") }, { name: "NotForAll", kind: "prefix", latexTrigger: ["\\lnot", "\\forall"], precedence: 200, serialize: "\\lnot\\forall", parse: Ar("NotForAll") }, { name: "NotExists", kind: "prefix", latexTrigger: ["\\lnot", "\\exists"], precedence: 200, serialize: "\\lnot\\exists", parse: Ar("NotExists") }, { name: "KroneckerDelta", kind: "prefix", latexTrigger: ["\\delta", "_"], precedence: 200, serialize: (e, t) => {
          let i = B(t);
          return i.length === 0 ? "\\delta" : i.every((r) => ee(r)) ? `\\delta_{${i.map((r) => e.serialize(r)).join("")}}` : `\\delta_{${i.map((r) => e.serialize(r)).join(", ")}}`;
        }, parse: (e) => {
          let t = e.parseGroup();
          if (t === null) {
            let r = e.parseToken();
            return r ? ["KroneckerDelta", r] : null;
          }
          let i = _r(t);
          return i && i.length <= 2 ? ["KroneckerDelta", ...i] : M(t) === "InvisibleOperator" ? ["KroneckerDelta", ...B(t)] : t !== null ? ["KroneckerDelta", t] : null;
        } }, { name: "Boole", kind: "matchfix", openTrigger: "[", closeTrigger: "]", parse: (e, t) => {
          let i = M(t);
          return !i || !xn.some((r) => r.name === i) ? null : ["Boole", t];
        } }, { kind: "matchfix", openTrigger: "\\llbracket", closeTrigger: "\\rrbracket", parse: (e, t) => {
          let i = M(t);
          return !i || !xn.some((r) => r.name === i) ? null : ["Boole", t];
        } }];
        function Ar(e) {
          return (t, i) => {
            let r = t.index, n = t.parseSymbol(i);
            if (n) {
              if (t.skipSpace(), t.match(",") || t.match("\\mid") || t.match(".") || t.match(":") || t.match("\\colon")) {
                let o = t.parseExpression(i);
                return [e, n, ge(o)];
              }
              let s = t.parseEnclosure();
              if (s) return [e, n, ge(s)];
            }
            t.index = r;
            let a = t.parseExpression(i);
            if (a === null) return null;
            if (t.skipSpace(), t.matchAny([",", "\\mid", ":", "\\colon"])) {
              let s = t.parseExpression(i);
              return [e, a, ge(s)];
            }
            if (t.match("(")) {
              let s = t.parseExpression(i);
              return t.match(")") ? [e, a, ge(s)] : null;
            }
            return null;
          };
        }
        function dt(e) {
          return (t) => {
            let i = t.parseGroup();
            return i === null ? [e] : [e, i];
          };
        }
        var hh = [{ name: "Overscript", latexTrigger: ["\\overset"], kind: "infix", precedence: 700 }, { name: "Underscript", latexTrigger: ["\\underset"], kind: "infix", precedence: 700 }, { name: "Increment", latexTrigger: ["+", "+"], kind: "postfix", precedence: 880, parse: (e, t) => ee(t) === null ? null : ["Decrement", t] }, { name: "Decrement", latexTrigger: ["-", "-"], kind: "postfix", precedence: 880, parse: (e, t) => ee(t) === null ? null : ["Decrement", t] }, { name: "PreIncrement", latexTrigger: ["+", "+"], kind: "prefix", precedence: 880, parse: (e, t) => {
          let i = e.parseExpression(t);
          return ee(i) === null ? null : ["PreIncrement", i];
        } }, { name: "PreDecrement", latexTrigger: ["-", "-"], kind: "prefix", precedence: 880, parse: (e, t) => {
          let i = e.parseExpression(t);
          return ee(i) === null ? null : ["PreDecrement", i];
        } }, { name: "Ring", latexTrigger: ["\\circ"], kind: "infix", precedence: 265 }, { name: "StringJoin", latexTrigger: ["\\lt", "\\gt"], kind: "infix", precedence: 780 }, { name: "Starstar", latexTrigger: ["\\star", "\\star"], kind: "infix", precedence: 780 }, { name: "PartialDerivative", latexTrigger: ["\\partial"], kind: "prefix", parse: (e) => {
          let t = !1, i = "Nothing", r = "Nothing";
          for (; !t; ) e.skipSpace(), e.match("_") ? r = e.parseGroup() ?? e.parseToken() : e.match("^") ? i = e.parseGroup() ?? e.parseToken() : t = !0;
          let n = _r(r);
          if (n && (r = ["List", ...n]), r === null || i === null) return null;
          let a = e.parseGroup() ?? "Nothing";
          if (!De(a)) {
            let s = e.parseArguments() ?? ["Nothing"];
            a = [a, ...s];
          }
          return ["PartialDerivative", a, r, i];
        }, serialize: (e, t) => {
          let i = "\\partial", r = N(t, 1), n = N(t, 2), a = N(t, 3);
          return n !== null && n !== "Nothing" && (M(n) === "List" ? i += "_{" + e.serialize(["Sequence", ...B(n)]) + "}" : i += "_{" + e.serialize(n) + "}"), a !== null && a !== "Nothing" && (i += "^{" + e.serialize(a) + "}"), r !== null && r !== "Nothing" && (i += e.serialize(r)), i;
        }, precedence: 740 }, { name: "OverBar", latexTrigger: ["\\overline"], parse: dt("OverBar") }, { name: "UnderBar", latexTrigger: ["\\underline"], parse: dt("UnderBar") }, { name: "OverVector", latexTrigger: ["\\vec"], parse: dt("OverVector") }, { name: "OverTilde", latexTrigger: ["\\tilde"], parse: dt("OverTilde") }, { name: "OverHat", latexTrigger: ["\\hat"], parse: dt("OverHat") }, { name: "OverRightArrow", latexTrigger: ["\\overrightarrow"], parse: dt("OverRightArrow") }, { name: "OverLeftArrow", latexTrigger: ["\\overleftarrow"], parse: dt("OverLeftArrow") }, { name: "OverRightDoubleArrow", latexTrigger: ["\\Overrightarrow"], parse: dt("OverRightDoubleArrow") }, { name: "OverLeftHarpoon", latexTrigger: ["\\overleftharpoon"], parse: dt("OverLeftHarpoon") }, { name: "OverRightHarpoon", latexTrigger: ["\\overrightharpoon"], parse: dt("OverRightHarpoon") }, { name: "OverLeftRightArrow", latexTrigger: ["\\overleftrightarrow"], parse: dt("OverLeftRightArrow") }, { name: "OverBrace", latexTrigger: ["\\overbrace"], parse: dt("OverBrace") }, { name: "OverLineSegment", latexTrigger: ["\\overlinesegment"], parse: dt("OverLineSegment") }, { name: "OverGroup", latexTrigger: ["\\overgroup"], parse: dt("OverGroup") }, { latexTrigger: ["\\textcolor"], parse: (e) => {
          let t = e.index, i = e.parseStringGroup(), r = e.parseGroup();
          return i !== null ? r !== null ? ["Annotated", r, { dict: { color: i } }] : "Nothing" : (e.index = t, "Nothing");
        } }, { latexTrigger: ["\\displaystyle"], parse: () => "Nothing" }, { latexTrigger: ["\\textstyle"], parse: () => "Nothing" }, { latexTrigger: ["\\scriptstyle"], parse: () => "Nothing" }, { latexTrigger: ["\\scriptscriptstyle"], parse: () => "Nothing" }, { latexTrigger: ["\\tiny"], parse: () => "Nothing" }, { latexTrigger: ["\\scriptsize"], parse: () => "Nothing" }, { latexTrigger: ["\\footnotesize"], parse: () => "Nothing" }, { latexTrigger: ["\\small"], parse: () => "Nothing" }, { latexTrigger: ["\\normalsize"], parse: () => "Nothing" }, { latexTrigger: ["\\large"], parse: () => "Nothing" }, { latexTrigger: ["\\Large"], parse: () => "Nothing" }, { latexTrigger: ["\\LARGE"], parse: () => "Nothing" }, { latexTrigger: ["\\huge"], parse: () => "Nothing" }, { latexTrigger: ["\\Huge"], parse: () => "Nothing" }, { name: "Annotated", serialize: (e, t) => {
          let i = e.serialize(N(t, 1)), r = Oo(N(t, 2));
          if (r === null) return i;
          ye(r.dict.mathStyle) === "normal" ? i = V(["{\\displaystyle", i, "}"]) : ye(r.dict.mathStyle) === "compact" && (i = V(["{\\textstyle", i, "}"]));
          let n = le(r.dict.size);
          return n !== null && n >= 1 && n <= 10 && (i = V(["{", { 1: "\\tiny", 2: "\\scriptsize", 3: "\\footnotesize", 4: "\\small", 5: "\\normalsize", 6: "\\large", 7: "\\Large", 8: "\\LARGE", 9: "\\huge", 10: "\\Huge" }[n], i, "}"])), i;
        } }, { latexTrigger: ["\\!"], parse: () => ["HorizontalSpacing", -3] }, { latexTrigger: ["\\ "], parse: () => ["HorizontalSpacing", 6] }, { latexTrigger: ["\\:"], parse: () => ["HorizontalSpacing", 4] }, { latexTrigger: ["\\enskip"], parse: () => ["HorizontalSpacing", 9] }, { latexTrigger: ["\\quad"], parse: () => ["HorizontalSpacing", 18] }, { latexTrigger: ["\\qquad"], parse: () => ["HorizontalSpacing", 36] }, { latexTrigger: ["\\,"], parse: () => ["HorizontalSpacing", 3] }, { latexTrigger: ["\\;"], parse: () => ["HorizontalSpacing", 5] }, { latexTrigger: ["\\enspace"], parse: () => ["HorizontalSpacing", 9] }, { latexTrigger: ["\\phantom"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\vphantom"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\hphantom"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\placeholder"], parse: (e) => (e.parseOptionalGroup(), e.parseGroup() ?? "Nothing") }, { latexTrigger: ["\\smash"], parse: (e) => (e.parseGroup(), "Nothing") }, { latexTrigger: ["\\strut"], parse: (e) => "Nothing" }, { latexTrigger: ["\\mathstrut"], parse: (e) => "Nothing" }, { name: "HorizontalSpacing", serialize: (e, t) => {
          if (N(t, 2) !== null) return e.serialize(N(t, 1));
          let i = le(N(t, 1));
          return i === null ? "" : { "-3": "\\!", 6: "\\ ", 3: "\\,", 4: "\\:", 5: "\\;", 9: "\\enspace", 18: "\\quad", 36: "\\qquad" }[i] ?? "";
        } }];
        function K(e) {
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
            let o = t.parseArguments("implicit", { minPrec: $t, condition: (u) => {
              var f;
              return r[u.peek] || (((f = i == null ? void 0 : i.condition) == null ? void 0 : f.call(i, u)) ?? !1);
            } }), l = o === null ? a : typeof a == "string" ? [a, ...o] : ["Apply", a, ...o];
            return s === null ? l : ["Power", l, s];
          };
        }
        var mh = [{ name: "Arcsin", latexTrigger: ["\\arcsin"], parse: K("Arcsin") }, { name: "Arccos", latexTrigger: ["\\arccos"], parse: K("Arccos") }, { name: "Arctan", latexTrigger: ["\\arctan"], parse: K("Arctan") }, { latexTrigger: ["\\arctg"], parse: K("Arctan") }, { symbolTrigger: "arctg", parse: K("Arctan") }, { name: "Arccot", symbolTrigger: "arcctg", parse: K("Arccot") }, { latexTrigger: ["\\arcctg"], parse: K("Arccot") }, { name: "Arccoth", symbolTrigger: "arccoth", parse: K("Arccoth") }, { symbolTrigger: "arcoth", parse: K("Arccoth") }, { symbolTrigger: "arccoth", parse: K("Arccoth") }, { latexTrigger: ["\\arccoth"], parse: K("Arccoth") }, { name: "Arcsec", symbolTrigger: "arcsec", parse: K("Arcsec") }, { latexTrigger: ["\\arcsec"], parse: K("Arcsec") }, { name: "Arccsc", symbolTrigger: "arccsc", parse: K("Arccsc") }, { latexTrigger: ["\\arccsc"], parse: K("Arccsc") }, { name: "Arcsinh", symbolTrigger: "arcsinh", parse: K("Arcsinh") }, { latexTrigger: ["\\arsinh"], parse: K("Arcsinh") }, { latexTrigger: ["\\arcsinh"], parse: K("Arcsinh") }, { name: "Arccosh", symbolTrigger: "arccosh", parse: K("Arccosh") }, { latexTrigger: "\\arccosh", parse: K("Arccosh") }, { latexTrigger: "\\arcosh", parse: K("Arccosh") }, { symbolTrigger: "arcosh", parse: K("Arccosh") }, { name: "Arctanh", symbolTrigger: "arctanh", parse: K("Arctanh") }, { symbolTrigger: "artanh", parse: K("Arctanh") }, { latexTrigger: "\\artanh", parse: K("Arctanh") }, { latexTrigger: ["\\arctanh"], parse: K("Arctanh") }, { symbolTrigger: "artanh", parse: K("Arctanh") }, { name: "Arcsech", symbolTrigger: "arcsech", parse: K("Arcsech") }, { latexTrigger: ["\\arcsech"], parse: K("Arcsech") }, { latexTrigger: ["\\arsech"], parse: K("Arcsech") }, { name: "Arccsch", symbolTrigger: "arccsch", parse: K("Arccsch") }, { latexTrigger: ["\\arccsch"], parse: K("Arccsch") }, { latexTrigger: ["\\arcsch"], parse: K("Arccsch") }, { name: "Cosec", symbolTrigger: "cosec", parse: K("Cosec") }, { latexTrigger: ["\\cosec"], parse: K("Cosec") }, { name: "Cosh", latexTrigger: ["\\cosh"], parse: K("Cosh") }, { latexTrigger: ["\\ch"], parse: K("Cosh") }, { name: "Cot", latexTrigger: ["\\cot"], parse: K("Cot") }, { latexTrigger: ["\\cotg"], parse: K("Cot") }, { latexTrigger: ["\\ctg"], parse: K("Cot") }, { name: "Csc", latexTrigger: ["\\csc"], parse: K("Csc") }, { name: "Csch", latexTrigger: ["\\csch"], parse: K("Csch") }, { name: "Coth", latexTrigger: ["\\coth"], parse: K("Coth") }, { latexTrigger: ["\\cth"], parse: K("Coth") }, { symbolTrigger: "cth", parse: K("Coth") }, { latexTrigger: ["\\coth"], parse: K("Coth") }, { name: "Sec", latexTrigger: ["\\sec"], parse: K("Sec") }, { name: "Sech", symbolTrigger: "sech", parse: K("Sech") }, { latexTrigger: ["\\sech"], parse: K("Sech") }, { name: "Sinh", latexTrigger: ["\\sinh"], parse: K("Sinh") }, { latexTrigger: ["\\sh"], parse: K("Sinh") }, { name: "Tan", latexTrigger: ["\\tan"], parse: K("Tan") }, { latexTrigger: ["\\tg"], parse: K("Tan") }, { name: "Tanh", latexTrigger: ["\\tanh"], parse: K("Tanh") }, { latexTrigger: ["\\th"], parse: K("Tanh") }, { name: "Cos", latexTrigger: ["\\cos"], parse: K("Cos") }, { name: "Sin", latexTrigger: ["\\sin"], parse: K("Sin") }], dh = [{ name: "AlgebraicNumbers", latexTrigger: "\\overline\\Q" }, { latexTrigger: "\\bar\\Q", parse: "AlgebraicNumbers" }, { name: "ComplexNumbers", latexTrigger: ["\\C"] }, { latexTrigger: "\\mathbb{C}", parse: "ComplexNumbers" }, { name: "ImaginaryNumbers", latexTrigger: ["\\imaginaryI", "\\R"] }, { name: "EmptySet", latexTrigger: ["\\emptyset"] }, { latexTrigger: ["\\varnothing"], parse: "EmptySet" }, { name: "Integers", latexTrigger: ["\\Z"] }, { latexTrigger: "\\mathbb{Z}", parse: "Integers" }, { name: "RationalNumbers", latexTrigger: ["\\Q"] }, { latexTrigger: "\\mathbb{Q}", parse: "RationalNumbers" }, { name: "RealNumbers", latexTrigger: ["\\R"] }, { latexTrigger: "\\mathbb{R}", parse: "RealNumbers" }, { name: "TranscendentalNumbers", latexTrigger: "\\R-\\bar\\Q" }, { latexTrigger: "\\R\\backslash\\bar\\Q", parse: "TranscendentalNumbers" }, { name: "NegativeNumbers", latexTrigger: "\\R_{<0}" }, { latexTrigger: "\\R^-", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{-}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^-", parse: "NegativeNumbers" }, { latexTrigger: "\\R_-", parse: "NegativeNumbers" }, { latexTrigger: "\\R_{-}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{\\lt}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{<}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{\\lt0}", parse: "NegativeNumbers" }, { latexTrigger: "\\R^{<0}", parse: "NegativeNumbers" }, { name: "NonPositiveNumbers", latexTrigger: "\\R_{\\le0}" }, { latexTrigger: "\\R^{\\leq0}", parse: "NonPositiveNumbers" }, { latexTrigger: "\\R^{-0}", parse: "NonPositiveNumbers" }, { latexTrigger: "\\R^{\\leq}", parse: "NonPositiveNumbers" }, { latexTrigger: "\\R^{0-}", parse: "NonPositiveNumbers" }, { name: "PositiveNumbers", latexTrigger: "\\R_{>0}" }, { latexTrigger: "\\R^+", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{+}", parse: "PositiveNumbers" }, { latexTrigger: "\\R_+", parse: "PositiveNumbers" }, { latexTrigger: "\\R_{+}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{\\gt}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{\\gt 0}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{>}", parse: "PositiveNumbers" }, { latexTrigger: "\\R^{>0}", parse: "PositiveNumbers" }, { name: "NonNegativeNumbers", latexTrigger: "\\R_{\\geq0}" }, { latexTrigger: "\\R^{0+}", parse: "NonNegativeNumbers" }, { latexTrigger: "\\R^{\\geq}", parse: "NonNegativeNumbers" }, { name: "ExtendedRealNumbers", latexTrigger: "\\overline\\R" }, { latexTrigger: "\\bar\\R", parse: "ExtendedRealNumbers" }, { name: "NegativeIntegers", latexTrigger: "\\Z_{<0}" }, { latexTrigger: "\\Z_{\\lt0}", parse: "NegativeIntegers" }, { latexTrigger: "\\Z^-", parse: "NegativeIntegers" }, { latexTrigger: "\\Z^{-}", parse: "NegativeIntegers" }, { latexTrigger: "\\Z_-", parse: "NegativeIntegers" }, { latexTrigger: "\\Z_{-}", parse: "NegativeIntegers" }, { latexTrigger: "\\Z^{\\lt}", parse: "NegativeIntegers" }, { name: "NonPositiveIntegers", latexTrigger: "\\Z_{\\le0}" }, { latexTrigger: "\\Z_{\\leq0}", parse: "NonPositiveIntegers" }, { latexTrigger: "\\Z_{<0}", parse: "NonPositiveIntegers" }, { name: "PositiveIntegers", latexTrigger: "\\N^*" }, { latexTrigger: "\\Z_{>0}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z_{\\gt0}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z^{+}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z_+", parse: "PositiveIntegers" }, { latexTrigger: "\\Z_{+}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z^{\\gt}", parse: "PositiveIntegers" }, { latexTrigger: "\\Z^{\\gt0}", parse: "PositiveIntegers" }, { latexTrigger: "\\N^+", parse: "PositiveIntegers" }, { latexTrigger: "\\N^{+}", parse: "PositiveIntegers" }, { latexTrigger: "\\N^*", parse: "PositiveIntegers" }, { latexTrigger: "\\N^{*}", parse: "PositiveIntegers" }, { latexTrigger: "\\N^\\star", parse: "PositiveIntegers" }, { latexTrigger: "\\N^{\\star}", parse: "PositiveIntegers" }, { latexTrigger: "\\N_1", parse: "PositiveIntegers" }, { latexTrigger: "\\N_{1}", parse: "PositiveIntegers" }, { name: "NonNegativeIntegers", latexTrigger: ["\\N"] }, { latexTrigger: "\\Z^{+0}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\Z^{\\geq}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\Z^{\\geq0}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\Z^{0+}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\mathbb{N}", parse: "NonNegativeIntegers" }, { latexTrigger: "\\N_0", parse: "NonNegativeIntegers" }, { latexTrigger: "\\N_{0}", parse: "NonNegativeIntegers" }, { name: "ExtendedIntegers", latexTrigger: "\\overline\\Z" }, { latexTrigger: "\\bar\\Z", parse: "ExtendedIntegers" }, { name: "ExtendedRationalNumbers", latexTrigger: "\\overline\\Q" }, { latexTrigger: "\\bar\\Q", parse: "ExtendedRationalNumbers" }, { name: "ExtendedComplexNumbers", latexTrigger: "\\overline\\C" }, { latexTrigger: "\\bar\\C", parse: "ExtendedComplexNumbers" }, { latexTrigger: ["^", "\\complement"], kind: "postfix", parse: (e, t) => ["Complement", t] }, { name: "Complement", latexTrigger: ["^", "<{>", "\\complement", "<}>"], kind: "postfix" }, { name: "Intersection", latexTrigger: ["\\cap"], kind: "infix", precedence: 350 }, { name: "Interval", serialize: nl }, { name: "Multiple", serialize: nl }, { name: "Union", latexTrigger: ["\\cup"], kind: "infix", precedence: 350 }, { name: "Set", kind: "matchfix", openTrigger: "{", closeTrigger: "}", parse: (e, t) => De(t) ? "EmptySet" : (M(t) == "Delimiter" && ye(N(t, 2)) === "," && (t = N(t, 1)), M(t) !== "Sequence" ? ["Set", t] : ["Set", ...B(t)]), serialize: (e, t) => V(["\\lbrace", B(t).map((i) => e.serialize(i)).join(", "), "\\rbrace"]) }, { name: "SetMinus", latexTrigger: ["\\setminus"], kind: "infix", precedence: 650 }, { name: "SymmetricDifference", latexTrigger: ["\\triangle"], kind: "infix", precedence: fe }, { latexTrigger: ["\\ni"], kind: "infix", associativity: "none", precedence: 160, parse: (e, t, i) => {
          let r = e.parseExpression(i);
          return r === null ? null : ["Element", r, t];
        } }, { name: "Element", latexTrigger: ["\\in"], kind: "infix", precedence: 240 }, { name: "NotElement", latexTrigger: ["\\notin"], kind: "infix", precedence: 240 }, { name: "NotSubset", latexTrigger: ["\\nsubset"], kind: "infix", associativity: "none", precedence: 240 }, { name: "NotSuperset", latexTrigger: ["\\nsupset"], kind: "infix", associativity: "none", precedence: 240 }, { name: "NotSubsetNotEqual", latexTrigger: ["\\nsubseteq"], kind: "infix", associativity: "none", precedence: 240 }, { name: "NotSupersetNotEqual", latexTrigger: ["\\nsupseteq"], kind: "infix", associativity: "none", precedence: 240 }, { name: "SquareSubset", latexTrigger: ["\\sqsubset"], kind: "infix", associativity: "none", precedence: 265 }, { name: "SquareSubsetEqual", latexTrigger: ["\\sqsubseteq"], kind: "infix", associativity: "none", precedence: 265 }, { name: "SquareSuperset", latexTrigger: ["\\sqsupset"], kind: "infix", associativity: "none", precedence: 265 }, { name: "SquareSupersetEqual", latexTrigger: ["\\sqsupseteq"], kind: "infix", associativity: "none", precedence: 265 }, { name: "Subset", latexTrigger: ["\\subset"], kind: "infix", associativity: "none", precedence: 240 }, { latexTrigger: ["\\subsetneq"], kind: "infix", associativity: "none", precedence: 240, parse: "Subset" }, { latexTrigger: ["\\varsubsetneqq"], kind: "infix", associativity: "none", precedence: 240, parse: "Subset" }, { name: "SubsetEqual", latexTrigger: ["\\subseteq"], kind: "infix", associativity: "none", precedence: 240 }, { name: "Superset", latexTrigger: ["\\supset"], kind: "infix", associativity: "none", precedence: 240 }, { latexTrigger: ["\\supsetneq"], kind: "infix", associativity: "none", precedence: 240, parse: "Superset" }, { latexTrigger: ["\\varsupsetneq"], kind: "infix", associativity: "none", precedence: 240, parse: "Superset" }, { name: "SupersetEqual", latexTrigger: ["\\supseteq"], kind: "infix", associativity: "none", precedence: 240 }];
        function nl(e, t) {
          if (t === null) return "";
          let i = M(t);
          if (!i) return "";
          if (i === "Set") return Se(t) === 0 ? "\\emptyset" : Se(t) === 2 && M(N(t, 2)) === "Condition" ? V(["\\left\\lbrace", e.serialize(N(t, 1)), "\\middle\\mid", e.serialize(N(t, 2)), "\\right\\rbrace"]) : V(["\\left\\lbrace", ...B(t).map((r) => e.serialize(r) + " ,"), "\\right\\rbrace"]);
          if (i === "Range") return V(["\\mathopen\\lbrack", e.serialize(N(t, 1)), ", ", e.serialize(N(t, 2)), "\\mathclose\\rbrack"]);
          if (i === "Interval") {
            let r = N(t, 1), n = N(t, 2), a = !1, s = !1;
            return M(r) === "Open" && (r = N(r, 1), a = !0), M(n) === "Open" && (n = N(n, 1), s = !0), V([`\\mathopen${a ? "\\rbrack" : "\\lbrack"}`, e.serialize(r), ", ", e.serialize(n), `\\mathclose${s ? "\\lbrack" : "\\rbrack"}`]);
          }
          return e.numericSetStyle(t, e.level), "";
        }
        function Ji(e) {
          return (t) => {
            let i = !1, r = [], n = [];
            for (; !i; ) {
              t.skipVisualSpace(), t.match("\\limits"), t.skipSpace();
              let o = null, l = null;
              for (; !(l !== null && o !== null) && (t.peek === "_" || t.peek === "^"); ) t.match("_") ? l = t.parseGroup() ?? t.parseToken() : t.match("^") && (o = t.parseGroup() ?? t.parseToken()), t.skipSpace();
              De(l) && (l = null), De(o) && (o = null), r.push(l ?? "Nothing"), n.push(o ?? "Nothing"), t.skipVisualSpace(), i = !t.match(e);
            }
            let [a, s] = gh(t);
            if (a && s.length === 0) {
              if (M(a) === "Add" || M(a) === "Subtract") {
                let o = [], l = [];
                for (let u of B(a)) if (s) l.push(u);
                else {
                  let f;
                  [f, s] = ai(u), o.push(f ?? u);
                }
                if (s !== null && l.length > 0) return ["Add", al(e, ["Add", ...o], { indexes: s, subs: r, sups: n }) ?? "Nothing", ...l];
              } else if (M(a) === "Divide") {
                let o;
                [o, s] = ai(N(a, 1)), o !== null && s !== null && (a = ["Divide", o, N(a, 2)]);
              }
            }
            return al(e, a, { indexes: s, subs: r, sups: n });
          };
        }
        function al(e, t, i) {
          if (!t) return null;
          if (i.sups.length === 0 && i.subs.length === 0) return [e, t, ...i.indexes];
          let r = i.indexes.length === 0 ? M(t) === "Function" ? B(t).slice(1) : [] : i.indexes, n = Math.max(i.sups.length, i.subs.length, r.length);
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
        function gh(e) {
          let t = !1, i = e.parseExpression({ minPrec: 266, condition: () => {
            let r = e.index;
            return t = ol(e), e.index = r, t;
          } });
          return i !== null && !t ? ai(i) : [i, yh(e)];
        }
        function yh(e) {
          let t = [];
          for (; ol(e); ) {
            e.skipVisualSpace();
            let i = ee(e.parseSymbol());
            if (i === null) return t;
            t.push(i);
          }
          return t;
        }
        function ai(e) {
          let t = M(e), i = N(e, 1);
          if (!i) return [e, []];
          if (t === "Sequence" && Se(e) === 1) return ai(i);
          if (t === "Multiply" || t === "InvisibleOperator") {
            let r = B(e);
            if (r) {
              let [n, a] = bh(r);
              return n.length > 0 ? [[t, ...n], a] : [null, a];
            }
          } else if (t === "Delimiter") {
            let [r, n] = ai(i);
            if (n) return r ? [["Delimiter", ["Sequence", r], ...B(e).slice(1)], n] : [null, n];
          } else if (t === "Add") {
            let r = B(e);
            if (r.length > 0) {
              let [n, a] = ai(r[r.length - 1]);
              if (a.length > 0) {
                if (n) return [["Add", ...r.slice(0, -1), n], a];
                if (r.length > 2) return [["Add", ...r.slice(0, -1)], a];
                if (r.length > 2) return [r[0], a];
              }
            }
          } else if (t === "Negate") {
            let [r, n] = ai(i);
            if (n.length > 0) return [r ? ["Negate", r] : null, n];
          } else if (t === "Divide") {
            let [r, n] = ai(i);
            if (n.length > 0) return [["Divide", r ?? 1, N(e, 2)], n];
          } else {
            let r = B(e);
            if (r.length === 1) {
              let [n, a] = ai(r[0]);
              if (a.length > 0) return [[M(e), n], a];
            }
          }
          return [e, []];
        }
        function sl(e) {
          return (t, i) => {
            if (!N(i, 1)) return e;
            let r = N(i, 1), n = [];
            M(r) === "BuiltInFunction" ? (n = ["x"], r = [N(r, 1), "x"]) : M(r) === "Function" ? (n = B(r).slice(1), r = N(r, 1)) : ee(r) ? n = [] : n = [];
            let a = B(i).slice(1), s = [], o = a.map((u, f) => {
              if (ee(u) === "Nothing") return s.push(ee(n[f]) ?? "Nothing"), "";
              if (ee(u)) return s.push(ee(u) ?? "Nothing"), "";
              let h = M(u);
              if (h === "Tuple" || h === "Pair" || h === "Limits" || h === "Range") {
                if (Se(u) === 3) {
                  let m = N(u, 1);
                  s.push(ee(m) ?? "Nothing");
                  let x = N(u, 2), k = N(u, 3);
                  return ee(x) === "Nothing" && (x = null), ee(k) === "Nothing" && (k = null), x !== null && k !== null ? `_{${t.serialize(x)}}^{${t.serialize(k)}}` : x !== null ? `_{${t.serialize(x)}}` : k !== null ? `^{${t.serialize(k)}}` : "";
                }
                return `_{${t.serialize(u)}}`;
              }
              if (Se(u) === 2) {
                if (ee(N(u, 1))) {
                  s.push(ee(N(u, 1)) ?? "Nothing");
                  let k = N(u, 2);
                  return ee(k) === "Nothing" ? "" : `_{${t.serialize(k)}}`;
                }
                s.push(ee(n[f]) ?? "Nothing");
                let m = N(u, 1), x = N(u, 2);
                if (ee(m) === "Nothing" && (m = null), ee(x) === "Nothing" && (x = null), m !== null && x !== null) return `_{${t.serialize(m)}}^{${t.serialize(x)}}`;
                if (m !== null) return `_{${t.serialize(m)}}`;
                if (x !== null) return `^{${t.serialize(x)}}`;
              } else s.push(ee(n[f]) ?? "Nothing");
            }), l = s.filter((u) => ee(u) !== "Nothing").map((u) => `\\mathrm{d}${t.serialize(ee(u) ?? "x")}`);
            return l.length > 0 && (l = ["\\,", ...l]), o.length === 0 ? `${e}\\,${t.serialize(r)}\\!${l.join(" ")}` : o.reverse().map((u) => `${e}${u}`).join("") + "\\!" + t.serialize(r) + l.join(" ");
          };
        }
        var vh = [{ kind: "expression", name: "Integrate", latexTrigger: ["\\int"], parse: Ji("Integrate"), serialize: sl("\\int") }, { kind: "expression", latexTrigger: ["\\iint"], parse: Ji("Integrate") }, { kind: "expression", latexTrigger: ["\\iiint"], parse: Ji("Integrate") }, { kind: "expression", name: "CircularIntegrate", latexTrigger: ["\\oint"], parse: Ji("CircularIntegrate"), serialize: sl("\\oint") }, { kind: "expression", latexTrigger: ["\\oiint"], parse: Ji("CircularIntegrate") }, { kind: "expression", latexTrigger: ["\\oiiint"], parse: Ji("CircularIntegrate") }];
        function ol(e) {
          let t = e.index;
          for (; e.match("\\cdot") || e.skipVisualSpace(); ) ;
          return e.matchAll(["\\mathrm", "<{>", "d", "<}>"]) || e.matchAll(["\\operatorname", "<{>", "d", "<}>"]) || e.match("d") || e.match("\\differentialD") ? !0 : (e.index = t, !1);
        }
        function bh(e) {
          let t = [...e], i = [];
          for (; t.length > 0; ) {
            let r;
            if ([t, r] = xh(t), !r) break;
            i.push(r);
          }
          return [t, i];
        }
        function xh(e) {
          if (e.length < 2) return [e, ""];
          let t = e[e.length - 2];
          if (t === "d" || t === "d_upright") {
            let i = ee(e[e.length - 1]);
            if (i) return [e.slice(0, -2), i];
          }
          return [e, ""];
        }
        var si = [["alpha", "\\alpha", 945], ["beta", "\\beta", 946], ["gamma", "\\gamma", 947], ["delta", "\\delta", 948], ["epsilon", "\\epsilon", 949], ["epsilonSymbol", "\\varepsilon", 1013], ["zeta", "\\zeta", 950], ["eta", "\\eta", 951], ["theta", "\\theta", 952], ["thetaSymbol", "\\vartheta", 977], ["iota", "\\iota", 953], ["kappa", "\\kappa", 954], ["kappaSymbol", "\\varkappa", 1008], ["lambda", "\\lambda", 955], ["mu", "\\mu", 956], ["nu", "\\nu", 957], ["xi", "\\xi", 958], ["omicron", "\\omicron", 959], ["pi", "\\pi", 960], ["piSymbol", "\\varpi", 982], ["rho", "\\rho", 961], ["rhoSymbol", "\\varrho", 1009], ["sigma", "\\sigma", 963], ["finalSigma", "\\varsigma", 962], ["tau", "\\tau", 964], ["phi", "\\phi", 981], ["phiLetter", "\\varphi", 966], ["upsilon", "\\upsilon", 965], ["chi", "\\chi", 967], ["psi", "\\psi", 968], ["omega", "\\omega", 969], ["Alpha", "\\Alpha", 913], ["Beta", "\\Beta", 914], ["Gamma", "\\Gamma", 915], ["Delta", "\\Delta", 916], ["Epsilon", "\\Epsilon", 917], ["Zeta", "\\Zeta", 918], ["Eta", "\\Eta", 919], ["Theta", "\\Theta", 920], ["Iota", "\\Iota", 921], ["Kappa", "\\Kappa", 922], ["Lambda", "\\Lambda", 923], ["Mu", "\\Mu", 924], ["Nu", "\\Nu", 925], ["Xi", "\\Xi", 926], ["Omicron", "\\Omicron", 927], ["Rho", "\\Rho", 929], ["Sigma", "\\Sigma", 931], ["Tau", "\\Tau", 932], ["Phi", "\\Phi", 934], ["Upsilon", "\\Upsilon", 933], ["Chi", "\\Chi", 935], ["Psi", "\\Psi", 936], ["Omega", "\\Omega", 937], ["digamma", "\\digamma", 989], ["aleph", "\\aleph", 8501], ["bet", "\\beth", 8502], ["gimel", "\\gimel", 8503], ["dalet", "\\daleth", 8504], ["ell", "\\ell", 8499], ["turnedCapitalF", "\\Finv", 8498], ["turnedCapitalG", "\\Game", 8513], ["weierstrass", "\\wp", 8472], ["eth", "\\eth", 240], ["invertedOhm", "\\mho", 8487], ["hBar", "\\hbar", 295], ["hSlash", "\\hslash", 8463], ["blackClubSuit", "\\clubsuit", 9827], ["whiteHeartSuit", "\\heartsuit", 9825], ["blackSpadeSuit", "\\spadesuit", 9824], ["whiteDiamondSuit", "\\diamondsuit", 9826], ["sharp", "\\sharp", 9839], ["flat", "\\flat", 9837], ["natural", "\\natural", 9838]], Nh = [...si.map(([e, t, i]) => ({ kind: "symbol", name: e, latexTrigger: [t], parse: e })), ...si.map(([e, t, i]) => ({ kind: "symbol", latexTrigger: [String.fromCodePoint(i)], parse: e }))], _h = [{ name: "Real", kind: "function", latexTrigger: ["\\Re"] }, { name: "Imaginary", kind: "function", latexTrigger: ["\\Im"] }, { name: "Argument", kind: "function", latexTrigger: ["\\arg"] }, { name: "Conjugate", latexTrigger: ["^", "\\star"], kind: "postfix" }], wh = [{ name: "Mean", kind: "function", symbolTrigger: "mean" }, { name: "Median", kind: "function", symbolTrigger: "median" }, { name: "StandarDeviation", kind: "function", symbolTrigger: "stddev" }, { latexTrigger: ["\\bar"], kind: "expression", parse: (e, t) => {
          let i = e.parseGroup() ?? e.parseToken();
          return !i || !ee(i) ? null : ["Mean", i];
        } }], ll = { "(": "(", ")": ")", "[": "\\lbrack", "]": "\\rbrack", "{": "\\lbrace", "}": "\\rbrace", "<": "\\langle", ">": "\\rangle", "|": "\\vert", "||": "\\Vert", "\\lceil": "\\lceil", "\\lfloor": "\\lfloor", "\\rceil": "\\rceil", "\\rfloor": "\\rfloor" };
        function ul(e, t, i) {
          let r = kh(t, i);
          if (r === null) return;
          let n = "kind" in t ? t.kind : "expression", a = r.latexTrigger;
          typeof a == "string" && (e.lookahead = Math.max(e.lookahead, jo(a)));
          let s = He(a ?? "");
          if (s.length === 2 && /[_^]/.test(s[0]) && s[1] !== "<{>" && n !== "function" && n !== "environment" && n !== "matchfix") {
            let o = t.parse;
            !o && t.name && (n === "postfix" || n === "prefix" ? o = (l, u) => [t.name, u] : o = t.name), ul(e, { ...t, kind: n, name: void 0, serialize: void 0, parse: o, latexTrigger: [s[0], "<{>", s[1], "<}>"] }, i);
          }
          e.defs.push(r), r.name !== void 0 && (e.ids.has(r.name) && i({ severity: "warning", message: ["invalid-dictionary-entry", r.name, "Duplicate definition. The name (MathJSON symbol) must be unique, but triggers can be shared by multiple definitions."] }), e.ids.set(r.name, r));
        }
        function cl(e, t) {
          let i = { lookahead: 1, ids: /* @__PURE__ */ new Map(), defs: [] };
          for (let r of e) ul(i, r, t);
          return i;
        }
        function kh(e, t) {
          if (!Ah(e, t)) return null;
          let i = { kind: "kind" in e ? e.kind : "expression" }, r = null;
          "latexTrigger" in e && (typeof e.latexTrigger == "string" ? r = He(e.latexTrigger) : r = e.latexTrigger);
          let n = null;
          "symbolTrigger" in e && (n = e.symbolTrigger), r !== null && (i.latexTrigger = ei(r)), n !== null && (i.symbolTrigger = n), e.name && (i.name = e.name, i.serialize = Sh(e, r, n)), i.kind === "matchfix" && bn(e) && (i.openTrigger = e.openTrigger, i.closeTrigger = e.closeTrigger), i.kind === "symbol" && Vp(e) && (i.precedence = e.precedence ?? 1e4), i.kind === "expression" && Op(e) && (i.precedence = e.precedence ?? 1e4), (i.kind === "prefix" || i.kind === "postfix") && (Ta(e) || Ko(e)) && (r && (r[0] === "^" || r[0] === "_") ? (i.precedence = 720, e.precedence) : i.precedence = e.precedence ?? 1e4), i.kind === "infix" && Ho(e) && (!r || r[0] !== "^" && r[0] !== "_" || !e.associativity || e.associativity, i.associativity = e.associativity ?? "none", i.precedence = e.precedence ?? 1e4);
          let a = Th(e, r, n);
          return a && (i.parse = a), i;
        }
        function Sh(e, t, i) {
          if (typeof e.serialize == "function") return e.serialize;
          let r = e.kind ?? "expression";
          if (r === "environment") {
            let s = e.symbolTrigger ?? e.name ?? "unknown";
            return (o, l) => V([`\\begin{${s}}`, o.serialize(N(l, 1)), `\\end{${s}}`]);
          }
          if (bn(e)) {
            let s = typeof e.openTrigger == "string" ? ll[e.openTrigger] : ei(e.openTrigger), o = typeof e.closeTrigger == "string" ? ll[e.closeTrigger] : ei(e.closeTrigger);
            return (l, u) => V([s, l.serialize(N(u, 1)), o]);
          }
          let n = e.serialize;
          if (n === void 0 && t && (n = ei(t)), n) return r === "postfix" ? (s, o) => V([s.serialize(N(o, 1)), n]) : r === "prefix" ? (s, o) => V([n, s.serialize(N(o, 1))]) : r === "infix" ? (s, o) => {
            let l = Se(o);
            if (l === 0) return "";
            let u = e.precedence ?? 1e4;
            return V(B(o).flatMap((f, h) => {
              let m = s.wrap(f, u + 1);
              return h < l - 1 ? [m, n] : [m];
            }));
          } : (s, o) => M(o) ? V([n, s.wrapArguments(o)]) : n;
          let a = i ?? e.name ?? "unknown";
          return r === "postfix" ? (s, o) => V([s.serialize(N(o, 1)), s.serializeSymbol(a)]) : r === "prefix" ? (s, o) => V([s.serializeSymbol(a), s.serialize(N(o, 1))]) : r === "infix" ? (s, o) => V([s.serialize(N(o, 1)), s.serializeSymbol(a), s.serialize(N(o, 2))]) : (s, o) => M(o) ? V([s.serializeSymbol(a), s.wrapArguments(o)]) : s.serializeSymbol(a);
        }
        function Th(e, t, i) {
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
              return (s, o) => [a, ge(N(o, 1)), ge(N(o, 2))];
            }
            let n = e.parse ?? e.name ?? i;
            if (n) {
              let a = e.precedence ?? 1e4, s = e.associativity ?? "none";
              return s === "none" ? (o, l, u) => {
                if (l === null) return null;
                let f = ge(o.parseExpression({ ...u, minPrec: a }));
                return [n, l, f];
              } : s === "left" ? (o, l, u) => {
                if (l === null) return null;
                let f = ge(o.parseExpression({ ...u, minPrec: a + 1 }));
                return typeof n != "string" ? [n, l, f] : [n, l, f];
              } : s === "right" ? (o, l, u) => {
                if (l === null) return null;
                let f = ge(o.parseExpression({ ...u, minPrec: a }));
                return typeof n != "string" ? [n, l, f] : [n, l, f];
              } : (o, l, u) => {
                if (l === null) return null;
                let f = ge(o.parseExpression({ ...u, minPrec: a }));
                return typeof n != "string" ? [n, l, f] : mn(n, l, f);
              };
            }
          }
          if (r === "matchfix") {
            let n = e.parse ?? e.name;
            if (n) return (a, s) => De(s) ? null : [n, s];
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
        function Ah(e, t) {
          let i = e.name ?? e.latexTrigger ?? e.symbolTrigger ?? e.openTrigger;
          if (!i) try {
            i = JSON.stringify(e);
          } catch {
            i = "???";
          }
          if (Array.isArray(i) && (i = ei(i)), "trigger" in e && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'trigger' property is deprecated. Use 'latexTrigger' or 'symbolTrigger' instead"] }), "kind" in e && !["expression", "symbol", "function", "infix", "postfix", "prefix", "matchfix", "environment"].includes(e.kind) && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'kind' property must be one of 'expression', 'symbol', 'function', 'infix', 'postfix', 'prefix', 'matchfix', 'environment'"] }), e.serialize !== void 0 && !e.name) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "A 'name' property must be provided if a 'serialize' handler is provided"] }), !1;
          if ("symbolTrigger" in e && (!("kind" in e) || e.kind !== "environment") && (typeof e.symbolTrigger != "string" || !yt(e.symbolTrigger)) && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'symbolTrigger' property must be a valid symbol"] }), "name" in e && (typeof e.name != "string" ? e.name !== void 0 && t({ severity: "warning", message: ["invalid-dictionary-entry", i, "The 'name' property must be a string"] }) : yt(e.name) || t({ severity: "warning", message: ["invalid-dictionary-entry", e.name, "The 'name' property must be a valid symbol"] })), bn(e)) {
            if ("latexTrigger" in e || "symbolTrigger" in Ta) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "'matchfix' operators use a 'openTrigger' and 'closeTrigger' instead of a 'latexTrigger' or 'symbolTrigger'. "] }), !1;
            if (!e.openTrigger || !e.closeTrigger) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected `openTrigger` and a `closeTrigger` for matchfix operator"] }), !1;
            if (typeof e.openTrigger != typeof e.closeTrigger) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected `openTrigger` and `closeTrigger` to both be strings or array of LatexToken"] }), !1;
          }
          if (Ho(e) || Ko(e) || Ta(e)) {
            if (Array.isArray(e.latexTrigger) && (e.latexTrigger[0] === "_" || e.latexTrigger[0] === "^") || typeof e.latexTrigger == "string" && (e.latexTrigger.startsWith("^") || e.latexTrigger.startsWith("_"))) {
              if (e.precedence !== void 0 || e.associativity !== void 0) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, 'Unexpected "precedence" or "associativity" for superscript/subscript operator'] }), !1;
            } else if (e.precedence === void 0) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, `Expected a "precedence" for ${e.kind} operator`] }), !1;
          } else if (e.associativity !== void 0) return t({ severity: "warning", message: ["invalid-dictionary-entry", i, 'Unexpected "associativity" operator'] }), !1;
          return !bn(e) && !Bp(e) && !e.latexTrigger && !e.symbolTrigger && !e.name ? (t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected a 'name', a 'latexTrigger' or a 'symbolTrigger'"] }), !1) : e.parse === void 0 && e.name === void 0 ? (t({ severity: "warning", message: ["invalid-dictionary-entry", i, "Expected a 'parse' or 'name'"] }), !1) : !0;
        }
        var Er = { symbols: Nh, algebra: Zp, arithmetic: th, calculus: vh, complex: _h, core: nh, "linear-algebra": fh, logic: ph, relop: xn, other: hh, physics: [{ name: "mu0", kind: "symbol", latexTrigger: "\\mu_0" }], sets: dh, statistics: wh, trigonometry: mh };
        function Eh(e = "all") {
          if (e === "all") {
            let t = [];
            for (let i of Object.keys(Er)) Er[i] && t.push(...Er[i]);
            return t;
          }
          return Er[e] ? Object.freeze([...Er[e]]) : [];
        }
        var Mh = { "\\mathord": "", "\\mathop": "", "\\mathbin": "", "\\mathrel": "", "\\mathopen": "", "\\mathclose": "", "\\mathpunct": "", "\\mathinner": "", "\\operatorname": "", "\\mathrm": "_upright", "\\mathit": "_italic", "\\mathbf": "_bold", "\\mathscr": "_script", "\\mathcal": "_calligraphic", "\\mathfrak": "_fraktur", "\\mathsf": "_sansserif", "\\mathtt": "_monospace", "\\mathbb": "_doublestruck" }, Ih = { "\\mathring": "_ring", "\\hat": "_hat", "\\tilde": "_tilde", "\\vec": "_vec", "\\overline": "_bar", "\\underline": "_underbar", "\\dot": "_dot", "\\ddot": "_ddot", "\\dddot": "_dddot", "\\ddddot": "_ddddot", "\\acute": "_acute", "\\grave": "_grave", "\\breve": "_breve", "\\check": "_check" };
        function fl(e, t) {
          if (e.atEnd) return null;
          let i = e.peek, r = { "\\_": "_", "\\#": "hash" }[i];
          if (!r && !t.toplevel && (r = { "+": "plus", "-": "minus", "\\plusmn": "pm", "\\pm": "pm", "\\ast": "ast", "\\dag": "dag", "\\ddag": "ddag", "\\bot": "bottom", "\\top": "top", "\\bullet": "bullet", "\\cir": "circle", "\\diamond": "diamond", "\\times": "times", "\\square": "square", "\\star": "star" }[i]), r) return e.nextToken(), r;
          let n = si.findIndex((a) => a[1] === i);
          return n >= 0 ? (e.nextToken(), si[n][0]) : e.parseChar() ?? e.nextToken();
        }
        function kn(e) {
          let t = Ca(e), i = Ih[e.peek] ?? null;
          if (i) {
            if (e.nextToken(), !e.match("<{>")) return null;
            let a = kn(e);
            if (a === null || !e.match("<}>")) return null;
            t = `${a}${i}`;
          }
          if (t === null) {
            for (t = ""; !e.atEnd; ) {
              let a = e.peek;
              if (a === "<}>" || a === "_" || a === "^") break;
              let s = fl(e, { toplevel: !1 });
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
            let a = e.match("<{>"), s = kn(e);
            if (a && !e.match("<}>") || s === null) return null;
            n.push(s);
          } else if (e.match("^")) {
            let a = e.match("<{>"), s = kn(e);
            if (a && !e.match("<}>") || s === null) return null;
            r.push(s);
          } else break;
          return r.length > 0 && (t += "__" + r.join("")), n.length > 0 && (t += "_" + n.join("")), t;
        }
        function Ca(e) {
          let t = Mh[e.peek] ?? null;
          if (t === null) return null;
          if (e.nextToken(), e.match("<{>")) {
            let i = "", r = { 0: "zero", 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine" }[e.peek] ?? "";
            return r && (i = r, e.nextToken()), i += kn(e), i === null || !e.match("<}>") ? null : t === "_upright" && i.length > 1 ? i : i + t;
          }
          return null;
        }
        function pl(e) {
          let t = e.index, i = Ca(e);
          return i === null || yt(i) ? null : e.error(["invalid-symbol", { str: $i(i) }], t);
        }
        function Sn(e) {
          if (/^[a-zA-Z]$/.test(e.peek) || new RegExp("^\\p{XIDS}$", "u").test(e.peek)) return e.nextToken();
          let t = Ca(e);
          if (!t) {
            for (t = ""; !e.atEnd && an.test(t + e.peek); ) t += e.nextToken();
            t || (t = null);
          }
          let i = e.index;
          return t ?? (t = fl(e, { toplevel: !0 })), t && (t = t.normalize(), yt(t)) ? t : (e.index = i, null);
        }
        var $h = { "(": ["\\lparen", "("], ")": ["\\rparen", ")"], "[": ["\\lbrack", "\\[", "["], "]": ["\\rbrack", "\\]", "]"], "<": ["<", "\\langle"], ">": [">", "\\rangle"], "{": ["\\{", "\\lbrace"], "}": ["\\}", "\\rbrace"], ":": [":", "\\colon"], "|": ["|", "\\|", "\\lvert", "\\rvert"], "||": ["||", "\\Vert", "\\lVert", "\\rVert"] }, qa = { "\\left": "\\right", "\\bigl": "\\bigr", "\\Bigl": "\\Bigr", "\\biggl": "\\biggr", "\\Biggl": "\\Biggr", "\\big": "\\big", "\\Big": "\\Big", "\\bigg": "\\bigg", "\\Bigg": "\\Bigg" }, Da = { "(": ")", "[": "]", "|": "|", "\\{": "\\}", "\\[": "\\]", "\\lbrace": "\\rbrace", "\\lparen": "\\rparen", "\\langle": "\\rangle", "\\lfloor": "\\rfloor", "\\lceil": "\\rceil", "\\vert": "\\vert", "\\lvert": "\\rvert", "\\Vert": "\\Vert", "\\lVert": "\\rVert", "\\lbrack": "\\rbrack", "\\ulcorner": "\\urcorner", "\\llcorner": "\\lrcorner", "\\lgroup": "\\rgroup", "\\lmoustache": "\\rmoustache", "\\llbracket": "\\rrbracket" }, Ch = class {
          constructor(e, t, i) {
            b(this, "options");
            b(this, "_index", 0);
            b(this, "symbolTable", { parent: null, ids: {} });
            b(this, "_tokens");
            b(this, "_positiveInfinityTokens");
            b(this, "_negativeInfinityTokens");
            b(this, "_notANumberTokens");
            b(this, "_decimalSeparatorTokens");
            b(this, "_wholeDigitGroupSeparatorTokens");
            b(this, "_fractionalDigitGroupSeparatorTokens");
            b(this, "_exponentProductTokens");
            b(this, "_beginExponentMarkerTokens");
            b(this, "_endExponentMarkerTokens");
            b(this, "_truncationMarkerTokens");
            b(this, "_imaginaryUnitTokens");
            b(this, "_dictionary");
            b(this, "_boundaries", []);
            b(this, "_lastPeek", "");
            b(this, "_peekCounter", 0);
            this._tokens = e, this.options = i, this._dictionary = t, this._positiveInfinityTokens = He(this.options.positiveInfinity), this._negativeInfinityTokens = He(this.options.negativeInfinity), this._notANumberTokens = He(this.options.notANumber), this._decimalSeparatorTokens = He(this.options.decimalSeparator), this._wholeDigitGroupSeparatorTokens = [], this._fractionalDigitGroupSeparatorTokens = [], this.options.digitGroupSeparator && (typeof this.options.digitGroupSeparator == "string" ? (this._wholeDigitGroupSeparatorTokens = He(this.options.digitGroupSeparator), this._fractionalDigitGroupSeparatorTokens = this._wholeDigitGroupSeparatorTokens) : Array.isArray(this.options.digitGroupSeparator) && (this._wholeDigitGroupSeparatorTokens = He(this.options.digitGroupSeparator[0]), this._fractionalDigitGroupSeparatorTokens = He(this.options.digitGroupSeparator[1]))), this._exponentProductTokens = He(this.options.exponentProduct), this._beginExponentMarkerTokens = He(this.options.beginExponentMarker), this._endExponentMarkerTokens = He(this.options.endExponentMarker), this._truncationMarkerTokens = He(this.options.truncationMarker), this._imaginaryUnitTokens = He(this.options.imaginaryUnit);
          }
          pushSymbolTable() {
            this.symbolTable = { parent: this.symbolTable, ids: {} };
          }
          popSymbolTable() {
            this.symbolTable = this.symbolTable.parent ?? this.symbolTable;
          }
          addSymbol(e, t) {
            if (typeof t == "string" && (t = new Y(t)), e in this.symbolTable.ids && this.symbolTable.ids[e].is(t.type)) throw new Error(`Symbol ${e} already declared as a different type`);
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
            return this.options.getSymbolType ? this.options.getSymbolType(e) : Y.unknown;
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
            return ei(this._tokens.slice(e, t));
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
              let n = qh(this, r.symbolTrigger);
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
            let i = this.index, r = qa[this.peek];
            return r && this.nextToken(), e === "||" && this.matchAll(["|", "|"]) ? (this.addBoundary(["|", "|"]), !0) : ($h[e] ?? [e]).includes(this.peek) ? (e = this.nextToken(), t = Da[e] ?? t, this.addBoundary(r ? [r, t] : [t]), !0) : (this.index = i, !1);
          }
          parseGroup() {
            let e = this.index;
            if (this.skipSpaceTokens(), this.match("<{>")) {
              this.addBoundary(["<}>"]);
              let t = this.parseExpression();
              if (this.skipSpace(), this.matchBoundary()) return t ?? "Nothing";
              for (; !this.matchBoundary() && !this.atEnd; ) this.nextToken();
              if (M(t) === "Error") return t;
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
              } }), i !== null ? r.push(i) : (r.push(["Error", "'unexpected-token'", { str: ei(n) }]), this.nextToken()), this.skipSpace(), n = this.peek;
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
              let r = hl(this);
              if (r !== null) {
                if (i = this.parseDecimalDigits("fraction"), !i) return `(${r})`;
                let n = hl(this);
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
              (/^[\d]$/.test(u) || Ph(this)) && (n = !0, i = "0");
            } else i = this.parseDecimalDigits("whole");
            if (!i) return this.index = e, null;
            let a = this.index, s = !1;
            (n || this.match(".") || this.matchAll(this._decimalSeparatorTokens)) && (r = this.parseDecimalDigits("fraction"), s = !0);
            let o = !1;
            if (s) {
              let u = this.parseRepeatingDecimal();
              u && (r += u, o = !0), this.match("\\ldots") || this.matchAll(this._truncationMarkerTokens);
            }
            if (s && !r) return this.index = a, i.length < 10 ? Pa(t * parseInt(i, 10)) : { num: t < 0 ? "-" + i : i };
            let l = this.parseExponent();
            if (!s && !l && i.length < 10) return Pa(t * parseInt(i, 10));
            if (!o && this.options.parseNumbers === "rational") {
              let u = parseInt(i, 10);
              if (!r) return l ? ["Multiply", t * u, ["Power", 10, l]] : Pa(t * u);
              let f = parseInt(r, 10), h = r.length, m = u * 10 ** h + f, x = 10 ** h;
              return l ? ["Multiply", ["Rational", t * m, x], ["Power", 10, l]] : ["Rational", t * m, x];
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
            if (e === "enclosure") return r === null ? null : _r(r) ?? [];
            if (e === "implicit") {
              if (M(r) === "Delimiter") {
                let a = N(r, 1);
                return M(a) === "Sequence" ? B(a) : a === null ? [] : [a];
              }
              if (r !== null) return [r];
              let n = this.parseExpression({ ...t, minPrec: $t });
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
            if (i === null && (this.index = t, i = Sn(this), !this.isFunctionOperator(i))) return this.index = t, null;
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
            let i = Sn(this);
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
                let o = i.filter((l) => !De(l));
                if (o.length !== 0) {
                  let l = o.length === 1 ? o[0] : ["List", ...o], u = ["Superscript", a, l];
                  for (let f of s) if (typeof f.parse == "function" ? a = f.parse(this, u, { minPrec: 0 }) : a = u, a !== null) break;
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
            if (this.peek === "^") return this.index += 1, ["Superscript", this.error("missing", e), ge(this.parseGroup())];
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
            let i = this.index, r = pl(this);
            if (r !== null) return r;
            if (r = Sn(this), r !== null) return this.error(["unexpected-symbol", { str: r }], i);
            let n = this.peek;
            if (!n) return this.error("syntax-error", e);
            if (Dh(this)) return this.error("unexpected-delimiter", e);
            if (n[0] !== "\\") return this.error(["unexpected-token", { str: ei(n) }], e);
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
            return this.error(["unexpected-command", { str: ei(a) }], e);
          }
          parsePrimary(e) {
            var r, n;
            if (this.atBoundary || this.atTerminator(e)) return null;
            let t = null, i = this.index;
            if (this.match("<}>")) return this.error("unexpected-closing-delimiter", i);
            if (t ?? (t = this.parseGroup()), t ?? (t = this.parseNumber()), t ?? (t = this.parseEnclosure()), t ?? (t = this.parseEnvironment(e)), t === null && this.matchAll(this._positiveInfinityTokens) && (t = "PositiveInfinity"), t === null && this.matchAll(this._negativeInfinityTokens) && (t = "NegativeInfinity"), t === null && this.matchAll(this._notANumberTokens) && (t = "NaN"), t === null && this.matchAll(this._imaginaryUnitTokens) && (t = "ImaginaryUnit"), t ?? (t = this.parseGenericExpression(e) ?? this.parseFunction(e) ?? this.parseSymbol(e) ?? pl(this)), t !== null && De(t)) return this.parsePrimary(e);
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
                if (s === null && e.minPrec <= Uo && this.peekDefinitions("operator").length === 0) {
                  let o = this.parseExpression({ ...e, minPrec: Uo + 1 });
                  o !== null ? M(i) === "InvisibleOperator" ? M(o) === "InvisibleOperator" ? s = ["InvisibleOperator", ...B(i), ...B(o)] : s = ["InvisibleOperator", ...B(i), o] : M(o) === "InvisibleOperator" ? s = ["InvisibleOperator", i, ...B(o)] : s = ["InvisibleOperator", i, o] : s === null && (s = ((n = (r = this.options).parseUnexpectedToken) == null ? void 0 : n.call(r, i, this)) ?? null);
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
        function qh(e, t) {
          var a;
          let i = e.index, r = (a = Sn(e)) == null ? void 0 : a.trim();
          if (r === null) return 0;
          let n = r !== t ? 0 : e.index - i;
          return e.index = i, n;
        }
        function Dh(e) {
          let t = e.peek;
          return Object.values(Da).includes(t) || Da[t] ? (e.nextToken(), !0) : qa[t] || Object.values(qa).includes(t) ? (e.nextToken(), e.nextToken(), !0) : !1;
        }
        function hl(e) {
          let t = e.index;
          if (e.matchAll(["\\overset", "<{>"]) && (e.match(".") || e.match("\\cdots")) && e.matchAll(["<}>", "<{>"])) {
            let i = e.nextToken();
            if (i && /^\d$/.test(i) && e.match("<}>")) return i;
          }
          return e.index = t, null;
        }
        function Ph(e) {
          let t = e.peek;
          return t === "\\overline" || t === "\\overset" || t === "\\wideparent" || t === "\\overarc" || t === "(" || t === "\\left";
        }
        function Lh(e, t, i) {
          let r = new Ch(He(e), t, i), n = r.parseExpression();
          if (!r.atEnd) {
            let a = r.parseSyntaxError();
            n = n !== null ? ["Sequence", n, a] : a;
          }
          if (n ?? (n = "Nothing"), i.preserveLatex) {
            if (Array.isArray(n)) return { latex: e, fn: n };
            if (typeof n == "number") return { latex: e, num: Number(n).toString() };
            if (typeof n == "string") {
              if (Bo(n)) return { latex: e, str: ye(n) };
              if (Xt(n)) return { latex: e, sym: n };
              if (yi(n)) return { latex: e, num: n };
            }
            typeof n == "object" && n !== null && (n.latex = e);
          }
          return n;
        }
        function Pa(e) {
          return e === 0 ? { num: "0" } : Number.isInteger(e) && Math.abs(e) < de ? e : { num: e.toString() };
        }
        var zh = 100;
        function at(e) {
          return (e.isFiniteCollection ?? !1) && e.isIndexedCollection;
        }
        function Fh(e, t) {
          return typeof t == "number" ? (t < 0 && (t = 0), { next() {
            return t === 0 ? { done: !0, value: void 0 } : (t--, { done: !1, value: e });
          } }) : { next() {
            return { done: !1, value: e };
          } };
        }
        function ml(e) {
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
          let i = e.map((n) => n.isCollection ? n.each() : Fh(n)), r = 0;
          return { next() {
            if (r >= t) return { done: !0, value: void 0 };
            let n = i.map((a) => a.next());
            return r += 1, { done: !1, value: n.map((a) => a.value) };
          } };
        }
        function dl(e, t, i) {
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
        function Rh(e, t) {
          for (let i = 0; i !== e.nops; i += 1) if (t(e.ops[i])) return i + 1;
        }
        function Oh(e, t) {
          if (e.isIndexedCollection !== !0) return;
          let i = 1, r = e.at(i);
          for (; r !== void 0; ) {
            if (t(r)) return i;
            i += 1, r = e.at(i);
          }
        }
        function Vh(e, t) {
          if (e.isFiniteCollection === !0) {
            if (e.isIndexedCollection) return e.indexWhere((i) => i.isSame(t)) !== void 0;
            for (let i of e.each()) if (i.isSame(t)) return !0;
            return !1;
          }
        }
        function La() {
          return { isLazy: (e) => !1, count: (e) => e.nops, isEmpty: (e) => e.nops === 0, isFinite: (e) => !0, contains: (e, t) => e.ops.some((i) => i.isSame(t)), iterator: (e) => {
            let t = 1, i = e.nops;
            return { next: () => t === i + 1 ? { value: void 0, done: !0 } : (t += 1, { value: e.ops[t - 1 - 1], done: !1 }) };
          }, subsetOf: dl, at: (e, t) => {
            if (typeof t == "number" && (t < 0 && (t = e.nops + t + 1), !(t < 1 || t > e.nops))) return e.ops[t - 1];
          }, indexWhere: Rh, eltsgn: (e) => {
          }, elttype: (e) => e.nops === 0 ? "unknown" : e.nops === 1 ? e.ops[0].type.type : lt(...e.ops.map((t) => t.type.type)) };
        }
        function gl(e) {
          if (!e) return;
          if (!e.count || !e.iterator) throw new Error('A collection must have at least an "iterator" and a "count" handler');
          if (e.indexWhere && e.at === void 0) throw new Error('A collection with an "indexWhere" handler must also have an "at" handler');
          let t = { iterator: e.iterator, count: e.count, contains: e.contains ?? Vh, isEmpty: e.isEmpty ?? ((i) => {
            if (e.count(i) !== void 0) return e.count(i) === 0;
          }), isFinite: e.isFinite ?? ((i) => {
            let r = e.count(i);
            if (r !== void 0) return Number.isFinite(r);
          }), subsetOf: e.subsetOf ?? dl };
          return e.isLazy && (t.isLazy = e.isLazy), e.eltsgn && (t.eltsgn = e.eltsgn), e.elttype && (t.elttype = e.elttype), e.at && (t.at = e.at, t.indexWhere = e.indexWhere ?? Oh), t;
        }
        function Ze(e, t) {
          let i = e.every((n) => n.isCanonical) ? e : e.map((n) => n.canonical);
          if (t) {
            let n = (s) => s.symbol === "Nothing" || s.operator === t || s.operator === "Sequence";
            if (i.every((s) => !n(s))) return i;
            let a = [];
            for (let s of i) s.symbol !== "Nothing" && (s.ops && (s.operator === t || s.operator === "Sequence") ? a.push(...Ze(s.ops, t)) : a.push(s));
            return a;
          }
          if (i.every((n) => !(n.symbol === "Nothing" || n.operator === "Sequence"))) return i;
          let r = [];
          for (let n of i) n.symbol !== "Nothing" && (n.ops && n.operator === "Sequence" ? r.push(...Ze(n.ops, t)) : r.push(n));
          return r;
        }
        function Hi(e, t) {
          if (!t || e.every((r) => !r.ops || r.operator !== t)) return e;
          let i = [];
          for (let r of e) !r.ops || r.operator !== t ? i.push(r) : i.push(...Hi(r.ops, t));
          return i.length, e.length, i.length === e.length ? e : i;
        }
        function yl(e) {
          if (e.every((i) => i.operator !== "Sequence" && i.operator !== "Delimiter")) return e;
          let t = [];
          for (let i of e) if (!i.isValid) t.push(i);
          else if (i.operator === "Delimiter") if (i.op1.operator === "Sequence") {
            let r = i.op1.ops ?? [];
            r.length === 0 ? t.push(i.engine.box(["Tuple"])) : t.push(...yl(r));
          } else t.push(i.op1);
          else i.operator === "Sequence" ? i.ops && t.push(...i.ops) : t.push(i);
          return t;
        }
        function Mr(e, t) {
          if (e === t) return !0;
          if (e.ops) return e.operator !== t.operator || e.nops !== t.nops ? !1 : e.ops.every((i, r) => Mr(i, t.ops[r]));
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
        function vl(e, t) {
          var n, a, s, o, l, u, f, h, m, x;
          if ((n = e.operatorDefinition) != null && n.eq) {
            let k = e.operatorDefinition.eq(e, e.engine.box(t));
            if (k !== void 0) return k;
          }
          if (typeof t != "number" && ((a = t.operatorDefinition) != null && a.eq)) {
            let k = t.operatorDefinition.eq(t, e);
            if (k !== void 0) return k;
          }
          e = e.N();
          let i = typeof t != "number" ? t.N() : e.engine.box(t);
          if (e.ops || i.ops) {
            let k = (o = (s = e.operatorDefinition) == null ? void 0 : s.eq) == null ? void 0 : o.call(s, e, i);
            return k !== void 0 || (k = (u = (l = i.operatorDefinition) == null ? void 0 : l.eq) == null ? void 0 : u.call(l, i, e), k !== void 0) ? k : e.isSame(i) ? !0 : e.unknowns.length === 0 && i.unknowns.length === 0 ? e.isFinite && i.isFinite ? bl(e.sub(i).simplify().N()) : e.isNaN || i.isNaN ? !1 : !!(e.isInfinity && i.isInfinity && e.sgn === i.sgn) : (e = e.expand().simplify(), i = i.expand().simplify(), Bh(e, i) ? Mr(e, i) : void 0);
          }
          if (e.symbol) {
            let k = (h = (f = e.valueDefinition) == null ? void 0 : f.eq) == null ? void 0 : h.call(f, i);
            if (k !== void 0) return k;
          }
          if (i.symbol) {
            let k = (x = (m = i.valueDefinition) == null ? void 0 : m.eq) == null ? void 0 : x.call(m, e);
            if (k !== void 0) return k;
          }
          if (e.symbol && i.symbol) return e.symbol === i.symbol;
          let r = e.engine;
          if (e.isNumberLiteral && i.isNumberLiteral) return e.isFinite && i.isFinite ? bl(e.sub(i)) : e.isNaN || i.isNaN ? !1 : !!(e.isInfinity && i.isInfinity && e.sgn === i.sgn);
          if (r.ask(r.box(["Equal", e, i])).length > 0) return !0;
          if (r.ask(r.box(["NotEqual", e, i])).length > 0) return !1;
          if (!(e.unknowns.length > 0 || i.unknowns.length > 0)) return Mr(e, i);
        }
        function Tn(e, t) {
          var i, r, n, a, s, o;
          if (e.isNumberLiteral) {
            if (typeof t != "number" && typeof t.numericValue == "number" && (t = t.numericValue), typeof t == "number") {
              if (t === 0) {
                let f = e.sgn;
                return f === void 0 ? void 0 : f === "zero" ? "=" : f === "positive" ? ">" : f === "negative" ? "<" : f === "non-negative" ? ">=" : f === "non-positive" ? "<=" : void 0;
              }
              if (e.isNumberLiteral) {
                let f = e.numericValue;
                return typeof f == "number" ? Math.abs(f - t) <= e.engine.tolerance ? "=" : f < t ? "<" : ">" : f.eq(t) ? "=" : f.lt(t) ? "<" : ">";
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
        function bl(e) {
          if (!e.isNumberLiteral) return !1;
          let t = e.numericValue, i = e.engine;
          return typeof t == "number" ? i.chop(t) === 0 : t.isZeroWithTolerance(i.tolerance);
        }
        function Bh(e, t) {
          let i = e.unknowns, r = t.unknowns;
          if (i.length !== r.length) return !1;
          for (let n of i) if (!r.includes(n)) return !1;
          return !0;
        }
        function st(e) {
          if (e) {
            if (e.operator === "Function" && e.isCanonical || e.symbol) return e;
            if (e.operator === "BuiltinFunction") return e.op1;
            if (e.operator === "Delimiter") {
              if (e.op1.operator === "Sequence") if (e.op1.nops === 1) e = e.op1;
              else return st(e.engine._fn("Block", e.op1.ops, { canonical: !1 }));
              return st(e.op1);
            }
            if (e.operator === "Function") return An(e.engine, e.ops);
            if (e.operator) {
              e.operator;
              let t = e.engine, i = e.subs({ _: "_1" }), r = 1, n = [];
              for (; r < 10; ) i.has(`_${r}`) && n.push(i.engine.symbol(`_${r}`, { canonical: !1 })), r++;
              if (n.length === 0) {
                i.operator !== "Block" ? i = t.function("Block", [i]) : i = i.canonical;
                let a = i.unknowns;
                a.length > 0 && (n = a.map((s) => t.symbol(s, { canonical: !1 })));
              }
              return An(t, [i, ...n]);
            }
          }
        }
        function An(e, t) {
          if (t.length === 0) return;
          let i = t[0].operator === "Block" ? t[0].canonical : e.function("Block", [t[0]]), r = t.slice(1).map((n) => n.symbol ? n : e.error("expected-a-symbol", n.toString()));
          i.isScoped;
          for (let n of r) n.symbol && !i.localScope.bindings.has(n.symbol) && e.declare(n.symbol, { inferred: !0, type: "unknown" }, i.localScope);
          return e._fn("Function", [i, ...r]);
        }
        function Pi(e, t) {
          var r;
          return ((r = za(e)) == null ? void 0 : r(t)) || e.engine.function("Apply", [e, ...t]);
        }
        function za(e) {
          let t = e.engine;
          if (e.symbol) return (a) => t.function(e.symbol, a).evaluate();
          let i = st(e);
          if (!i) throw new Error("Invalid function literal");
          if (e = i, e.operator, e.isCanonical, e.ops, e.ops.length === 1) return e.ops[0], () => e.ops[0].evaluate();
          let [r, ...n] = e.ops;
          return r.isScoped, (a) => {
            if (a.length > n.length) throw new Error(`Too many arguments for function "${e.toString()}": expected ${n.length}, got ${a.length}`);
            if (t.strict && !a.every((o) => o.isValid)) return;
            if (a.length < n.length) {
              let o = /* @__PURE__ */ new Set([...r.symbols, ...n.map((h) => h.symbol)]), l = n.slice(a.length).map((h, m) => {
                let x = `_${m + 1}`, k = 0;
                for (; o.has(x); ) x = `_${m + 1}_${k++}`;
                return o.add(x), t.symbol(x, { canonical: !1 });
              }), u = Object.fromEntries(n.slice(a.length).map((h, m) => [h.symbol, l[m]])), f = r.evaluate({ withArguments: Object.fromEntries(n.slice(0, a.length).map((h, m) => [h.symbol, a[m]])) }).subs(u);
              return t.function("Function", [f, ...l]);
            }
            let s = r.evaluate({ withArguments: Object.fromEntries(n.map((o, l) => [o.symbol, a[l].evaluate()])) });
            return s.isValid ? s : void 0;
          };
        }
        function Le(e) {
          return za(e) ?? ((t) => e.engine.function("Apply", [e, ...t]).evaluate());
        }
        function Zh(e) {
          let t = za(e), i = e.engine;
          return t ? (r) => {
            var n;
            return ((n = t([i.number(r)])) == null ? void 0 : n.re) ?? NaN;
          } : (r) => i.function("Apply", [e, i.number(r)]).evaluate().re;
        }
        function xl(e, t) {
          typeof e == "string" && e.length > 0;
          let i = t;
          for (; i; ) {
            let r = i.bindings.get(e);
            if (r) return r;
            i = i.parent;
          }
        }
        function Ir(e, t) {
          for (; t !== BigInt(0); ) [e, t] = [t, e % t];
          return e < 0 ? -e : e;
        }
        function Gh(e, t) {
          return e * t / Ir(e, t);
        }
        function* Fa(e) {
          if (e < 0) return BigInt(0);
          if (e < 10) return BigInt([1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][Number(e)]);
          if (e % BigInt(2) === BigInt(1)) return e * (yield* Fa(e - BigInt(1)));
          let t = e, i = e, r = e, n = 0;
          for (; t > 2; ) t -= BigInt(2), i += t, r *= i, n += 1, (n % 5e4 === 0 || n > 1e4 && n % 500 === 0) && (yield r);
          return r;
        }
        function Ki(e) {
          return e !== null && Array.isArray(e);
        }
        function Pe(e) {
          return e !== null && Array.isArray(e) && typeof e[0] == "number";
        }
        function Nl(e) {
          return e !== null && Array.isArray(e) && typeof e[0] == "bigint";
        }
        function bi(e) {
          return e[0] == 0;
        }
        function _l(e) {
          return e[0] > 0;
        }
        function _t(e) {
          return e[0] == e[1];
        }
        function Ra(e) {
          return e[0] === -e[1];
        }
        function $r(e) {
          return e[1] == 1;
        }
        function jh(e) {
          return Number(e[0]);
        }
        function Uh(e) {
          return Number(e[1]);
        }
        function Wh(e) {
          return Number(e[0]) / Number(e[1]);
        }
        function Cr(e, t) {
          if (typeof e[0] == "number" && !Number.isFinite(e[0])) return e;
          let i = t;
          if (i === null) return e;
          if (Nl(i)) return e = [BigInt(e[0]), BigInt(e[1])], [i[1] * e[0] + i[0] * e[1], i[1] * e[1]];
          if (!Number.isFinite(i[0])) return i;
          if (Nl(e)) {
            let r = [BigInt(i[0]), BigInt(i[1])];
            return [r[1] * e[0] + r[0] * e[1], r[1] * e[1]];
          }
          return [i[1] * e[0] + i[0] * e[1], i[1] * e[1]];
        }
        function Qi(e, t) {
          return Pe(e) && Pe(t) ? [e[0] * t[0], e[1] * t[1]] : Pe(e) ? [BigInt(e[0]) * t[0], BigInt(e[1]) * t[1]] : Pe(t) ? [BigInt(t[0]) * e[0], BigInt(t[1]) * e[1]] : [e[0] * t[0], e[1] * t[1]];
        }
        function En(e) {
          return [-e[0], e[1]];
        }
        function Jh(e) {
          return e[0] < 0 ? [-e[1], -e[0]] : [e[1], e[0]];
        }
        function Hh(e) {
          return [Number(e[0]), Number(e[1])];
        }
        function wl(e, t) {
          return Pe(e) && Pe(t) ? e[1] === 1 && t[1] === 1 ? [It(e[0], t[0]), 1] : [It(e[0], t[0]), wa(e[1], t[1])] : e[1] === 1 && t[1] === 1 ? [Ir(BigInt(e[0]), BigInt(t[0])), BigInt(1)] : [Ir(BigInt(e[0]), BigInt(t[0])), Gh(BigInt(e[1]), BigInt(t[1]))];
        }
        function Oa(e) {
          if (Pe(e)) {
            if (e[0] === 1 || e[1] === 1) return e;
            if (e[1] < 0 && (e = [-e[0], -e[1]]), !Number.isFinite(e[1])) return [0, 1];
            let n = It(e[0], e[1]);
            return n <= 1 ? e : [e[0] / n, e[1] / n];
          }
          e[1] < 0 && (e = [-e[0], -e[1]]);
          let t = Ir(e[0], e[1]), [i, r] = t <= 1 ? e : [e[0] / t, e[1] / t];
          return i <= Number.MAX_SAFE_INTEGER && i >= Number.MIN_SAFE_INTEGER && r <= Number.MAX_SAFE_INTEGER ? [Number(i), Number(r)] : [i, r];
        }
        function Kh(e) {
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
        var Ge = class {
          constructor() {
            b(this, "im");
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
        function Qh(e) {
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
        function Mn(e, t) {
          if (e = e.trim(), e.length === 0) return [NaN, ""];
          if (e.startsWith("+")) return Mn(e.slice(1), t);
          if (e.startsWith("-")) {
            let [n, a] = Mn(e.slice(1), t);
            return [-n, a];
          }
          let i = 10;
          if (typeof t == "string" && (t = t.toLowerCase()), e.startsWith("0x")) i = 16, e = e.slice(2);
          else if (e.startsWith("0b")) i = 2, e = e.slice(2);
          else {
            if (t === "roman") return Qh(e);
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
        function gt(e, t) {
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
        function Yh(e) {
          if (typeof e == "number") return Number.isInteger(e) ? BigInt(e) : null;
          if (e == null || !Ui(e)) return null;
          let t = hn(e) ? e.num : e;
          if (typeof t == "number") return Number.isInteger(t) ? BigInt(t) : null;
          if (typeof t != "string") return null;
          let i = t.toLowerCase().replace(/[nd]$/, "").replace(/[\u0009-\u000d\u0020\u00a0]/g, "");
          return i === "nan" || /^(infinity|\+infinity|oo|\+oo|-infinity|-oo)$/.test(i) ? null : Je(i);
        }
        function wt(e, t) {
          if (typeof e == "number") return isNaN(e) ? "NaN" : Number.isFinite(e) ? typeof t == "number" ? { num: e.toFixed(t) } : e : e < 0 ? "NegativeInfinity" : "PositiveInfinity";
          if (e >= Number.MIN_SAFE_INTEGER && e <= Number.MAX_SAFE_INTEGER) return Number(e);
          let i = gt(e);
          return Number(e).toString() === i ? Number(e) : { num: i };
        }
        var tt = class Nt extends Ge {
          constructor(i, r, n) {
            super();
            b(this, "__brand");
            b(this, "rational");
            b(this, "radical");
            b(this, "im", 0);
            b(this, "factory");
            b(this, "bignum");
            if (this.factory = r, this.bignum = n, typeof i == "number") {
              this.rational = [i, 1], this.radical = 1;
              return;
            }
            if (typeof i == "bigint") {
              this.rational = [i, BigInt(1)], this.radical = 1;
              return;
            }
            let a = i.rational ? [...i.rational] : [1, 1];
            this.rational = a, this.radical = i.radical ?? 1, this.radical <= de && this.radical >= 1, this.normalize();
          }
          get type() {
            return this.isNaN ? "number" : this.isPositiveInfinity || this.isNegativeInfinity ? "non_finite_number" : this.radical !== 1 ? (bi(this.rational), "finite_real") : $r(this.rational) ? "finite_integer" : "finite_rational";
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
            let i = (r) => $r(r) ? wt(r[0]) : ["Rational", wt(r[0]), wt(r[1])];
            return this.radical === 1 ? i(this.rational) : _t(this.rational) ? ["Sqrt", this.radical] : Ra(this.rational) ? ["Negate", ["Sqrt", this.radical]] : this.rational[0] == 1 ? ["Divide", ["Sqrt", this.radical], wt(this.rational[1])] : this.rational[0] == -1 ? ["Negate", ["Divide", ["Sqrt", this.radical], wt(this.rational[1])]] : ["Multiply", i(this.rational), ["Sqrt", this.radical]];
          }
          clone(i) {
            return new Nt(i, this.factory, this.bignum);
          }
          toString() {
            if (this.isZero) return "0";
            if (this.isOne) return "1";
            if (this.isNegativeOne) return "-1";
            let i = (n) => $r(n) ? gt(n[0]) : `${gt(n[0])}/${gt(n[1])}`;
            if (this.radical === 1) return i(this.rational);
            let r = (n) => `sqrt(${gt(n)})`;
            return _t(this.rational) ? r(this.radical) : Ra(this.rational) ? `-${r(this.radical)}` : this.rational[0] == 1 ? `${r(this.radical)}/${gt(this.rational[1])}` : this.rational[0] == -1 ? `-${r(this.radical)}/${gt(this.rational[1])}` : `${i(this.rational)}${r(this.radical)}`;
          }
          get sign() {
            return bi(this.rational) ? 0 : _l(this.rational) ? 1 : -1;
          }
          get re() {
            return Wh(this.rational) * Math.sqrt(this.radical);
          }
          get bignumRe() {
            let i, r = this.rational;
            return Pe(r) ? i = this.bignum(r[0]).div(r[1]) : i = this.bignum(r[0].toString()).div(this.bignum(r[1].toString())), this.radical === 1 ? i : i.mul(this.bignum(this.radical).sqrt());
          }
          get numerator() {
            return this.rational[1] == 1 ? this : this.clone({ rational: Pe(this.rational) ? [this.rational[0], 1] : [this.rational[0], BigInt(1)], radical: this.radical });
          }
          get denominator() {
            return Pe(this.rational) ? this.clone(this.rational[1]) : this.clone({ rational: [this.rational[1], BigInt(1)] });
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
              let [n, a] = _a(this.radical, 2);
              typeof this.rational[0] == "number" ? this.rational[0] *= n : this.rational = Qi(this.rational, [n, 1]), this.radical = a;
            }
            this.rational = Oa(this.rational);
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
            return bi(this.rational);
          }
          get isOne() {
            return !(this.rational[0] !== this.rational[1] || this.radical !== 1);
          }
          get isNegativeOne() {
            return !(this.rational[0] !== -this.rational[1] || this.radical !== 1);
          }
          sgn() {
            if (!Number.isNaN(this.rational[0])) return bi(this.rational) ? 0 : _l(this.rational) ? 1 : -1;
          }
          N() {
            return this.isZero || this.isOne || this.isNegativeOne ? this : this.rational[1] == 1 && this.radical === 1 ? this : this.factory(this.bignumRe);
          }
          neg() {
            return this.isZero ? this : this.clone({ rational: En(this.rational), radical: this.radical });
          }
          inv() {
            return this.isOne ? this : this.isNegativeOne ? this : this.clone({ rational: Pe(this.rational) ? [this.rational[1], this.rational[0] * this.radical] : [this.rational[1], this.rational[0] * BigInt(this.radical)], radical: this.radical });
          }
          add(i) {
            return typeof i == "number" ? i === 0 ? this : Number.isInteger(i) && this.radical === 1 ? this.clone({ rational: Pe(this.rational) ? [this.rational[0] + i * this.rational[1], this.rational[1]] : [this.rational[0] + BigInt(i) * this.rational[1], this.rational[1]] }) : this.factory(this.bignumRe).add(i) : i.isZero ? this : this.isZero ? i : i instanceof Nt ? this.radical === i.radical ? this.clone({ rational: Cr(this.rational, i.rational), radical: this.radical }) : this.factory(this.bignumRe).add(i) : i.add(this);
          }
          sub(i) {
            return this.add(i.neg());
          }
          mul(i) {
            return i === 0 ? this.clone(0) : i === 1 ? this : i === -1 ? this.neg() : typeof i == "number" ? Number.isInteger(i) ? this.clone({ rational: Pe(this.rational) ? [this.rational[0] * i, this.rational[1]] : [this.rational[0] * BigInt(i), this.rational[1]], radical: this.radical }) : this.factory(this.bignumRe).mul(i) : i instanceof he ? this.factory(i).mul(this) : i.im !== 0 ? i.mul(this) : i.isZero ? i : i.isOne ? this : i.isNegativeOne ? this.neg() : i.isNaN ? i : this.isZero ? this : this.isOne ? i : this.isNegativeOne ? i.neg() : i instanceof Nt ? this.clone({ rational: Qi(this.rational, i.rational), radical: this.radical * i.radical }) : i.mul(this);
          }
          div(i) {
            if (typeof i == "number") return i === 1 ? this : i === -1 ? this.neg() : i === 0 ? this.clone(NaN) : this.clone({ rational: Pe(this.rational) ? [this.rational[0], this.rational[1] * i] : [this.rational[0], this.rational[1] * BigInt(i)], radical: this.radical });
            if (i.isOne) return this;
            if (i.isNegativeOne) return this.neg();
            if (this.isZero) return i.isZero ? this.clone(NaN) : i.isNaN ? i : this;
            if (i.isNaN) return i;
            if (i.isZero) return this.clone(this.sign * (1 / 0));
            if (!(i instanceof Nt)) return this.factory(this.bignumRe).div(i);
            if (i.im !== 0) return this.factory(this.bignumRe).div(i);
            let r;
            if (Pe(this.rational) && Pe(i.rational)) {
              let [n, a] = this.rational, [s, o] = i.rational;
              r = [n * o, a * s * i.radical];
            } else r = Qi(this.rational, [BigInt(i.rational[1]), BigInt(i.rational[0]) * BigInt(i.radical)]);
            return this.clone({ rational: r, radical: this.radical * i.radical });
          }
          pow(i) {
            if (this.isNaN) return this;
            if (typeof i == "number" && isNaN(i)) return this.clone(NaN);
            if (i instanceof Ge) {
              if (i.isNaN) return this.clone(NaN);
              if (i.isZero) return this.clone(1);
              if (i.isOne) return this;
              if (i.im) i = { re: i.re, im: i.im };
              else {
                if (i instanceof Nt && i.radical === 1 && i.rational[0] == 1) return this.root(i.rational[0]);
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
            if (this.radical > de || this.rational[0] > de || this.rational[0] < -de || this.rational[1] > de) return this.factory(this.bignumRe).pow(i);
            if (this.sign < 0) {
              if (Number.isInteger(i)) {
                let r = i % 2 === 0 ? 1 : -1;
                return this.clone({ rational: Pe(this.rational) ? [r * (-this.rational[0]) ** i, this.rational[1] ** i] : [BigInt(r) * (-this.rational[0]) ** BigInt(i), this.rational[1] ** BigInt(i)], radical: this.radical ** i });
              }
              return this.factory({ im: (-this.re) ** i });
            } else if (Number.isInteger(i)) return this.clone({ rational: Pe(this.rational) ? [this.rational[0] ** i, this.rational[1] ** i] : [BigInt(this.rational[0]) ** BigInt(i), this.rational[1] ** BigInt(i)], radical: this.radical ** i });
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
            if (this.radical > de || this.rational[0] > de || this.rational[0] < -de || this.rational[1] > de) return this.factory(this.bignumRe).root(i);
            if (this.rational[1] == 1) {
              let r = Math.pow(this.rational[0], 1 / i);
              if (Number.isInteger(r)) return this.clone(r);
            }
            return this.factory(this.bignumRe).root(i);
          }
          sqrt() {
            if (this.isZero || this.isOne) return this;
            if (this.radical === 1) if (Pe(this.rational)) {
              let [i, r] = this.rational;
              return i * r > de ? this.factory(this.bignumRe).sqrt() : i > 0 ? this.clone({ radical: i * r, rational: [1, r] }) : this.factory({ im: Math.sqrt(-i * r) / r });
            } else return this.factory(this.bignumRe).sqrt();
            if (this.sign > 0) {
              let i = Math.sqrt(this.re);
              if (Number.isInteger(i)) return this.clone(i);
            }
            return this.factory(this.bignumRe).sqrt();
          }
          gcd(i) {
            if (!(i instanceof Nt)) return i.gcd(this);
            if (this.isOne || i.im !== 0 || i.isOne) return this.clone(1);
            let r = wl(this.rational, i.rational), n = It(this.radical, i.radical);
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
            return typeof i == "number" ? this.radical === 1 && $r(this.rational) && this.rational[0] == i : i instanceof Nt ? this.radical === i.radical && this.rational[0] == i.rational[0] && this.rational[1] == i.rational[1] : i.im === 0 && i.re === this.re;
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
              for (let f of i) u = u.add(f);
              return [u];
            }
            let a = 0, s = [0, 1], o = [];
            for (let u of i) {
              if (u.isNaN) return [new Nt(NaN, r, n)];
              if (!u.isZero) if (a += u.im, u instanceof Nt) {
                let f = u.rational;
                if (u.radical === 1) s = Cr(s, f);
                else {
                  let h = o.findIndex((m) => m.radical === u.radical);
                  h === -1 ? o.push({ multiple: f, radical: u.radical }) : o[h].multiple = Cr(o[h].multiple, f);
                }
              } else F(u.type, "integer"), s = Cr(s, [u.re, 1]);
            }
            if (bi(s) && o.length === 0) return a === 0 ? [new Nt(0, r, n)] : [r({ im: a })];
            let l = [];
            return a !== 0 && l.push(r({ im: a })), o.length === 0 ? l.push(new Nt({ rational: s }, r, n)) : (o.push({ multiple: s, radical: 1 }), l.push(...o.map((u) => new Nt({ rational: u.multiple, radical: u.radical }, r, n)))), l;
          }
        };
        function xi(e) {
          let t = e.numericValue;
          if (t === null || typeof t == "number" && !Number.isFinite(t) || t instanceof Ge && (t.isNaN || t.isPositiveInfinity || t.isNegativeInfinity)) return;
          if (typeof t == "number") return Number.isInteger(t) ? [t, 1] : void 0;
          let i = t.type;
          if (i !== "finite_integer" && i !== "finite_rational" || t.im !== 0) return;
          if (t instanceof tt) return t.radical !== 1 ? void 0 : t.rational;
          let r = t.bignumRe;
          if (r !== void 0 && Number.isInteger(r)) return [Je(r), BigInt(1)];
          let n = t.re;
          if (Number.isInteger(n)) return [n, 1];
        }
        function Yi(e) {
          if (e == null) return null;
          if (typeof e == "bigint") return e;
          if (typeof e == "number" && Number.isInteger(e)) return BigInt(e);
          if (sr(e)) {
            let t = e.numericValue;
            if (t === null) return null;
            if (typeof t == "number") return Number.isInteger(t) ? BigInt(t) : null;
            if (t.im !== 0) return null;
            let i = t.bignumRe;
            return i != null && i.isInteger() ? Je(i) : Number.isInteger(t.re) ? BigInt(t.re) : null;
          }
          return e instanceof he || typeof e == "string" ? Je(e) : e instanceof j ? e.im === 0 ? Je(e.re) : null : Yh(e);
        }
        function kl(e) {
          if (e == null) return null;
          let t = typeof e == "number" ? e : e.numericValue;
          if (t === null) return null;
          if (typeof t == "number") return e.engine.bignum(t);
          if (t.im !== 0) return null;
          let i = t.bignumRe ?? t.re;
          return typeof i == "number" && isNaN(i) ? null : e.engine.bignum(i);
        }
        function ze(e) {
          if (e == null) return null;
          if (typeof e == "number") return Number.isInteger(e) && e >= -de && e <= de ? e : null;
          let t = e.numericValue;
          if (t === null) return null;
          if (typeof t == "number") return Number.isInteger(t) && t >= -de && t <= de ? t : null;
          if (t.im !== 0) return null;
          let i = t.re;
          return Number.isInteger(i) && i >= -de && i <= de ? Number(i) : null;
        }
        function ue(e) {
          let t = (e == null ? void 0 : e.numericValue) ?? void 0;
          return t === void 0 ? null : Math.round(typeof t == "number" ? t : t.re);
        }
        function je(e) {
          if (e == null) return null;
          let t = e.numericValue;
          if (t === null) return null;
          if (typeof t == "number") return BigInt(Math.round(t));
          let i = t.bignumRe ?? t.re;
          return typeof i == "number" ? BigInt(Math.round(i)) : Je(i.round());
        }
        function vt(e) {
          if (e.symbol && !e.isConstant) return 1;
          if (e.operator === "Power" && e.op2.isNumberLiteral) {
            if (vt(e.op1) === 0) return 0;
            let t = ze(e.op2);
            return t !== null && t > 0 ? t : 0;
          }
          if (e.operator === "Multiply") {
            let t = 0;
            for (let i of e.ops) {
              let r = vt(i);
              t = t + r;
            }
            return t;
          }
          if (e.operator === "Add" || e.operator === "Subtract") {
            let t = 0;
            for (let i of e.ops) t = Math.max(t, vt(i));
            return t;
          }
          return e.operator === "Negate" || e.operator === "Divide" ? vt(e.op1) : 0;
        }
        function jt(e) {
          if (e.symbol && !e.isConstant) return 1;
          if (e.operator === "Power" && e.op2.isNumberLiteral) {
            if (jt(e.op1) === 0) return 0;
            let t = ze(e.op2);
            return t !== null && t > 0 ? t : 0;
          }
          if (e.operator === "Multiply" || e.operator === "Add" || e.operator === "Subtract") {
            let t = 0;
            for (let i of e.ops) t = Math.max(t, vt(i));
            return t;
          }
          return e.operator === "Negate" || e.operator === "Divide" ? jt(e.op1) : 0;
        }
        function Sl(e) {
          return e.symbol && !e.isConstant ? e.symbol : e.ops ? e.ops.map((t) => Sl(t)).join(" ").trim() : "";
        }
        function Tl(e) {
          return Sl(e).split(" ").reverse().join(" ").trim();
        }
        function Te(e, t, i, r) {
          if (((e == null ? void 0 : e.numericValue) ?? null) === null) return;
          let n = e.engine, a;
          if (e.im !== 0) a = r == null ? void 0 : r(n.complex(e.re, e.im));
          else {
            let s = e.bignumRe;
            if (s !== void 0 && Ke(n) && i) a = i(s);
            else {
              let o = e.re;
              Ke(n) && i ? a = i(n.bignum(o)) : a = t(o);
            }
          }
          if (a !== void 0) return a instanceof j ? n.number(n._numericValue({ re: a.re, im: a.im })) : n.number(a);
        }
        function Li(e, t, i, r, n) {
          if (e.numericValue === null || t.numericValue === null) return;
          let a = e.engine, s;
          if ((e.im !== 0 || t.im !== 0) && (s = n == null ? void 0 : n(a.complex(e.re, e.im), a.complex(t.re, t.im))), s === void 0 && r) {
            let o = e.bignumRe, l = t.bignumRe;
            (o !== void 0 || l !== void 0) && (o ?? (o = a.bignum(e.re)), l ?? (l = a.bignum(t.re)), s = r(o, l));
          }
          if (s === void 0) {
            let o = e.re, l = t.re;
            !isNaN(o) && !isNaN(l) && (Ke(a) && r ? s = r(a.bignum(e.bignumRe ?? o), a.bignum(t.bignumRe ?? l)) : s = i(o, l));
          }
          if (s !== void 0) return s instanceof j ? a.number(a._numericValue({ re: a.chop(s.re), im: a.chop(s.im) })) : a.number(a.chop(s));
        }
        function Al(e) {
          return e.operator === "Sqrt" || e.operator === "Power" && e.op2.im === 0 && e.op2.re === 0.5 || e.operator === "Root" && e.op2.im === 0 && e.op2.re === 2;
        }
        function El(e) {
          if (Al(e)) return xi(e.op1) ?? null;
          if (e.operator === "Divide" && e.op1.is(1) && Al(e.op2)) {
            let t = e.op2.re;
            return Number.isInteger(t) ? [1, t] : null;
          }
          return null;
        }
        function Xi(e, t) {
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
          if (t.is(0.5)) return e.isCanonical ? qr(e, 2) : i._fn("Sqrt", [e], { canonical: !1 });
          let s = xi(t);
          return s !== void 0 && s[0] === 1 && s[1] !== 1 ? e.isCanonical ? qr(e, i.number(s[1])) : i._fn("Root", [e, i.number(s[1])], { canonical: !1 }) : n();
        }
        function qr(e, t) {
          let i = e.engine, r;
          if (typeof t == "number" ? r = t : t.isNumberLiteral && t.im === 0 && (r = t.re), r === 1) return e;
          if (r === 2) {
            if (e.isNumberLiteral && e.type.matches("rational") && e.re < de) {
              let n = e.sqrt();
              if (typeof n.numericValue == "number" || n.numericValue.isExact) return n;
            }
            return i._fn("Sqrt", [e], { canonical: e.isCanonical });
          }
          return i._fn("Root", [e, typeof t == "number" ? i.number(t) : t], { canonical: e.isCanonical && (typeof t == "number" || t.isCanonical) });
        }
        function ut(e, t, { numericApproximation: i }) {
          if (!e.isCanonical || typeof t != "number" && !t.isCanonical) return e.engine._fn("Power", [e, e.engine.box(t)], { canonical: !1 });
          if (i && e.isNumberLiteral) {
            if (typeof t == "number") return Te(e, (s) => Math.pow(s, t), (s) => s.pow(t), (s) => s.pow(t)) ?? ut(e, t, { numericApproximation: !1 });
            if (t.isNumberLiteral) return Li(e, t, (s, o) => Math.pow(s, o), (s, o) => s.pow(o), (s, o) => s.pow(o)) ?? ut(e, t, { numericApproximation: !1 });
          }
          let r = e.engine;
          typeof t != "number" && (t = t.canonical);
          let n = Xi(e, r.box(t));
          if (n.operator !== "Power") return n;
          let a = typeof t == "number" ? t : t.im === 0 ? t.re : void 0;
          if (e.symbol === "ComplexInfinity") return r.NaN;
          if (e.symbol === "ExponentialE") {
            let s = Zn(t);
            if (s !== void 0) {
              if (s = vu(s), s !== void 0) return r.function("Cos", [s]).add(r.function("Sin", [s]).mul(r.I)).simplify();
            } else {
              if (typeof t == "number") return r.number(r._numericValue(r.E.N().numericValue).pow(t));
              if (t.isNumberLiteral) return r.number(r._numericValue(r.E.N().numericValue).pow(t.numericValue));
            }
          }
          if (e.operator === "Power") {
            let [s, o] = e.ops;
            return ut(s, o.mul(t), { numericApproximation: i });
          }
          if (e.operator === "Divide") {
            let [s, o] = e.ops;
            return ut(s, t, { numericApproximation: i }).div(ut(o, t, { numericApproximation: i }));
          }
          if (e.operator === "Negate" && a !== void 0) return a % 2 === 0 ? ut(e.op1, t, { numericApproximation: i }) : ut(e.op1, t, { numericApproximation: i }).neg();
          if (e.operator === "Sqrt") return a === 2 ? e.op1 : a !== void 0 && a % 2 === 0 ? e.op1.pow(a / 2) : ut(e.op1, t, { numericApproximation: i }).sqrt();
          if (e.operator === "Exp") return ut(r.E, e.op1.mul(t), { numericApproximation: i });
          if (e.operator === "Multiply") {
            let s = e.ops.map((o) => ut(o, t, { numericApproximation: i }));
            return r._fn("Multiply", s);
          }
          if (typeof t != "number" && t.isNumberLiteral) {
            let s = xi(t);
            if (s !== void 0 && s[0] === 1) return Va(e, r.number(s[1]), { numericApproximation: i });
          }
          if (e.operator === "Root") {
            let [s, o] = e.ops;
            return ut(s, r.box(t).div(o), { numericApproximation: i });
          }
          if (e.isNumberLiteral && Number.isInteger(a)) {
            let s = e.numericValue;
            return typeof s == "number" ? Te(e, (o) => Math.pow(o, a), (o) => o.pow(a), (o) => o.pow(a)) ?? r._fn("Power", [e, r.box(t)]) : r.number(s.pow(a));
          }
          return r._fn("Power", [e, r.box(t)]);
        }
        function Va(e, t, { numericApproximation: i }) {
          var r, n;
          if (!e.isCanonical || !t.isCanonical) return e.engine._fn("Root", [e, t], { canonical: !1 });
          if (i && e.isNumberLiteral && t.isNumberLiteral) {
            let a = e.isNegative, s = t.isEven;
            return a && (e = e.neg()), Li(e, t, (o, l) => {
              let u = Math.pow(o, 1 / l);
              return a && !s ? -u : u;
            }, (o, l) => {
              let u = o.pow(l.pow(-1));
              return a && !s ? u.neg() : u;
            }, (o, l) => {
              let u = o.pow(typeof l == "number" ? 1 / l : l.inverse());
              return a && !s ? u.neg() : u;
            }) ?? Va(e, t, { numericApproximation: !1 });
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
        var er = 1e5, Xh = { Sin: !0, Cos: !0, Tan: !0, Cot: !0, Sec: !0, Csc: !0, Sinh: !0, Cosh: !0, Tanh: !0, Coth: !0, Sech: !0, Csch: !0, Arcsin: !0, Arccos: !0, Arctan: !0, Arccot: !0, Arcsec: !0, Arccsc: !0, Arcsinh: !0, Arccosh: !0, Arctanh: !0, Arccoth: !0, Arccsch: !0, Arcsech: !0 };
        function em(e) {
          return !e || typeof e != "string" ? !1 : e in Xh;
        }
        function Ba(e, t) {
          let i = vt(e), r = vt(t);
          if (i !== r) return r - i;
          let n = jt(e), a = jt(t);
          if (n !== a) return a - n;
          let s = Tl(e), o = Tl(t);
          if (s || o) {
            if (!s) return 1;
            if (!o || s < o) return -1;
            if (s > o) return 1;
          }
          return it(e, t);
        }
        var Ml = ["integer", "rational", "radical", "real", "complex", "constant", "symbol", "multiply", "divide", "add", "trig", "fn", "power", "string", "other"];
        function Il(e) {
          if (typeof e.numericValue == "number") return Number.isInteger(e.numericValue) ? "integer" : "real";
          if (e.numericValue) {
            let t = e.numericValue.type;
            return t === "integer" || t === "finite_integer" ? "integer" : t === "rational" || t === "finite_rational" ? "rational" : t === "real" || t === "finite_real" ? "real" : t === "complex" || t === "finite_complex" || t === "imaginary" || t === "finite_number" ? "complex" : t === "non_finite_number" ? "constant" : t === "number" ? "real" : "other";
          }
          return e.symbol === "ImaginaryUnit" ? "complex" : El(e) ? "radical" : e.symbol && e.isConstant ? "constant" : e.symbol ? "symbol" : em(e.operator) ? "trig" : e.operator === "Add" ? "add" : e.operator === "Power" || e.operator === "Root" ? "power" : e.operator === "Multiply" || e.operator === "Negate" ? "multiply" : e.operator === "Divide" ? "divide" : e.operator === "Rational" ? "rational" : e.operator === "Complex" ? e.im !== 0 ? "complex" : "real" : e.operator === "Sqrt" ? e.op1.isNumberLiteral && (e.op1.isInteger || e.op1.isRational) ? "radical" : "power" : e.ops ? "fn" : e.string ? "string" : "other";
        }
        function it(e, t) {
          var n, a;
          if (e === t) return 0;
          let i = Il(e), r = Il(t);
          if (i !== r) return Ml.indexOf(i) - Ml.indexOf(r);
          if (i === "complex") {
            let [s, o] = Cl(e), [l, u] = Cl(t);
            return o !== u ? o - u : s - l;
          }
          if (i === "integer" || i === "rational" || i === "real") {
            let s = e.numericValue, o = t.numericValue;
            s === null && e.operator === "Rational" && (s = e.op1.re / e.op2.re), o === null && t.operator === "Rational" && (o = t.op1.re / t.op2.re);
            let l = typeof s == "number" ? s : s.re, u = typeof o == "number" ? o : o.re;
            return l - u;
          }
          if (i === "radical") return it(e.op1, t.op1);
          if (i === "constant" || i === "symbol") return e.symbol === t.symbol ? 0 : e.symbol > t.symbol ? 1 : -1;
          if (i === "add") {
            let s = e.ops, o = t.ops;
            if (s.length !== o.length) return o.length - s.length;
            for (let l = 0; l < s.length; l++) {
              let u = it(s[l], o[l]);
              if (u !== 0) return u;
            }
            return 0;
          }
          if (i === "power") {
            let s = vt(e), o = vt(t);
            if (s !== o) return o - s;
            let l = jt(e), u = jt(t);
            return l !== u ? l - u : it(e.op1, t.op1);
          }
          if (i === "multiply") {
            let s = vt(e), o = vt(t);
            if (s !== o) return o - s;
            let l = jt(e), u = jt(t);
            if (l !== u) return l - u;
            let f = e.ops, h = t.ops;
            if (f.length !== h.length) return h.length - f.length;
            for (let m = 0; m < f.length; m++) {
              let x = it(f[m], h[m]);
              if (x !== 0) return x;
            }
            return 0;
          }
          if (i === "divide") {
            let s = vt(e.op1), o = vt(t.op1);
            if (s !== o) return o - s;
            let l = jt(e.op1), u = jt(t.op1);
            if (l !== u) return l - u;
            let f = it(e.op1, t.op1);
            return f !== 0 ? f : it(e.op2, t.op2);
          }
          if (i === "fn" || i === "trig") {
            if (e.operator == t.operator && e.nops === 1 && t.nops === 1) return it(e.op1, t.op1);
            let s = ((n = e.operatorDefinition) == null ? void 0 : n.complexity) ?? er, o = ((a = t.operatorDefinition) == null ? void 0 : a.complexity) ?? er;
            return s === o ? e.operator === t.operator ? Ga(e) - Ga(t) : e.operator < t.operator ? 1 : -1 : s - o;
          }
          return i === "string" ? e.string === t.string ? 0 : t.string < e.string ? -1 : 1 : (e.complexity ?? er) - (t.complexity ?? er);
        }
        function $l(e, { recursive: t = !1 }) {
          if (e.isCanonical || !e.ops) return e;
          let i = e.ops;
          return t && (i = i.map((r) => $l(r, { recursive: t }))), i = Za(e.operator, i), e.engine._fn(e.operator, i, { canonical: !1 });
        }
        function Za(e, t) {
          if (t.length === 0) return t;
          let i = t[0].engine;
          if (e === "Add") return [...t].sort(Ba);
          if (e === "Multiply") return [...t].sort(it);
          let r = i.lookupDefinition(e);
          return !r || !Oe(r) || !r.operator.commutative ? t : r.operator.commutativeOrder ? [...t].sort(r.operator.commutativeOrder) : [...t].sort(it);
        }
        function Ga(e) {
          return e.ops ? 1 + [...e.ops].reduce((t, i) => t + Ga(i), 0) : 1;
        }
        function Cl(e) {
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
        var tm = /* @__PURE__ */ new Set(["engine", "name", "description", "examples", "wikidata", "url", "lazy", "scoped", "broadcastable", "associative", "commutative", "commutativeOrder", "idempotent", "involution", "pure", "inferredSignature", "signature", "type", "sgn", "even", "complexity", "canonical", "evaluate", "evaluateAsync", "evalDimension", "compile", "eq", "neq", "cmp", "collection"]), ja = class {
          constructor(e, t, i) {
            b(this, "engine");
            b(this, "name");
            b(this, "description");
            b(this, "url");
            b(this, "wikidata");
            b(this, "broadcastable", !1);
            b(this, "associative", !1);
            b(this, "commutative", !1);
            b(this, "commutativeOrder");
            b(this, "idempotent", !1);
            b(this, "involution", !1);
            b(this, "pure", !0);
            b(this, "complexity", er);
            b(this, "lazy", !1);
            b(this, "scoped", !1);
            b(this, "signature");
            b(this, "inferredSignature", !0);
            b(this, "type");
            b(this, "sgn");
            b(this, "eq");
            b(this, "neq");
            b(this, "even");
            b(this, "canonical");
            b(this, "evaluate");
            b(this, "evaluateAsync");
            b(this, "evalDimension");
            b(this, "compile");
            b(this, "collection");
            this.name = t, this.engine = e, i.signature ? (this.inferredSignature = !1, this.signature = i.signature instanceof Y ? i.signature : new Y(i.signature, e._typeResolver)) : this.signature = new Y("(any*) -> unknown"), this.update(i), e.listenToConfigurationChange(this);
          }
          toJSON() {
            let e = { name: this.name };
            return this.wikidata && (e.wikidata = this.wikidata), this.description && (e.description = this.description), this.url && (e.url = this.url), e.broadcastable = this.broadcastable, e.associative = this.associative, e.commutative = this.commutative, e.idempotent = this.idempotent, e.involution = this.involution, e.pure = this.pure, e.lazy = this.lazy, e.complexity = this.complexity, e.scoped = this.scoped, e.signature = this.signature.toString(), e.inferredSignature = this.inferredSignature, this.collection && (e.collection = this.collection), e;
          }
          infer(e) {
            let t = new Y(e, this.engine._typeResolver);
            if (!t.matches(this.signature)) throw new Error(`Operator Definition "${this.name}": inferred signature "${t}" does not match current signature "${this.signature}"`);
            this.inferredSignature && (this.signature = t);
          }
          update(e) {
            if (this.engine.strict) {
              for (let n in e) if (!tm.has(n)) throw new Error(`Operator Definition "${this.name}": unexpected key "${n}"`);
            }
            if ("name" in e && e.name !== this.name) throw new Error(`Operator Definition "${this.name}": cannot change name to "${e.name}"`);
            if ("engine" in e && e.engine !== this.engine) throw new Error(`Operator Definition "${this.name}": cannot change engine`);
            this.lazy = e.lazy ?? this.lazy, this.scoped = e.scoped ?? this.scoped;
            let t = e.idempotent ?? this.idempotent, i = e.involution ?? this.involution;
            if (t && i) throw new Error(`Operator Definition "${this.name}": the 'idempotent' and 'involution' flags are mutually exclusive`);
            if (this.idempotent = t, this.involution = i, this.description = e.description ?? this.description, this.collection = e.collection ?? this.collection, this.url = e.url ?? this.url, this.wikidata = e.wikidata ?? this.wikidata, this.broadcastable = e.broadcastable ?? this.broadcastable, this.associative = e.associative ?? this.associative, this.commutative = e.commutative ?? this.commutative, this.commutativeOrder = e.commutativeOrder ?? this.commutativeOrder, this.commutativeOrder && !this.commutative) throw new Error(`Operator Definition "${this.name}": the 'commutativeOrder' handler requires the 'commutative' flag`);
            if (e.canonical && (e.associative || e.commutative || e.idempotent || e.involution)) throw new Error(`Operator Definition "${this.name}": the 'canonical' handler is incompatible with the 'associative', 'commutative', 'idempotent', and 'involution' flags`);
            if (this.pure = e.pure ?? this.pure, this.complexity = e.complexity ?? this.complexity, e.signature) {
              let n = e.signature, a = e.signature instanceof Y ? e.signature : this.engine.type(e.signature);
              if (n && !a.matches(this.engine.type(n))) throw a.matches(this.engine.type(n)), new Error(`Operator Definition "${this.name}": signature "${a}" does not match "${n}"`);
              this.signature = a, "inferredSignature" in e && (this.inferredSignature = e.inferredSignature);
            }
            if (this.type = e.type ?? this.type, this.evaluateAsync = e.evaluateAsync ?? this.evaluateAsync, this.canonical = e.canonical ?? this.canonical, this.evalDimension = e.evalDimension ?? this.evalDimension, this.sgn = e.sgn ?? this.sgn, this.even = e.even ?? this.even, this.compile = e.xcompile ?? this.compile, this.eq = e.eq ?? this.eq, this.neq = e.neq ?? this.neq, this.scoped = e.scoped ?? this.scoped, this.lazy = e.lazy ?? this.lazy, e.collection && (this.collection = gl(e.collection)), this.collection) {
              let n = gi(this.signature.type);
              if (!n) throw new Error(`Operator Definition "${this.name}": a collection handler is defined, but the signature "${this.signature}" does not have a result type`);
              if (!F(n, "collection")) throw new Error(`Operator Definition "${this.name}": a collection handler is defined, but the signature "${this.signature}" is not a collection type`);
              if (F(n, "indexed_collection") && !this.collection.at) throw new Error(`Operator Definition "${this.name}" returns an indexed collection, but the 'at' handler is missing`);
            }
            let r;
            if (e.evaluate && typeof e.evaluate != "function") {
              let n = this.scoped ? { parent: this.engine.context.lexicalScope, bindings: /* @__PURE__ */ new Map() } : void 0, a = this.engine.box(e.evaluate, { canonical: !1, scope: n });
              if (!a.isValid) throw Error(`Invalid function ${a.toString()}`);
              let s = Le(a);
              r = (o) => s(o), Object.defineProperty(r, "toString", { value: () => a.toString() });
            } else r = e.evaluate ?? this.evaluate;
            this.evaluate = r;
          }
          onConfigurationChange() {
          }
        };
        function zi(e) {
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
        var Ni = class extends Error {
          constructor({ message: t, value: i, cause: r } = {}) {
            super(t ?? "Operation canceled");
            b(this, "cause");
            b(this, "value");
            i && (this.value = i), this.cause = r, this.name = "CancellationError";
          }
        };
        async function In(e, t, i) {
          let r = performance.now();
          for (; ; ) {
            let n = performance.now(), a = 16;
            for (; performance.now() - n < a; ) {
              let { done: s, value: o } = e.next();
              if (s) return o;
              if (i != null && i.aborted) throw new Ni({ value: o, cause: i.reason });
              if (performance.now() - r >= t) throw new Ni({ value: o, cause: "timeout", message: `Timeout exceeded (${t}ms)` });
            }
            await new Promise((s) => setTimeout(s, 0));
          }
        }
        function $n(e, t) {
          let i = Date.now();
          for (; ; ) {
            let { done: r, value: n } = e.next();
            if (r) return n;
            if (Date.now() - i >= t) throw new Ni({ value: n, cause: "timeout", message: `Timeout exceeded (${t}ms)` });
          }
        }
        function oi(e, t, i) {
          return t.every((r) => r.isCanonical) ? t : t.map((r) => e.box(r, { scope: i }));
        }
        var Dr = 50, im = { List: { complexity: 8200, signature: "(any*) -> list", type: (e, { engine: t }) => ce(`list<${Y.widen(...e.map((i) => i.type))}>`), canonical: nm, lazy: !0, evaluate: (e, { engine: t, materialization: i }) => {
          if (i) return t._fn("List", Ua(e).map((r) => r.evaluate({ materialization: i })));
        }, eq: Dl, collection: La() }, Set: { complexity: 8200, signature: "(any*) -> set", type: (e, { engine: t }) => ce(`set<${Y.widen(...e.map((i) => i.type))}>`), canonical: am, eq: (e, t) => {
          if (e.operator !== t.operator || e.nops !== t.nops) return !1;
          let i = (r) => t.ops.some((n) => r.isSame(n));
          return e.ops.every(i);
        }, collection: { ...La(), at: void 0, indexWhere: void 0 } }, Tuple: { description: "A fixed number of heterogeneous elements", complexity: 8200, signature: "(any*) -> tuple", type: (e) => ce(`tuple<${e.map((t) => t.type).join(", ")}>`), canonical: (e, { engine: t }) => t.tuple(...e), eq: Dl, collection: { ...La(), keys: (e) => ["first", "second", "last"] } }, KeyValuePair: { description: "A key/value pair", complexity: 8200, signature: "(key: string, value: any) -> tuple<string, unknown>", type: ([e, t]) => ce(`tuple<string, ${t.type}>`), canonical: (e, { engine: t }) => {
          let [i, r] = vs(t, e, ["string", "any"]);
          return !i.isValid || !r.isValid ? t._fn("KeyValuePair", [i, r]) : t.tuple(i, r);
        } }, Single: { description: "A tuple with a single element", complexity: 8200, signature: "(value: any) -> tuple<any>", type: ([e]) => ce(`tuple<${e.type}>`), canonical: (e, { engine: t }) => t.tuple(...ci(t, e, 1)) }, Pair: { description: "A tuple of two elements", complexity: 8200, signature: "(first: any, second: any) -> tuple<any, any>", type: ([e, t]) => ce(`tuple<${e.type}, ${t.type}>`), canonical: (e, { engine: t }) => t.tuple(...ci(t, e, 2)) }, Triple: { description: "A tuple of three elements", complexity: 8200, signature: "(first: any, second: any, third: any) -> tuple<any, any, any>", type: ([e, t, i]) => ce(`tuple<${e.type}, ${t.type}, ${i.type}>`), canonical: (e, { engine: t }) => t.tuple(...ci(t, e, 3)) }, Range: { complexity: 8200, signature: "(number, number?, step: number?) -> indexed_collection<integer>", canonical: (e, { engine: t }) => e.length === 0 ? null : e.length === 1 ? t._fn("Range", [t.One, e[0].canonical]) : e.length === 2 ? t._fn("Range", [e[0].canonical, e[1].canonical]) : t._fn("Range", [e[0].canonical, e[1].canonical, e[2].canonical.evaluate()]), eq: (e, t) => {
          if (e.operator !== t.operator) return !1;
          let [i, r, n] = Ct(e), [a, s, o] = Ct(t);
          return i === a && r === s && n === o;
        }, collection: { isLazy: (e) => !0, count: (e) => {
          let [t, i, r] = Ct(e);
          return r === 0 ? 0 : !isFinite(t) || !isFinite(i) ? 1 / 0 : 1 + Math.max(0, Math.floor((i - t) / r));
        }, contains: (e, t) => {
          if (!t.type.matches("integer")) return !1;
          let i = t.re, [r, n, a] = Ct(e);
          return a === 0 ? !1 : a > 0 ? i >= r && i <= n : i <= r && i >= n;
        }, iterator: (e) => {
          let [t, i, r] = Ct(e), n = r === 0 ? 0 : Math.floor((i - t) / r) + 1, a = 1;
          return { next: () => a === n + 1 ? { value: void 0, done: !0 } : (a += 1, { value: e.engine.number(t + r * (a - 1 - 1)), done: !1 }) };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let [i, r, n] = Ct(e);
          if (!(t < 1 || t > 1 + (r - i) / n)) return e.engine.number(i + n * (t - 1));
        }, indexWhere: void 0, subsetOf: (e, t) => {
          var r;
          if (t.operator === "Range") {
            let [n, a, s] = Ct(e), [o, l, u] = Ct(t);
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
          let [t, i, r] = Ct(e);
          return r === 0 ? "zero" : r > 0 ? t <= i ? "positive" : "negative" : t >= i ? "positive" : "negative";
        }, elttype: (e) => "finite_integer" } }, Interval: { description: "A set of real numbers between two endpoints. The endpoints may or may not be included.", complexity: 8200, lazy: !0, signature: "(number, number) -> set<real>", canonical: ([e, t], { engine: i }) => {
          if (!e || !t) return null;
          let [r, n] = vs(i, [e.canonical, t.canonical], ["number", "number"]);
          return !r.isValid || !n.isValid ? null : i._fn("Interval", [r, n]);
        }, eq: (e, t) => {
          let i = zi(e), r = zi(t);
          return !i || !r ? !1 : i.start === r.start && i.end === r.end && i.openStart === r.openStart && i.openEnd === r.openEnd;
        }, collection: { count: (e) => 1 / 0, iterator: (e) => {
          let t = zi(e);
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
          let t = zi(e);
          return t ? t.openStart && t.start === t.end || t.openEnd && t.start === t.end ? !0 : t.openStart && t.openEnd ? !1 : t.start >= t.end : !1;
        }, isFinite: (e) => !1, contains: (e, t) => {
          let i = zi(e);
          return !i || i.openStart && t.isLessEqual(i.start) || i.openEnd && t.isGreaterEqual(i.end) ? !1 : t.isGreaterEqual(i.start) && t.isLessEqual(i.end);
        }, eltsgn: (e) => {
          let t = zi(e);
          if (!t || t.start === t.end) return "unsigned";
          if (t.start >= 0 && !t.openStart) return "non-negative";
          if (t.end <= 0 && !t.openEnd) return "non-positive";
          if (t.start > 0 && t.end > 0) return "positive";
          if (t.start < 0 && t.end < 0) return "negative";
        }, elttype: (e) => {
          let t = zi(e);
          return t ? isFinite(t.start) && isFinite(t.end) ? "finite_real" : "real" : "never";
        } } }, Linspace: { complexity: 8200, signature: "(start: number, end: number?, count: number?) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => {
          let t = e.op3.re;
          return isFinite(t) || (t = Dr), Math.max(0, Math.floor(t));
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.re, r = e.op2.re, n = e.op3.re;
          if (isFinite(n) || (n = Dr), !(!isFinite(i) || !isFinite(r)) && !(t < 1 || t > n)) return e.engine.number(i + (r - i) * (t - 1) / n);
        }, iterator: (e) => {
          let t = e.op1.re, i = e.op2.re, r;
          isFinite(i) ? r = Math.max(0, isFinite(e.op3.re) ? e.op3.re : Dr) : (i = t, t = 1, r = Dr);
          let n = 1;
          return { next: () => n === r + 1 ? { value: void 0, done: !0 } : (n += 1, { value: e.engine.number(t + (i - t) * (n - 1 - 1) / r), done: !1 }) };
        }, contains: (e, t) => {
          if (!t.type.matches("finite_real")) return !1;
          let i = t.re, r = e.op1.re, n = e.op2.re;
          if (i < r || i > n) return !1;
          let a = e.op3.re;
          if (isFinite(a) || (a = Dr), a === 0) return !1;
          let s = (n - r) / a;
          return (i - r) % s === 0;
        } } }, Contains: { description: "Return True if the collection contains the given value, False otherwise.", complexity: 8200, signature: "(collection, any) -> boolean", evaluate: ([e, t], { engine: i }) => e.xcontains(t) ? i.True : i.False }, Length: { complexity: 8200, signature: "(collection) -> integer", evaluate: ([e], { engine: t }) => e.isEmptyCollection ? t.Zero : t.number(e.xsize), sgn: ([e]) => e.isEmptyCollection ? "zero" : "positive" }, IsEmpty: { complexity: 8200, signature: "(collection) -> boolean", evaluate: ([e], { engine: t }) => e.isEmptyCollection ? t.True : t.False }, Map: { description: ["Return the collection where each element has been transformed by the mapping function.", "Equivalent to `[f(x) for x in xs]`."], complexity: 8200, lazy: !0, signature: "(collection, function) -> collection", type: (e) => e[0].type, canonical: (e, { engine: t }) => {
          var n;
          let i = rt(t, (n = e[0]) == null ? void 0 : n.canonical, "collection"), r = st(e[1]);
          return !i.isValid || !r ? null : t._fn("Map", [i, r]);
        }, collection: { isLazy: (e) => !0, count: (e) => e.op1.xsize, isEmpty: (e) => e.op1.isEmptyCollection, isFinite: (e) => e.op1.isFiniteCollection, iterator: (e) => {
          let t = Le(e.op2);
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
          if (i) return (r = Le(e.op2)) == null ? void 0 : r([i]);
        } } }, Filter: { description: ["Return the elements of the collection for which the predicate function returns True.", "Equivalent to `[x for x in xs if p(x)]`."], complexity: 8200, lazy: !0, signature: "(collection, predicate: function) -> collection", type: (e) => e[0].type, canonical: (e, { engine: t }) => {
          var n;
          let i = rt(t, (n = e[0]) == null ? void 0 : n.canonical, "collection"), r = st(e[1]);
          return !i.isValid || !r ? null : t._fn("Filter", [i, r]);
        }, collection: { isLazy: (e) => !0, count: (e) => 1 / 0, contains: (e, t) => {
          var i;
          return e.xcontains(t) ? ((i = Le(e.op2)([t])) == null ? void 0 : i.symbol) === "True" : !1;
        }, iterator: (e) => {
          let t = Le(e.op2);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op1.each(), r = 0, n = e.engine.iterationLimit;
          return { next: () => {
            for (; ; ) {
              let { value: a, done: s } = i.next();
              if (r += 1, r > n) throw new Ni({ cause: "iteration-limit-exceeded", message: `Iteration limit of ${n} exceeded while evaluating Filter()` });
              if (s) return { value: void 0, done: !0 };
              let o = t([a]);
              if (!o) throw new Error(`Invalid filter predicate. ${Jt(e.op2)}`);
              if (o.symbol === "True") return { value: a, done: !1 };
              if (o.symbol !== "False") throw new Error(`Filter predicate must return "True" or "False". ${Jt(e.op2)}`);
            }
          } };
        }, at: (e, t) => {
          var n;
          if (typeof t != "number" || !Number.isFinite(t) || t === 0) return;
          let i = Le(e.op2);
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
            } else if (s !== "False") throw new Error(`Filter predicate must return "True" or "False". ${Jt(e.op2)}`);
          }
        } } }, Reduce: { complexity: 8200, lazy: !0, signature: "(collection, function, initial:value?) -> value", canonical: (e, { engine: t }) => {
          var a;
          let i = rt(t, e[0], "collection"), r = st(e[1]);
          if (!i.isValid || !r) return null;
          let n = (a = e[2]) == null ? void 0 : a.canonical;
          return n != null && n.isValid ? t._fn("Reduce", [i, r, n]) : t._fn("Reduce", [i, r]);
        }, type: (e) => ce(gi(e[1].type.type) ?? "unknown"), evaluate: ([e, t, i], { engine: r }) => {
          if (!e.isFiniteCollection) return;
          if (i ?? (i = r.Nothing), i.type.matches("real") && e.type.matches(r.type("collection<real>"))) {
            let o = t.compile();
            if (!o) return;
            let l = i.re, u = !0;
            for (let f of e.each()) u ? l = f.re : l = o(l, f.re), u = !1;
            return r.box(l);
          }
          let n = Le(t), a = i, s = !0;
          for (let o of e.each()) s ? a = o : a = n([a, o]) ?? r.Nothing, s = !1;
          return a;
        } }, Join: { description: ["Join the elements of some collections into a flat collection."], complexity: 8200, signature: "(collection*) -> collection", type: om, collection: { isLazy: (e) => !0, count: (e) => {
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
        } }, Take: { description: ["Return `n` elements from a collection."], complexity: 8200, signature: "(xs: indexed_collection, count: number) -> indexed_collection", type: ([e]) => `list<${Yt(e.type.type)}>`, evaluate: (e, { engine: t, materialization: i }) => {
          if (!i) return;
          let r = t._fn("Take", e), n = Array.from(r.each());
          return t._fn("List", n);
        }, collection: { isLazy: (e) => !0, count: zl, isEmpty: (e) => {
          let [t, i] = e.ops;
          if (t.isEmptyCollection) return !0;
          if (t.isFiniteCollection === !1) return !1;
          let r = Math.max(0, ue(i) ?? 0), n = t.xsize;
          if (n !== void 0) return Number.isFinite(r) ? Math.min(n, r) === 0 : !1;
        }, isFinite: (e) => e.op1.isFiniteCollection, iterator: lm, at: (e, t) => {
          if (typeof t != "number" || t === 0) return;
          let i = Math.max(0, ue(e.op2) ?? 0);
          if (i === 0) return;
          if (t > 0) return t > i ? void 0 : e.op1.at(t);
          let r = zl(e);
          if (!(r === void 0 || r === 0) && !(t < -r)) return e.op1.at(r + t);
        } } }, Drop: { description: ["Return the collection without the first n elements."], complexity: 8200, signature: "(xs: indexed_collection, count: number) -> indexed_collection", type: ([e]) => `list<${Yt(e.type.type)}>`, collection: { isLazy: (e) => !0, count: (e) => {
          let [t, i] = e.ops, r = t.xsize;
          if (r === void 0) return;
          if (!Number.isFinite(r)) return 1 / 0;
          if (t.isEmptyCollection) return 0;
          let n = ue(i) ?? 0;
          return n >= r ? 0 : Math.max(0, r - n);
        }, isFinite: (e) => e.op1.isFiniteCollection, iterator: (e) => {
          let [t, i] = e.ops, r = ue(i) ?? 0;
          if (r <= 0) return t.each();
          let n = r + 1;
          return { next: () => {
            let a = e.op1.at(n++);
            return a === void 0 ? { value: void 0, done: !0 } : { value: a, done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number") return;
          let [i, r] = e.ops, n = ue(r) ?? 0;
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
        } } }, Slice: { description: ["Return a range of elements from an indexed collection.", "If the index is negative, it is counted from the end."], complexity: 8200, signature: "(value: indexed_collection, start: number, end: number) -> list", type: ([e]) => ce(`list<${Yt(e.type.type)}>`), collection: { isLazy: (e) => !0, count: (e) => {
          let t = ue(e.op2) ?? 1, i = e.op1.xsize;
          if (i === void 0) return;
          let r = ue(e.op3) ?? i;
          return t < 1 ? Math.max(0, r + t - 1) : Math.max(0, Math.min(r, i) - t + 1);
        }, isFinite: (e) => !0, at: (e, t) => {
          if (typeof t != "number") return;
          let i = e.op1.xsize;
          if (i === void 0) return;
          let r = ue(e.op2) ?? 1;
          r < 1 && (r = i + 1 + r), r < 1 && (r = 1), !(r > i) && ue(e.op3);
        }, iterator: (e) => {
          let t = ue(e.op2) ?? 1, i = e.op1.xsize;
          if (i === void 0) return { next: () => ({ value: void 0, done: !0 }) };
          if (t < 1 && (t = i + 1 + t), t < 1 && (t = 1), t > i) return { next: () => ({ value: void 0, done: !0 }) };
          let r = ue(e.op3) ?? i;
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
          let i = ue(e.op2) ?? 1;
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
          let r = ue(e.op2) ?? 1;
          return r = (r % i + i) % i, e.op1.at((t - 1 + r) % i + 1);
        } } }, RotateRight: { description: "Rotate the elements of the collection to the right by n positions.", complexity: 8200, signature: "(indexed_collection, integer?) -> indexed_collection", collection: { isLazy: (e) => !0, count: (e) => e.op1.xsize, contains: (e, t) => e.op1.xcontains(t) ?? !1, iterator: (e) => {
          let t = e.op1.xsize;
          if (t === void 0 || t <= 0) return { next: () => ({ value: void 0, done: !0 }) };
          let i = ue(e.op2) ?? 1;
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
          let r = ue(e.op2) ?? 1;
          r = (r % i + i) % i;
          let n = (t - 1 + (i - r)) % i + 1;
          return e.op1.at(n);
        } } }, IndexOf: { description: "Return the 1-based index of the first occurrence of value in collection, or 0 if not found.", complexity: 8200, signature: "(collection, any) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = e.indexWhere((n) => n.isSame(t)) ?? void 0;
          return i.number(r ?? 0);
        } }, IndexWhere: { description: "Return the 1-based index of the first element satisfying the predicate, or 0 if not found.", complexity: 8200, signature: "(collection, function) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = Le(t);
          if (!r) return i.Zero;
          let n = e.indexWhere((a) => {
            var o;
            let s = (o = r([a])) == null ? void 0 : o.symbol;
            if (s === "True") return !0;
            if (s === "False") return !1;
            throw new Error(`Filter predicate must return "True" or "False". ${Jt(t)}`);
          }) ?? void 0;
          return i.number(n ?? 0);
        } }, Find: { description: "Return the first element of the collection satisfying the predicate, or Nothing if none found.", complexity: 8200, signature: "(collection, function) -> any", type: (e) => e[0].type, evaluate: ([e, t], { engine: i }) => {
          var n;
          let r = Le(t);
          if (!r) return i.Nothing;
          for (let a of e.each()) {
            let s = (n = r([a])) == null ? void 0 : n.symbol;
            if (s !== "False") {
              if (s === "True") return a;
              throw new Error(`Filter predicate must return "True" or "False". ${Jt(t)}`);
            }
          }
          return i.Nothing;
        } }, CountIf: { description: "Return the number of elements in the collection satisfying the predicate.", complexity: 8200, signature: "(collection, function) -> integer", evaluate: ([e, t], { engine: i }) => {
          var a;
          let r = Le(t);
          if (!r) return i.Zero;
          let n = 0;
          for (let s of e.each()) {
            let o = (a = r([s])) == null ? void 0 : a.symbol;
            if (o !== "False") if (o === "True") n++;
            else throw new Error(`Filter predicate must return "True" or "False". ${Jt(t)}`);
          }
          return i.number(n);
        } }, Position: { description: "Return a list of indexes of elements in the collection satisfying the predicate.", complexity: 8200, signature: "(collection, function) -> list<integer>", type: () => "list<integer>", evaluate: ([e, t], { engine: i }) => {
          var s;
          let r = Le(t);
          if (!r) return i.function("List", []);
          let n = [], a = 1;
          for (let o of e.each()) {
            let l = (s = r([o])) == null ? void 0 : s.symbol;
            if (l === "True" && n.push(i.number(a)), l !== "False") throw new Error(`Filter predicate must return "True" or "False". ${Jt(t)}`);
            a++;
          }
          return i.function("List", n);
        } }, Ordering: { description: "Return the indexes that would sort the collection.", complexity: 8200, signature: "(indexed_collection, function?) -> list<integer>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return i.function("List", []);
          let r = Ll(e, t);
          return r ? i.function("List", r) : i.function("List", []);
        } }, Sort: { description: "Return the elements of the collection sorted according to the given comparison function.", complexity: 8200, signature: "(indexed_collection, function?) -> indexed_collection", type: (e) => e[0].type, evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return i.function(e.operator, []);
          let r = Ll(e, t);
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
          let i = st(e[0]);
          return i ? e[2] ? t._fn("Tabulate", [i, rt(t, (r = e[1]) == null ? void 0 : r.canonical, "integer"), rt(t, (n = e[2]) == null ? void 0 : n.canonical, "integer")]) : t._fn("Tabulate", [i, rt(t, (a = e[1]) == null ? void 0 : a.canonical, "integer")]) : null;
        }, evaluate: (e, { engine: t }) => {
          let i = Le(e[0]);
          if (!i) return;
          if (e.length === 1) return t._fn("List", []);
          let r = e.slice(1).map((a) => ue(a));
          if (r.some((a) => a === null || a <= 0)) return;
          if (r.length === 1) return t._fn("List", Array.from({ length: r[0] ?? 0 }, (a, s) => i([t.number(s + 1)]) ?? t.Nothing));
          let n = (a, s, o = 0) => {
            if (o === a.length) {
              let u = s.map((f) => t.number(f));
              return i(u);
            }
            let l = ["List"];
            for (let u = 1; u <= a[o]; u++) s[o] = u, l.push(n(a, s, o + 1));
            return l;
          };
          return t.box(n(r, Array(r.length).fill(0)));
        } }, Tally: { description: "Return a tuple with the unique elements of the collection and their respective counts.", complexity: 8200, signature: "(collection) -> tuple<list, list<integer>>", type: ([e], { engine: t }) => {
          let i = e.type.type;
          return ce(i === "string" ? "tuple<list<string>, list<integer>>" : `tuple<list<${Yt(i)}>, list<integer>>`);
        }, evaluate: (e, { engine: t }) => {
          if (!e[0].isFiniteCollection) return;
          let [i, r] = ql(e[0]);
          return t.tuple(t.function("List", i), t.function("List", r));
        } }, Unique: { description: "Return a list of the unique elements of the collection.", complexity: 8200, signature: "(collection) -> list", type: ([e]) => `list<${Yt(e.type.type)}>`, evaluate: (e, { engine: t }) => {
          if (!e[0].isFiniteCollection) return;
          let [i] = ql(e[0]);
          return t.function("List", i);
        } }, Partition: { wikidata: "Q381060", complexity: 8200, signature: "(collection, integer | function) -> list", type: ([e]) => `list<${Yt(e.type.type)}>`, evaluate: ([e, t], { engine: i }) => {
          var o;
          if (!e.isFiniteCollection) return;
          let r = ue(t);
          if (r !== null && r > 0) {
            let l = Array.from(e.each()), u = [], f = Math.ceil(l.length / r);
            for (let h = 0; h < r; h++) {
              let m = l.slice(h * f, (h + 1) * f);
              u.push(i.function("List", m));
            }
            return i.function("List", u);
          }
          let n = Le(t);
          if (!n) return;
          let a = [], s = [];
          for (let l of e.each()) {
            let u = (o = n([l])) == null ? void 0 : o.symbol;
            if (u === "True") a.push(l);
            else if (u === "False") s.push(l);
            else throw new Error(`Partition predicate must return "True" or "False". ${Jt(t)}`);
          }
          return i.function("List", [i.function("List", a), i.function("List", s)]);
        } }, Chunk: { description: "Split the collection into `k` nearly equal-sized chunks.", complexity: 8200, signature: "(collection, integer) -> list<list>", evaluate: ([e, t], { engine: i }) => {
          let r = ue(t);
          if (!e.isFiniteCollection || r === null || r <= 0) return;
          let n = Array.from(e.each()), a = [], s = Math.ceil(n.length / r);
          for (let o = 0; o < r; o++) {
            let l = n.slice(o * s, (o + 1) * s);
            a.push(i.function("List", l));
          }
          return i.function("List", a);
        } }, GroupBy: { description: ["Partition the collection into a dictionary of lists based on the key returned by the function."], complexity: 8200, signature: "(collection, function) -> dictionary<list>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Le(t);
          if (!r) return;
          let n = {};
          for (let a of e.each()) {
            let s = r([a]) ?? i.Nothing, o = s.symbol ?? s.string ?? s.toString();
            o in n || (n[o] = []), n[o].push(a);
          }
          return i.function("Dictionary", Object.entries(n).map(([a, s]) => i._fn("Tuple", [i.string(a), i.function("List", s)])));
        } }, Zip: { description: "Combine multiple collections element-wise into a list of tuples. The result has the length of the shortest input.", complexity: 8200, signature: "(indexed_collection+) -> list", collection: { isLazy: (e) => !0, count: Wa, isFinite: (e) => e.ops.every((t) => t.isFiniteCollection), isEmpty: (e) => e.nops === 0 || e.ops.every((t) => t.isEmptyCollection), iterator: (e) => {
          let t = Wa(e);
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
          let i = Wa(e);
          if (i === void 0 || t < 1 || t > i) return;
          let r = e.ops.map((n) => n.at(t));
          if (!r.some((n) => n === void 0)) return e.engine.tuple(...r);
        } } }, Iterate: { description: "Produce an infinite sequence by repeatedly applying a function to the previous value, starting with an initial value.", complexity: 8200, signature: "((index: integer, acc:any) -> any, initial: any?) -> list", canonical: ([e, t], { engine: i }) => {
          let r = st(e);
          if (!r) return null;
          let n = t == null ? void 0 : t.canonical;
          return n ? i._fn("Iterate", [r, n]) : i._fn("Iterate", [r]);
        }, collection: { isLazy: (e) => !0, count: () => 1 / 0, iterator: (e) => {
          let t = Le(e.op1);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op2 ?? e.engine.Nothing, r = 0;
          return { next: () => (r += 1, i = t([e.engine.number(r), i]) ?? e.engine.Nothing, { value: i, done: !1 }) };
        }, at: (e, t) => {
          if (typeof t != "number" || t < 1) return;
          let i = Le(e.op1);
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
        } } }, Fill: { description: "Produce a 2D list (matrix) by applying a function to each pair of row and column indexes.", complexity: 8200, signature: "(function, tuple) -> list", collection: { isLazy: (e) => !0, count: (e) => e.op2.ops.map((t) => ue(t) ?? 0)[0] ?? 0, iterator: (e) => {
          let t = Le(e.op1);
          if (!t) return { next: () => ({ value: void 0, done: !0 }) };
          let i = e.op2.ops.map((o) => ue(o) ?? 0), r = i[0] ?? 0, n = i[1] ?? 0, a = r, s = 1;
          return { next: () => {
            if (s === a + 1) return { value: void 0, done: !0 };
            s += 1;
            let o = [];
            for (let l = 1; l <= n; l++) o.push(t([e.engine.number(s - 1), e.engine.number(l)]) ?? e.engine.Nothing);
            return { value: e.engine.function("List", o), done: !1 };
          } };
        }, at: (e, t) => {
          if (typeof t != "number" || t < 1) return;
          let i = Le(e.op1);
          if (!i) return;
          let r = e.op2.ops.map((l) => ue(l) ?? 0), n = r[0] ?? 0, a = r[1] ?? 0;
          if (t > n * a) return;
          let s = Math.ceil(t / a), o = (t - 1) % a + 1;
          return i([e.engine.number(s), e.engine.number(o)]) ?? e.engine.Nothing;
        } } }, ListFrom: { description: "Create a list from the elements of a collection.", complexity: 8200, signature: "(value*) -> list", type: (e) => {
          if (e.length === 0) return "list";
          let t = "unknown";
          for (let i of e) {
            if (i.isCollection && !i.isFiniteCollection) return "list";
            t = lt(t, Yt(i.type.type) ?? t);
          }
          return ce(`list<${xe(t)}>`);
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
            t = lt(t, Yt(i.type.type) ?? t);
          }
          return ce(`set<${xe(t)}>`);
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
        function Ct(e) {
          if (e.nops === 0) return [1, 0, 0];
          let t = e.op1.re;
          if (isFinite(t) ? t = Math.round(t) : t = 1, e.nops === 1) return [1, t, 1];
          let i = e.op2.re;
          if (!isFinite(i) && !i ? i = 1 : isFinite(i) && (i = Math.round(i)), e.nops === 2) return [t, i, i > t ? 1 : -1];
          let r = e.op3.re;
          return isFinite(r) ? r = Math.abs(Math.round(r)) : r = 1, [t, i, t < i ? r : -r];
        }
        function rm(e) {
          let [t, i, r] = e;
          return Number.isFinite(i) ? r > 0 ? i - (i - t) % r : i + (t - i) % r : r > 0 ? 1 / 0 : -1 / 0;
        }
        function nm(e, { engine: t }) {
          let i = e[0];
          if (e.length === 1 && i.operator === "Matrix") {
            let [r, n, a] = i.ops;
            if (!n || n.string === "..") return a ? t._fn("Matrix", [r, t.string("[]"), a]) : t._fn("Matrix", [r, n]);
          }
          return e = e.map((r) => {
            var n;
            return r.operator === "Delimiter" ? r.op1.operator === "Sequence" ? t._fn("List", oi(t, r.op1.ops)) : t._fn("List", [((n = r.op1) == null ? void 0 : n.canonical) ?? t.Nothing]) : r.canonical;
          }), t._fn("List", e);
        }
        function am(e, { engine: t }) {
          let i = [], r = (n) => i.some((a) => a.isSame(n));
          for (let n of e) r(n) || i.push(n);
          return t._fn("Set", i);
        }
        function ql(e) {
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
        function* sm(e, t, i) {
          let r = i, n = 0;
          for (let a of e.each()) {
            let s = t(r, a);
            if (s === null) return;
            n += 1, n % 1e3 === 0 && (yield r), r = s;
          }
          return r;
        }
        function om(e) {
          return e.some((t) => t.type.matches("record")) ? "record" : e.some((t) => t.type.matches("dictionary")) ? "dictionary" : e.some((t) => t.type.matches("set")) ? "set" : "list";
        }
        function Dl(e, t) {
          return e.operator !== t.operator || e.nops !== t.nops ? !1 : e.ops.every((i, r) => i.isSame(t.ops[r]));
        }
        function Pl(e, t) {
          return Array.from({ length: t - e + 1 }, (i, r) => e + r);
        }
        function Ll(e, t = void 0) {
          let i = t ? Le(t) : void 0, r = i ? (s, o) => {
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
        function Ua(e) {
          if (e.length === 0) return [];
          let t = [];
          for (let i of e) i.symbol !== "Nothing" && (i.operator === "Sequence" ? t.push(...Ua(i.ops)) : i.string ? t.push(i) : i.isCollection ? t.push(...Ua([...i.each()])) : t.push(i));
          return t;
        }
        function lm(e) {
          let t = Math.max(0, ue(e.op2) ?? 0);
          if (t === 0) return { next: () => ({ value: void 0, done: !0 }) };
          let i = 1, r = 0;
          return { next: () => {
            if (r >= Math.abs(t)) return { value: void 0, done: !0 };
            let n = e.op1.at(i);
            return n ? (i += 1, r += 1, { value: n, done: !1 }) : { value: void 0, done: !0 };
          } };
        }
        function zl(e) {
          let [t, i] = e.ops, r = t.xsize;
          if (r === void 0) return;
          let n = Math.max(0, ue(i) ?? 0);
          return Number.isFinite(n) ? Math.min(r, n) : 1 / 0;
        }
        function Wa(e) {
          let t = e.ops.map((i) => i.xsize);
          if (!t.some((i) => i === void 0)) return t.some((i) => !Number.isFinite(i)) ? 1 / 0 : t.length === 0 ? 0 : Math.min(...t);
        }
        function Ja(e) {
          e == null || e.operator;
          let t = 1, i = t + fn, r, n = !0;
          return r = e.op1.symbol, t = Math.floor(e.op2.re), isNaN(t) && (t = 1), Number.isFinite(t) || (n = !1), e.op3.symbol === "Nothing" || e.op3.isInfinity ? n = !1 : (isNaN(e.op3.re) || (i = Math.floor(e.op3.re ?? i)), Number.isFinite(i) || (n = !1)), !n && Number.isFinite(t) && (i = t + fn), { index: r, lower: t, upper: i, isFinite: n };
        }
        function um(e) {
          return e.map((t) => Ja(t));
        }
        function cm(e) {
          e.length > 0;
          let { index: t, lower: i, upper: r, isFinite: n } = e[0];
          n || (r = i + fn);
          let a = Pl(i, r).map((s) => [s]);
          if (e.length === 1) return a;
          for (let s = 1; s < e.length; s++) {
            let { index: o, lower: l, upper: u, isFinite: f } = e[s];
            f || (u = l + fn), a = fm(a.map((h) => h[0]), Pl(l, u));
          }
          return a;
        }
        function fm(e, t) {
          return e.flatMap((i) => t.map((r) => [i, r]));
        }
        function pm(e, t) {
          var n, a;
          let i = t.engine, r = [];
          for (let s = 0; s < e.length; s++) {
            let o = e[s];
            o.operator === "Range" ? r.push(Fi([i.Nothing, o.op1, o.op2], t) ?? i.error("missing")) : o.operator && ["Limits", "Tuple", "Triple", "Pair", "Single", "Hold"].includes(o.operator) ? r.push(Fi(o.ops, t) ?? i.error("missing")) : o.symbol && ((n = e[s + 1]) != null && n.isNumberLiteral ? (a = e[s + 2]) != null && a.isNumberLiteral ? (r.push(Fi([o, e[s + 1], e[s + 2]], t) ?? i.error("missing")), s += 2) : (r.push(Fi([o, e[s + 1]], t) ?? i.error("missing")), s += 1) : r.push(Fi([o], t) ?? i.error("missing")));
          }
          return r;
        }
        function Fi(e, { engine: t }) {
          var i, r;
          if (e.length === 1) {
            let n = e[0];
            return n.symbol ? t._fn("Limits", [n, t.Nothing, t.Nothing]) : n.operator === "Hold" ? Fi(n.ops, { engine: t }) : t._fn("Limits", [t.typeError("symbol", void 0, n)]);
          } else if (e.length > 1) {
            let n = t.Nothing, a = t.Nothing, s = e[1].canonical;
            return e.length === 2 ? e[0].operator === "Hold" ? (n = e[0].op1, s = e[1].canonical) : e[0].symbol ? (n = e[0], s = e[1].canonical) : (n = t.Nothing, a = e[0].canonical, s = e[1].canonical) : e.length === 3 && (n = e[0] ?? t.Nothing, a = ((i = e[1]) == null ? void 0 : i.canonical) ?? t.Nothing, s = ((r = e[2]) == null ? void 0 : r.canonical) ?? t.Nothing), n.operator === "Hold" && (n = n.op1), n.symbol || (n = t.typeError("symbol", n.type, n)), a.symbol !== "Nothing" && (a = rt(t, a, "number")), s.symbol !== "Nothing" && (s = rt(t, s, "number")), t._fn("Limits", [n, a, s]);
          }
          return null;
        }
        function hm(e) {
          var a, s;
          let t = e.engine, i, r = null, n = null;
          if (e.operator === "Tuple" || e.operator === "Triple" || e.operator === "Pair" || e.operator === "Single" ? (i = e.op1, n = ((a = e.ops[1]) == null ? void 0 : a.canonical) ?? null, r = ((s = e.ops[2]) == null ? void 0 : s.canonical) ?? null) : i = e, i.operator === "Hold" && (i = i.op1), !!i.symbol) return i.symbol && i.symbol !== "Nothing" && t.declare(i.symbol, "integer"), r && n ? t.function("Limits", [i, n, r]) : r ? t.function("Limits", [i, t.One, r]) : n ? t.function("Limits", [i, n]) : t.function("Limits", [i]);
        }
        function Fl(e, t, i, r) {
          let n = t.engine;
          n.pushScope(r);
          let a = i.map((s) => hm(s)).filter((s) => s ?? n.error("missing"));
          return t = (t == null ? void 0 : t.canonical) ?? n.error("missing"), n.popScope(), t.isCollection ? e === "Sum" ? n.box(["Reduce", t, "Add", 0]) : n.box(["Reduce", t, "Multiply", 1]) : n._fn(e, [t, ...a], { scope: r });
        }
        function* Cn(e, t, i, r) {
          if (e.isCollection) return yield* sm(e.evaluate(), i, r);
          if (t.length === 0) return i(r, e) ?? void 0;
          let n = e.engine, a = um(t), s = cm(a), o = r, l = 0;
          for (let u of s) if (a.forEach((f, h) => n.assign(f.index, u[h])), o = i(o, e) ?? void 0, l += 1, l % 1e3 === 0 && (yield o), o === void 0) break;
          return o ?? void 0;
        }
        function mm(e, t) {
          if (t === 0) return { estimate: e, error: t };
          let i = Math.abs(t), r = Math.floor(Math.log10(i)), n = 2, a = Math.pow(10, r - (n - 1)), s = Math.round(t / a) * a, o = Math.max(0, -(r - (n - 1)));
          return { estimate: Number(e.toFixed(o)), error: s };
        }
        function qn(e, t, i, r = 1e5) {
          let n = 0, a = 0;
          if (t === -1 / 0 && i === 1 / 0) for (let m = 0; m < r; m++) {
            let x = Math.random(), k = Math.tan(Math.PI * (x - 0.5)), S = Math.PI * (1 + k * k), I = e(k) / S;
            n += I, a += I * I;
          }
          else if (t === -1 / 0) for (let m = 0; m < r; m++) {
            let x = Math.random(), k = i - Math.log(1 - x), S = 1 / (1 - x), I = e(k) / S;
            n += I, a += I * I;
          }
          else if (i === 1 / 0) for (let m = 0; m < r; m++) {
            let x = Math.random(), k = t + Math.log(x), S = 1 / x, I = e(k) / S;
            n += I, a += I * I;
          }
          else for (let m = 0; m < r; m++) {
            let x = e(t + Math.random() * (i - t));
            n += x, a += x * x;
          }
          let s = n / r, o = (a - r * s * s) / (r - 1), l = Math.sqrt(o / r), u = i - t, f = s * u, h = l * u;
          return mm(f, h);
        }
        var Rl = [0.9999999999998099, 676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9984369578019572e-21, 15056327351493116e-23];
        function Dn(e) {
          if (e < 0) return NaN;
          let t = Math.PI, i = e * e * e;
          return e * Math.log(e) - e - 0.5 * Math.log(e) + 0.5 * Math.log(2 * t) + 1 / (12 * e) - 1 / (360 * i) + 1 / (1260 * i * e * e);
        }
        function tr(e) {
          if (e < 0.5) return Math.PI / (Math.sin(Math.PI * e) * tr(1 - e));
          if (e > 100) return Math.exp(Dn(e));
          e -= 1;
          let t = Rl[0];
          for (let r = 1; r < 9; r++) t += Rl[r] / (e + r);
          let i = e + 7 + 0.5;
          return Math.sqrt(2 * Math.PI) * Math.pow(i, e + 0.5) * Math.exp(-i) * t;
        }
        function dm(e) {
          let t = Math.PI, i = t * t, r = i * t, n = e * e, a = e * n, s = a * n, o = s * n;
          return Math.sqrt(t) / 2 * (e + t / 12 * a + 7 * i / 480 * s + 127 * r / 40320 * o + 4369 * i * i / 5806080 * o * n + 34807 * r * i / 182476800 * o * n * n);
        }
        function Ol(e) {
          let t = 0.254829592, i = -0.284496736, r = 1.421413741, n = -1.453152027, a = 1.061405429, s = 0.3275911, o = e < 0 ? -1 : 1;
          e = Math.abs(e);
          let l = 1 / (1 + s * e), u = ((((a * l + n) * l + r) * l + i) * l + t) * l;
          return o * (1 - u * Math.exp(-e * e));
        }
        function Vl(e, t) {
          if (t.isNegative()) return e._BIGNUM_NAN;
          let i = e._cache("gamma-p-ln", () => ["0.99999999999999709182", "57.156235665862923517", "-59.597960355475491248", "14.136097974741747174", "-0.49191381609762019978", "0.33994649984811888699e-4", "0.46523628927048575665e-4", "-0.98374475304879564677e-4", "0.15808870322491248884e-3", "-0.21026444172410488319e-3", "0.2174396181152126432e-3", "-0.16431810653676389022e-3", "0.84418223983852743293e-4", "-0.2619083840158140867e-4", "0.36899182659531622704e-5"].map((s) => e.bignum(s))), r = i[0];
          for (let s = i.length - 1; s > 0; --s) r = r.add(i[s].div(t.add(s)));
          let n = e._cache("gamma-g-ln", () => e.bignum(607).div(128)), a = t.add(n).add(e._BIGNUM_HALF);
          return e._BIGNUM_NEGATIVE_ONE.acos().mul(e._BIGNUM_TWO).log().mul(e._BIGNUM_HALF).add(a.log().mul(t.add(e._BIGNUM_HALF)).minus(a).add(r.log()).minus(t.log()));
        }
        function Bl(e, t) {
          if (t.lessThan(e._BIGNUM_HALF)) {
            let a = e._BIGNUM_NEGATIVE_ONE.acos();
            return a.div(a.mul(t).sin().mul(Bl(e, e._BIGNUM_ONE.sub(t))));
          }
          if (t.greaterThan(100)) return Vl(e, t).exp();
          t = t.sub(1);
          let i = e._cache("lanczos-7-c", () => ["0.99999999999980993227684700473478", "676.520368121885098567009190444019", "-1259.13921672240287047156078755283", "771.3234287776530788486528258894", "-176.61502916214059906584551354", "12.507343278686904814458936853", "-0.13857109526572011689554707", "9.984369578019570859563e-6", "1.50563273514931155834e-7"].map((a) => e.bignum(a))), r = i[0];
          for (let a = 1; a < 9; a++) r = r.add(i[a].div(t.add(a)));
          let n = t.add(7).add(e._BIGNUM_HALF);
          return e._BIGNUM_NEGATIVE_ONE.acos().times(e._BIGNUM_TWO).sqrt().mul(r.mul(n.neg().exp()).mul(n.pow(t.add(e._BIGNUM_HALF))));
        }
        function Ha(e) {
          let t = 0, i = 0;
          for (let r of e) t += r, i++;
          return i === 0 ? NaN : t / i;
        }
        function gm(e, t) {
          let i = e(0), r = 0;
          for (let n of t) i = i.add(n), r++;
          return r === 0 ? e(NaN) : i.div(r);
        }
        function _i(e) {
          let t = [...e].sort((r, n) => r - n), i = Math.floor(t.length / 2);
          return t.length % 2 === 0 ? (t[i - 1] + t[i]) / 2 : t[i];
        }
        function ir(e) {
          let t = [...e].sort((r, n) => r.cmp(n)), i = Math.floor(t.length / 2);
          return t.length % 2 === 0 ? t[i - 1].add(t[i]).div(2) : t[i];
        }
        function Pr(e) {
          let t = 0, i = 0, r = 0;
          for (let n of e) t += n, i += n * n, r++;
          return r === 0 ? NaN : (i - t * t / r) / (r - 1);
        }
        function Zl(e, t) {
          let i = e(0), r = e(0), n = 0;
          for (let a of t) i = i.add(a), r = r.add(a.mul(a)), n++;
          return n === 0 ? e(NaN) : r.sub(i.mul(i).div(n)).div(n - 1);
        }
        function Lr(e) {
          let t = 0, i = 0, r = 0;
          for (let n of e) t += n, i += n * n, r++;
          return r === 0 ? NaN : (i - t * t / r) / r;
        }
        function Gl(e, t) {
          let i = e(0), r = e(0), n = 0;
          for (let a of t) i = i.add(a), r = r.add(a.mul(a)), n++;
          return n === 0 ? e(NaN) : r.sub(i.mul(i).div(n)).div(n);
        }
        function jl(e) {
          return Math.sqrt(Pr(e));
        }
        function Ul(e) {
          return Math.sqrt(Lr(e));
        }
        function Ka(e) {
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
        function ym(e, t) {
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
        function Qa(e) {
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
        function vm(e, t) {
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
        function Ya(e) {
          let t = {};
          for (let n of e) t[n] = (t[n] ?? 0) + 1;
          let i = 0, r = NaN;
          for (let n in t) {
            let a = t[n];
            a > i && (i = a, r = +n);
          }
          return r;
        }
        function bm(e, t) {
          let i = {};
          for (let a of t) i[a.toString()] = (i[a.toString()] ?? 0) + 1;
          let r = 0, n = e(NaN);
          for (let a in i) {
            let s = i[a];
            s > r && (r = s, n = e(a));
          }
          return n;
        }
        function Xa(e) {
          let t = [...e].sort((s, o) => s - o), i = Math.floor(t.length / 2), r = _i(t.slice(0, i)), n = _i(t), a = _i(t.slice(i));
          return [r, n, a];
        }
        function xm(e) {
          let t = [...e].sort((s, o) => s.cmp(o)), i = Math.floor(t.length / 2), r = ir(t.slice(0, i)), n = ir(t), a = ir(t.slice(i));
          return [r, n, a];
        }
        function es(e) {
          let t = [...e].sort((a, s) => a - s), i = Math.floor(t.length / 2), r = t.slice(0, i), n = t.slice(i + 1);
          return _i(n) - _i(r);
        }
        function Nm(e) {
          let t = [...e].sort((a, s) => a.cmp(s)), i = Math.floor(t.length / 2), r = t.slice(0, i), n = t.slice(i + 1);
          return ir(n).sub(ir(r));
        }
        var _m = { Add: ["+", 11], Negate: ["-", 14], Subtract: ["-", 11], Multiply: ["*", 12], Divide: ["/", 13], Equal: ["===", 8], NotEqual: ["!==", 8], LessEqual: ["<=", 9], GreaterEqual: [">=", 9], Less: ["<", 9], Greater: [">", 9], And: ["&&", 4], Or: ["||", 3], Not: ["!", 14] }, wm = { Abs: "Math.abs", Add: (e, t) => e.length === 1 ? t(e[0]) : `(${e.map((i) => t(i)).join(" + ")})`, Arccos: "Math.acos", Arccosh: "Math.acosh", Arccot: ([e], t) => {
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
          return Hl("Math.cos(${x}) / Math.sin(${x})", t(e));
        }, Coth: ([e], t) => {
          if (e === null) throw new Error("Coth: no argument");
          return Hl("(Math.cosh(${x}) / Math.sinh(${x}))", t(e));
        }, Csc: ([e], t) => {
          if (e === null) throw new Error("Csc: no argument");
          return `1 / Math.sin(${t(e)})`;
        }, Csch: ([e], t) => {
          if (e === null) throw new Error("Csch: no argument");
          return `1 / Math.sinh(${t(e)})`;
        }, Exp: "Math.exp", Floor: "Math.floor", Gamma: "_SYS.gamma", GCD: "_SYS.gcd", Integrate: (e, t, i) => Em(e, t, i), LCM: "_SYS.lcm", Limit: (e, t) => `_SYS.limit(${t(e[0])}, ${t(e[1])})`, Ln: "Math.log", List: (e, t) => `[${e.map((i) => t(i)).join(", ")}]`, Log: (e, t) => e.length === 1 ? `Math.log10(${t(e[0])})` : `(Math.log(${t(e[0])}) / Math.log(${t(e[1])}))`, LogGamma: "_SYS.lngamma", Lb: "Math.log2", Max: "Math.max", Mean: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.mean(${t(e[0])})` : `_SYS.mean([${e.map((i) => t(i)).join(", ")}])`, Median: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.median(${t(e[0])})` : `_SYS.median([${e.map((i) => t(i)).join(", ")}])`, Variance: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.variance(${t(e[0])})` : `_SYS.variance([${e.map((i) => t(i)).join(", ")}])`, PopulationVariance: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.populationVariance(${t(e[0])})` : `_SYS.populationVariance([${e.map((i) => t(i)).join(", ")}])`, StandardDeviation: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.standardDeviation(${t(e[0])})` : `_SYS.standardDeviation([${e.map((i) => t(i)).join(", ")}])`, PopulationStandardDeviation: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.populationStandardDeviation(${t(e[0])})` : `_SYS.populationStandardDeviation([${e.map((i) => t(i)).join(", ")}])`, Kurtosis: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.kurtosis(${t(e[0])})` : `_SYS.kurtosis([${e.map((i) => t(i)).join(", ")}])`, Skewness: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.skewness(${t(e[0])})` : `_SYS.skewness([${e.map((i) => t(i)).join(", ")}])`, Mode: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.mode(${t(e[0])})` : `_SYS.mode([${e.map((i) => t(i)).join(", ")}])`, Quartiles: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.quartiles(${t(e[0])})` : `_SYS.quartiles([${e.map((i) => t(i)).join(", ")}])`, InterquartileRange: (e, t) => e.length === 0 ? "NaN" : e.length === 1 ? `_SYS.interquartileRange(${t(e[0])})` : `_SYS.interquartileRange([${e.map((i) => t(i)).join(", ")}])`, Min: "Math.min", Power: (e, t) => {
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
        }, Sgn: "Math.sign", Sin: "Math.sin", Sinh: "Math.sinh", Sqrt: "Math.sqrt", Tan: "Math.tan", Tanh: "Math.tanh" }, km = class extends Function {
          constructor(t, i = "") {
            super("_SYS", "_", i ? `${i};return ${t}` : `return ${t}`);
            b(this, "SYS", { chop: Do, factorial: qo, gamma: tr, gcd: It, integrate: (t, i, r) => qn(t, i, r, 1e7).estimate, lcm: wa, lngamma: Dn, limit: ji, mean: Ha, median: _i, variance: Pr, populationVariance: Lr, standardDeviation: jl, populationStandardDeviation: Ul, kurtosis: Ka, skewness: Qa, mode: Ya, quartiles: Xa, interquartileRange: es });
            return new Proxy(this, { apply: (r, n, a) => super.apply(n, [this.SYS, ...a]), get: (r, n) => n === "toString" ? () => t : n === "isCompiled" ? !0 : r[n] });
          }
        }, Wl = class extends Function {
          constructor(t, i) {
            super("_SYS", ...i, `return ${t}`);
            b(this, "SYS", { chop: Do, factorial: qo, gamma: tr, gcd: It, integrate: (t, i, r) => qn(t, i, r, 1e7).estimate, lcm: wa, lngamma: Dn, limit: ji, mean: Ha, median: _i, variance: Pr, populationVariance: Lr, standardDeviation: jl, populationStandardDeviation: Ul, kurtosis: Ka, skewness: Qa, mode: Ya, quartiles: Xa, interquartileRange: es });
            return new Proxy(this, { apply: (r, n, a) => super.apply(n, [this.SYS, ...a]), get: (r, n) => n === "toString" ? () => `(${i.join(", ")}) => ${t}` : n === "isCompiled" ? !0 : r[n] });
          }
        };
        function Sm(e, t) {
          var r;
          if (e.operator === "Function") {
            let n = e.ops, a = n.slice(1).map((o) => o.symbol ?? "_"), s = Fe(n[0].canonical, { ...t, var: (o) => a.includes(o) ? o : t.var(o) });
            return new Wl(s, a);
          }
          if (e.symbol) {
            let n = (r = t.operators) == null ? void 0 : r.call(t, e.symbol);
            if (n) return new Wl(`a ${n[0]} b`, ["a", "b"]);
          }
          let i = Fe(e, t);
          return new km(i, t.preamble);
        }
        function Tm(e, t, i, r = [], n) {
          let a = e.unknowns, s = r.map((l) => {
            if (typeof l == "function") return l.toString();
            throw new Error(`Unsupported import \`${l}\``);
          }).join(`
`), o = t ? Object.fromEntries(Object.entries(t).filter((l, u) => typeof u != "string")) : {};
          if (t) for (let [l, u] of Object.entries(t)) typeof u == "function" && (Mm(u) ? (s += `${u.toString()};
`, o[l] = u.name) : (s += `const ${l} = ${u.toString()};
`, o[l] = l));
          return Sm(e, { operators: (l) => _m[l], functions: (l) => o != null && o[l] ? o[l] : wm[l], var: (l) => {
            if (i && l in i) return JSON.stringify(i[l]);
            let u = { Pi: "Math.PI", ExponentialE: "Math.E", NaN: "Number.NaN", ImaginaryUnit: "Number.NaN", Half: "0.5", MachineEpsilon: "Number.EPSILON", GoldenRatio: "((1 + Math.sqrt(5)) / 2)", CatalanConstant: "0.91596559417721901", EulerGamma: "0.57721566490153286" }[l];
            if (u !== void 0) return u;
            if (a.includes(l)) return `_.${l}`;
          }, string: (l) => JSON.stringify(l), number: (l) => l.toString(), indent: 0, ws: (l) => l ?? "", preamble: (n ?? "") + s });
        }
        function Jl(e, t, i, r, n) {
          var s, o;
          if (t === "Error") throw new Error("Error");
          if (t === "Sequence") return i.length === 0 ? "" : `(${i.map((l) => Fe(l, n, r)).join(", ")})`;
          if (t === "Sum" || t === "Product") return Am(t, i, n);
          if (i.every((l) => !l.isCollection)) {
            let l = (s = n.operators) == null ? void 0 : s.call(n, t);
            if (Di(t) && i.length > 2 && l) {
              let u = [];
              for (let f = 0; f < i.length - 1; f++) u.push(Jl(e, t, [i[f], i[f + 1]], l[1], n));
              return `(${u.join(") && (")})`;
            }
            if (l !== void 0) {
              if (i === null) return "";
              let u;
              return i.length === 1 ? u = `${l[0]}${Fe(i[0], n, l[1])}` : u = i.map((f) => Fe(f, n, l[1])).join(` ${l[0]} `), l[1] < r ? `(${u})` : u;
            }
          }
          if (t === "Function") {
            let l = i.slice(1).map((u) => u.symbol);
            return `((${l.join(", ")}) => ${Fe(i[0].canonical, { ...n, var: (u) => l.includes(u) ? u : n.var(u) })})`;
          }
          if (t === "Declare") return `let ${i[0].symbol}`;
          if (t === "Assign") return `${i[0].symbol} = ${Fe(i[1], n)}`;
          if (t === "Return") return `return ${Fe(i[0], n)}`;
          if (t === "If") {
            if (i.length !== 3) throw new Error("If: wrong number of arguments");
            return `((${Fe(i[0], n)}) ? (${Fe(i[1], n)}) : (${Fe(i[2], n)}))`;
          }
          if (t === "Block") {
            let l = [];
            for (let f of i) f.operator === "Declare" && l.push(f.ops[0].symbol);
            if (i.length === 1 && l.length === 0) return Fe(i[0], n);
            let u = i.map((f) => Fe(f, { ...n, var: (h) => l.includes(h) ? h : n.var(h) }));
            return u[u.length - 1] = `return ${u[u.length - 1]}`, `(() => {${n.ws(`
`)}${u.join(`;${n.ws(`
`)}`)}${n.ws(`
`)}})()`;
          }
          let a = (o = n.functions) == null ? void 0 : o.call(n, t);
          if (!a) throw new Error(`Unknown operator \`${t}\``);
          if (typeof a == "function") {
            let l = e.lookupDefinition(t);
            if (Oe(l) && l.operator.broadcastable && i.length === 1 && at(i[0])) {
              let u = zr();
              return `(${Fe(i[0], n)}).map((${u}) => ${a([i[0].engine.box(u)], (f) => Fe(f, n), n)})`;
            }
            return a(i, (u) => Fe(u, n), n);
          }
          return i === null ? `${a}()` : `${a}(${i.map((l) => Fe(l, n)).join(", ")})`;
        }
        function Fe(e, t, i = 0) {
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
          return e.string !== null ? t.string(r) : Jl(e.engine, e.operator, e.ops, i, t);
        }
        function Am(e, t, i) {
          if (t === null) throw new Error("Sum/Product: no arguments");
          if (!t[0]) throw new Error("Sum/Product: no body");
          let { index: r, lower: n, upper: a, isFinite: s } = Ja(t[1]), o = e === "Sum" ? "+" : "*";
          if (!r) {
            let f = zr(), h = zr();
            return `${Fe(t[0], i)}.reduce((${h}, ${f}) => ${h} ${o} ${f}, ${o === "+" ? "0" : "1"})`;
          }
          let l = Fe(t[0], { ...i, var: (f) => f === r ? r : i.var(f) }), u = zr();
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
        function Hl(e, t) {
          if (/^[\p{L}_][\p{L}\p{N}_]*$/u.test(t) || /^[0-9]+$/.test(t)) return new Function("x", `return \`${e}\`;`)(t);
          {
            let i = zr();
            return new Function("x", `return \`(() => { const ${i} = \${x}; return ${e.replace(/\\\${x}/g, i)}; })()\`;`)(t);
          }
        }
        function zr() {
          return `_${Math.random().toString(36).substring(4)}`;
        }
        function Em(e, t, i) {
          let { index: r, lower: n, upper: a } = Ja(e[1]), s = Fe(e[0], { ...i, var: (o) => o === r ? o : i.var(o) });
          return `_SYS.integrate((${r}) => (${s}), ${n}, ${a})`;
        }
        function Mm(e) {
          let t = e.toString();
          return t.includes("=>") ? !1 : t.startsWith("function ") && t.includes(e.name);
        }
        function Kl(e, t, i) {
          if (i.repeatingDecimal && i.repeatingDecimal !== "none") {
            let a = e.slice(0, -1);
            for (let s = 0; s < e.length - 16; s++) {
              let o = a.substring(0, s);
              for (let l = 0; l < 17; l++) {
                let u = a.substring(s, s + l + 1), f = Math.floor((a.length - o.length) / u.length);
                if (f <= 3) break;
                if ((o + u.repeat(f + 1)).startsWith(a)) {
                  if (u === "0") return is(o, i);
                  let h = { vinculum: "\\overline{#}", parentheses: "(#)", dots: "\\overset{\\cdots}{#1}#2\\overset{\\cdots}{#3}", arc: "\\wideparen{#}" }[i.repeatingDecimal] ?? "\\overline{#}";
                  return h = h.replace(/#1/g, u[0]).replace(/#2/g, u.slice(1)).replace(/#3/g, u.slice(-1)).replace(/#/, u), is(o, i) + h;
                }
              }
            }
          }
          let r = typeof i.fractionalDigits == "number" ? i.fractionalDigits : 1 / 0;
          r < 0 && (r = r - t), r < 0 && (r = 0);
          let n = e.length > r;
          return n && (e = e.substring(0, r)), e = is(e, i), n && (e += i.truncationMarker), e;
        }
        function Ql(e, t) {
          return !e || e === "0" ? "" : t.beginExponentMarker ? t.beginExponentMarker + e + (t.endExponentMarker ?? "") : `10^{${e}}`;
        }
        function Im(e, t) {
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
            return t.notation === "engineering" ? a = Pn(i.toExponential(), t, 3) : t.notation === "scientific" && (a = Pn(i.toExponential(), t)), a ?? ts(i.toString(), t);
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
          return t.notation === "engineering" ? n = Pn(i, t, 3) : t.notation === "scientific" && (n = Pn(i, t)), r + (n ?? ts(i, t));
        }
        function Pn(e, t, i = 1) {
          let r = e.match(/^(.*)[e|E]([-+]?[0-9]+)$/);
          if (!r) {
            let f = "";
            if (e[0] === "-" ? (f = "-", e = e.substring(1)) : e[0] === "+" && (e = e.substring(1)), e.indexOf(".") < 0) e.length === 1 ? e = f + e + "e+0" : e = f + e[0] + "." + e.slice(1) + "e+" + (e.length - 1).toString();
            else {
              let [h, m, x] = e.match(/^(.*)\.(.*)$/);
              for (x || (x = ""); m.startsWith("0"); ) m = m.substring(1);
              m ? e = f + m[0] + "." + m.slice(1) + x + "e+" + (m.length - 1).toString() : e = f + "0." + x + "e+0";
            }
            r = e.match(/^(.*)[e|E]([-+]?[0-9]+)$/);
          }
          if (!r) return ts(e, t);
          let n = parseInt(r[2]), a = r[1];
          if (Math.abs(n) % i !== 0) {
            let f = n > 0 ? n % i : -((i + n) % i);
            n = n >= 0 ? n - f : n + f;
            let [h, m, x] = a.match(/^(.*)\.(.*)$/) ?? ["", a, ""];
            a = m + (x + "00000000000000000").slice(0, Math.abs(f)) + "." + x.slice(Math.abs(f));
          }
          let s = t.avoidExponentsInRange;
          if (s && n >= s[0] && n <= s[1]) return;
          let o = "", l = a;
          r = l.match(/^(.*)\.(.*)$/), r && (l = r[1], o = r[2]);
          let u = Ql(Number(n).toString(), t);
          if (o = Kl(o, l.length, t), o && (o = t.decimalSeparator + o), l = eu(l, t), !u) return l + o;
          if (!o) {
            if (l === "1") return u;
            if (l === "-1") return "-" + u;
          }
          return l + o + t.exponentProduct + u;
        }
        function ts(e, t) {
          let i = e.match(/^(.*)[e|E]([-+]?[0-9]+)$/i), r = 0;
          i != null && i[1] && i[2] && (r = parseInt(i[2]), e = i[1]);
          let n = (i == null ? void 0 : i[1]) ?? e, a = "";
          i = e.match(/^(.*)\.(.*)$/), i != null && i[1] && i[2] && (n = i[1], a = i[2]), r !== 0 && a && (n += a, r -= a.length, a = "");
          let s = t.avoidExponentsInRange;
          r !== 0 && s && r >= s[0] && r <= s[1] && ([n, a] = qm(n, a, r), r = 0);
          let o = Ql(r.toString(), t);
          if (a && (a = t.decimalSeparator + Kl(a, n.length, t)), n = eu(n, t), !o) return n + a;
          if (!a) {
            if (n === "1") return o;
            if (n === "-1") return "-" + o;
          }
          return n + a + t.exponentProduct + o;
        }
        function Yl(e, t, i) {
          let r = new RegExp(`(\\d{${t}})(?=\\d)`, "g");
          return e.replace(r, `$1${i}`);
        }
        function $m(e, t, i) {
          let r = new RegExp(`(\\d{${t}})(?=\\d)`, "g"), n = i.split("").reverse().join("");
          return e.split("").reverse().join("").replace(r, `$1${n}`).split("").reverse().join("");
        }
        function Cm(e, t) {
          let i = e.split("").reverse().join(""), r = t.split("").reverse().join(""), n = i.replace(/(\d{3})(?=\d)/, `$1${r}`);
          return n = n.replace(/(\d{2})(?=(\d{2})+,)/g, `$1${r}`), n.split("").reverse().join("");
        }
        function Xl(e, t, i) {
          let r = t.digitGroup;
          typeof r != "string" && Array.isArray(r) && (r = r[i]);
          let n = typeof t.digitGroupSeparator == "string" ? t.digitGroupSeparator : t.digitGroupSeparator[i];
          return n ? r === "lakh" ? i === 0 ? Cm(e, n) : Yl(e, 3, n) : r === !1 || r <= 0 ? e : i === 1 ? Yl(e, r, n) : $m(e, r, n) : e;
        }
        function is(e, t) {
          return Xl(e, t, 1);
        }
        function eu(e, t) {
          return Xl(e, t, 0);
        }
        function qm(e, t, i) {
          let r = e + t, n = e.length + i, a, s;
          return n > 0 ? n >= r.length ? (r = r + "0".repeat(n - r.length), a = r, s = "") : (a = r.slice(0, n), s = r.slice(n)) : (a = "0", s = "0".repeat(-n) + r), [a, s];
        }
        var rs = { deg: (e) => `${e}\\degree`, prime: (e) => `${e}^{\\prime}`, dprime: (e) => `${e}^{\\doubleprime}`, ring: (e) => `\\mathring{${e}}`, hat: (e) => `\\hat{${e}}`, tilde: (e) => `\\tilde{${e}}`, vec: (e) => `\\vec{${e}}`, bar: (e) => `\\overline{${e}}`, underbar: (e) => `\\underline{${e}}`, dot: (e) => `\\dot{${e}}`, ddot: (e) => `\\ddot{${e}}`, tdot: (e) => `\\dddot{${e}}`, qdot: (e) => `\\ddddot{${e}}`, acute: (e) => `\\acute{${e}}`, grave: (e) => `\\grave{${e}}`, breve: (e) => `\\breve{${e}}`, check: (e) => `\\check{${e}}` }, ns = { upright: (e) => `\\mathrm{${e}}`, italic: (e) => `\\mathit{${e}}`, bold: (e) => `\\mathbf{${e}}`, script: (e) => `\\mathscr{${e}}`, fraktur: (e) => `\\mathfrak{${e}}`, doublestruck: (e) => `\\mathbb{${e}}`, blackboard: (e) => `\\mathbb{${e}}`, calligraphic: (e) => `\\mathcal{${e}}`, gothic: (e) => `\\mathfrak{${e}}`, sansserif: (e) => `\\mathsf{${e}}`, monospace: (e) => `\\mathtt{${e}}` }, Dm = class {
          constructor(e, t) {
            b(this, "options");
            b(this, "dictionary");
            b(this, "level", -1);
            this.dictionary = e, this.options = t;
          }
          wrap(e, t) {
            if (e == null) return "";
            if (t === void 0) return this.wrapString(this.serialize(e), this.options.groupStyle(e, this.level + 1));
            if (typeof e == "number" || hn(e)) {
              let r = le(e);
              return r !== null && r < 0 && t > Be ? this.wrap(e) : this.serialize(e);
            }
            let i = M(e);
            if (i && i !== "Delimiter" && i !== "Subscript") {
              let r = this.dictionary.ids.get(i);
              if (r && (r.kind === "symbol" || r.kind === "expression" || r.kind === "prefix" || r.kind === "infix" || r.kind === "postfix") && r.precedence < t) return this.wrapString(this.serialize(e), this.options.applyFunctionStyle(e, this.level));
            }
            return this.serialize(e);
          }
          wrapShort(e) {
            if (e == null) return "";
            let t = this.serialize(e);
            if (ee(e) !== null || Ui(e) && !/^(-|\.)/.test(t)) return t;
            let i = M(e);
            return i === "Delimiter" && Se(e) === 1 || i !== "Add" && i !== "Negate" && i !== "Subtract" && i !== "PlusMinus" && i !== "Multiply" ? t : this.wrapString(t, this.options.groupStyle(e, this.level + 1));
          }
          wrapString(e, t, i) {
            if (t === "none") return e;
            i ?? (i = "()");
            let r = (i == null ? void 0 : i[0]) ?? ".", n = (i == null ? void 0 : i[1]) ?? ".";
            return r === '"' ? r = "``" : r === "|" ? r = "\\lvert" : r = _n[r] ?? r, n === '"' ? n = "''" : n === "|" ? n = "\\rvert" : n = _n[n] ?? n, r === "." && n === "." ? e : ((r === "." || n === ".") && t === "normal" && (t = "scaled"), t === "scaled" ? `\\left${r}${e}\\right${n}}` : t === "big" ? `${`\\Bigl${r}`}${e}${`\\Bigr${n}`})` : r + e + n);
          }
          wrapArguments(e) {
            return this.wrapString(B(e).map((t) => this.serialize(t)).join(", "), this.options.applyFunctionStyle(e, this.level));
          }
          serializeSymbol(e, t) {
            var i;
            return (t == null ? void 0 : t.kind) === "function" ? as(ee(e) ?? "") ?? "" : ((i = t == null ? void 0 : t.serialize) == null ? void 0 : i.call(t, this, e)) ?? as(ee(e)) ?? "";
          }
          serializeFunction(e, t) {
            if (t != null && t.serialize) return t.serialize(this, e);
            let i = M(e);
            return as(i, "auto") + this.wrapArguments(e);
          }
          serialize(e) {
            if (e == null) return "";
            this.level += 1;
            try {
              let t = (() => {
                let i = Im(e, this.options);
                if (i) return i;
                let r = ye(e);
                if (r !== null) return `\\text{${r}}`;
                let n = ee(e);
                if (n !== null) return this.serializeSymbol(e, this.dictionary.ids.get(n));
                let a = M(e);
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
        function Pm(e) {
          var s;
          let t = ((s = e.match(/^([^_]+)/)) == null ? void 0 : s[1]) ?? "", i = si.findIndex((o) => t === o[0]);
          if (i >= 0) return [si[i][1], e.substring(si[i][0].length)];
          let r = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10" };
          if (i = Object.keys(r).findIndex((o) => e.startsWith(o)), i >= 0) {
            let o = Object.keys(r)[i];
            return [r[o], e.substring(o.length)];
          }
          let n = e.codePointAt(0);
          if (i = si.findIndex((o) => o[2] === n), i >= 0) return [si[i][1], e.substring(1)];
          let a = { plus: "+", minus: "-", pm: "\\pm", ast: "\\ast", dag: "\\dag", ddag: "\\ddag", hash: "\\#", bottom: "\\bot", top: "\\top", bullet: "\\bullet", circle: "\\circ", diamond: "\\diamond", times: "\\times", square: "\\square", star: "\\star" };
          if (i = Object.keys(a).findIndex((o) => t === o), i >= 0) {
            let o = Object.keys(a)[i];
            return [a[o], e.substring(o.length)];
          }
          return [t, e.substring(t.length)];
        }
        function Lm(e) {
          let [t, i] = Pm(e), r = [];
          for (; i.length > 0; ) {
            let a = i.match(/^_([a-zA-Z]+)(.*)/);
            if (!a || !rs[a[1]]) break;
            r.push(a[1]), i = a[2];
          }
          let n = [];
          for (; i.length > 0; ) {
            let a = i.match(/^_([a-zA-Z]+)(.*)/);
            if (!a || !ns[a[1]]) break;
            n.push(a[1]), i = a[2];
          }
          return [t, r, n, i];
        }
        function Ln(e, t = !0, i = "auto") {
          let [r, n, a, s] = Lm(e);
          for (let o of n) rs[o] && (r = rs[o](r));
          if (t) {
            let o = [], l = [], u = r.match(/^([^\d].*?)(\d+)$/);
            for (u && (l.push(u[2]), r = u[1]); s.length > 0; ) if (s.startsWith("__")) {
              let [f, h] = Ln(s.substring(2), !1, "none");
              o.push(f), s = h;
            } else if (s.startsWith("_")) {
              let [f, h] = Ln(s.substring(1), !1, "none");
              l.push(f), s = h;
            } else break;
            o.length > 0 && (r = yn("^", r, o.join(","))), l.length > 0 && (r = yn("_", r, l.join(",")));
          }
          for (let o of a) ns[o] && (r = ns[o](r));
          if (a.length === 0 && i !== "none") switch (i) {
            case "auto":
              jo(r) > 1 && (r = `\\mathrm{${r}}`);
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
        function as(e, t = "auto") {
          if (e === null) return null;
          if (an.test(e)) return e;
          let i = e.match(/^(_+)(.*)/);
          if (i) {
            let [a, s] = Ln(i[2], !0, "none");
            return `\\operatorname{${"\\_".repeat(i[1].length) + a + s}}`;
          }
          let [r, n] = Ln(e, !0, t);
          return n.length > 0 ? `\\operatorname{${e}}` : r;
        }
        function zm(e, t, i) {
          return new Dm(t, i).serialize(e);
        }
        var tu = { PositiveInfinity: "+oo", NegativeInfinity: "-oo", ComplexInfinity: "~oo", NaN: "NaN", Pi: "pi", ExponentialE: "e", ImaginaryUnit: "i", ContinuationPlaceholder: "...", alpha: "alpha", beta: "beta", gamma: "gamma", delta: "delta", epsilon: "epsilon", epsilonSymbol: "varepsilon", zeta: "zeta", eta: "eta", theta: "theta", thetaSymbol: "vartheta", iota: "iota", kappa: "kappa", lambda: "lambda", mu: "mu", nu: "nu", xi: "xi", omicron: "omicron", pi: "pi", rho: "rho", sigma: "sigma", tau: "tau", upsilon: "upsilon", phi: "phi", phiSymbol: "varphi", chi: "chi", psi: "psi", omega: "omega", Gamma: "Gamma", Delta: "Delta", Theta: "Theta", Lambda: "Lambda", Xi: "Xi", Sigma: "Sigma", Upsilon: "Upsilon", Phi: "Phi", Psi: "Psi", Omega: "Omega" }, iu = { Add: [(e, t) => {
          var i;
          return ((i = e.ops) == null ? void 0 : i.reduce((r, n) => {
            if (n.operator === "Negate") {
              let a = t(n.op1, 10);
              return r === "" ? `-${a}` : a.startsWith("+") ? `${r} - ${a.substring(1)}` : a.startsWith("-") ? `${r} + ${a.substring(1)}` : `${r} - ${a}`;
            }
            return ru(r, t(n, 10));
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
              typeof i != "number" && i.im !== 0 && os(t(e.op2, 12), ru(i.re.toString(), `${i.im}i`));
              let r = e.op2;
              if ((r.symbol || r.operator === "Power" || r.operator === "Square" || typeof rr[r.operator] == "string") && Ki(i) && i[0] === 1) {
                let n = i[1];
                return `${t(r, 12)}/${n}`;
              }
              return os(t(e.op1, 12), t(e.op2, 12));
            }
          }
          return e.ops.reduce((i, r) => os(i, t(r, 12)), "");
        }, 12], Divide: ["/", 13], Power: [(e, t) => {
          let i = t(e.op2, 14);
          if (i === "1") return t(e.op1);
          if (i === "(1/2)" || i === "1/2" || i === "0.5") return `sqrt(${t(e.op1)})`;
          if (i === "-0.5") return `(1/sqrt(${t(e.op1)}))`;
          let r = t(e.op1, 14);
          return r.startsWith("-") && (r = `(${r})`), i.length === 1 ? `${r}^${i}` : `${r}^${ct(i)}`;
        }, 15], Equal: ["===", 8], NotEqual: ["!==", 8], LessEqual: ["<=", 9], GreaterEqual: [">=", 9], Less: ["<", 9], Greater: [">", 9], And: ["&&", 4], Or: ["||", 3], Not: ["!", 14] }, rr = { Abs: (e, t) => `|${t(e.op1)}|`, Sin: "sin", Cos: "cos", Tan: "tan", Sec: "sec", Csc: "csc", Arcsin: "arcsin", Arccos: "arccos", Arctan: "arctan", Sinh: "sinh", Cosh: "cosh", Tanh: "tanh", Sech: "sech", Csch: "csch", Coth: "coth", Ceil: "ceil", Exp: "exp", Factorial: (e, t) => `${t(e.op1, 12)}!`, Floor: "floor", Log: "log", Ln: "ln", Log10: "log10", Sqrt: "sqrt", Root: (e, t) => {
          let i = e.op1, r = e.op2;
          return r.is(2) ? `sqrt${ct(t(i))}` : `root${ct(t(r))}${ct(t(i))}`;
        }, Square: (e, t) => `${t(e.op1, 12)}^2`, Det: "det", Dim: "dim", Mod: "mod", GCD: "gcd", LCM: "lcm", Lub: "lub", Glb: "glb", Max: "max", Min: "min", PlusMinus: (e, t) => {
          let [i, r] = e.ops ?? [];
          if (!r) return t(i);
          if (i && r) {
            let n = t(i), a = t(r);
            return `${n} ± ${a}`;
          }
          return i ? `± ${t(i)}` : r ? `± ${t(r)}` : "0";
        }, Sum: (e, t) => ss(e, "sum", t), Product: (e, t) => ss(e, "prod", t), Integrate: (e, t) => ss(e, "int", t), Limit: (e, t) => {
          var n;
          let [i, r] = e.ops ?? [];
          if ((i == null ? void 0 : i.operator) === "Function") {
            let a = ((n = i.ops) == null ? void 0 : n.slice(2)) ?? [], s = i.op1 ?? i, o = null;
            return a.length === 1 && (o = a[0]), o ? `lim_(${t(o)} -> ${t(r)}) ${t(s)}` : `lim_(${t(r)}) ${t(s)}`;
          } else if (i != null && i.symbol) return `lim_(x -> ${t(r)}) ${t(i)}(x)`;
          return "lim";
        }, Delimiter: (e, t) => {
          var i;
          return Fm(e.ops[0], (i = e.ops[1]) == null ? void 0 : i.string, t);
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
        function ss(e, t, i) {
          let [r, ...n] = e.ops ?? [], a = [], s, o = [];
          if ((r == null ? void 0 : r.operator) === "Function") {
            o = r.ops.slice(1) ?? [];
            let u = r.op1 ?? r;
            u.operator === "Block" ? s = i(u.op1 ?? u) : s = i(u);
          } else if (r != null && r.symbol) o = [], s = i(r);
          else return "int()";
          let l = t;
          for (let u of n) if (["Range", "Tuple", "Pair", "Single", "Limits"].includes(u.operator) && u.nops !== 0) {
            if (u.nops === 2) u.op1.symbol ? (u.op1.symbol !== "Nothing" && a.push(u.op1), u.op2.symbol !== "Nothing" && (t === "int" ? l += `_${ct(i(u.op2))}` : l += "_" + ct(`${u.op1.symbol}=${i(u.op2)}`))) : (u.op1.symbol !== "Nothing" && (l += `_${ct(i(u.op1))}`), u.op2.symbol !== "Nothing" && (l += `^${ct(i(u.op2))}`));
            else if (u.nops === 3) {
              let f = "";
              u.op1.symbol !== "Nothing" && (a.push(u.op1), f = u.op1.symbol ?? "");
              let h = u.op2.symbol !== "Nothing" ? u.op2 : null, m = u.op3.symbol !== "Nothing" ? u.op3 : null;
              h ? t === "int" || !f ? l += `_${ct(i(h))}` : l += "_" + ct(`${f}=${i(h)}`) : t !== "int" && (l += `_${ct(i(u.op1))}`), m && (l += `^${ct(i(m))}`);
            }
          }
          return t === "int" ? l += ct(s + o.map((u) => ` d${i(u)}`).join(" ")) : l += ct(s), l;
        }
        function Fm(e, t, i) {
          t || (t = "(,)");
          let r = "", n = "", a = "";
          if (t.length === 1 && (r = t), t.length === 2 && (n = t[0], a = t[1]), t.length === 3 && (n = t[0], r = t[1], a = t[2]), !e) return `${n}${a}`;
          let s = [e];
          return e.operator === "Sequence" && (s = e.ops), `${n}${s.map((o) => i(o)).join(r)}${a}`;
        }
        function ct(e, t = 0, i = -1) {
          return t > i && !/^\(.+\)$/.test(e) ? `(${e})` : e;
        }
        function zn(e, t = {}) {
          var i;
          return (i = t.symbols) != null && i[e] ? t.symbols[e] : tu[e] ? tu[e] : e.startsWith("_") ? e : rr[e] && typeof rr[e] == "string" ? rr[e] : e.length === 1 ? e : `"${e}"`;
        }
        function Fn(e, t = {}, i = 0) {
          var a, s, o;
          if (e === void 0) return "[undefined]";
          if (e === null) return "[null]";
          if (e.symbol) return zn(e.symbol, t);
          let r = (l, u = 0) => Fn(l, t, u);
          if (e.string) return `"${e.string.replace(/"/g, '\\"')}"`;
          let n = e.numericValue;
          if (n !== null) return e.isNaN ? zn("NaN", t) : e.isFinite === !1 ? e.isNegative !== !0 && e.isPositive !== !0 ? zn("ComplexInfinity", t) : zn(e.isNegative ? "NegativeInfinity" : "PositiveInfinity", t) : n.toString();
          if (e.operator) {
            let l = t.operators ? { ...iu, ...t.operators } : iu, [u, f] = l[e.operator] ?? [];
            if (u) {
              let m = "";
              if (typeof u == "function") m = u(e, r);
              else {
                if (e.nops === 1) return `${u}${r(e.op1, f + 1)}`;
                m = ((a = e.ops) == null ? void 0 : a.map((x) => r(x, f + 1)).join(` ${u} `)) ?? "";
              }
              return ct(m, i, f);
            }
            let h = (t.functions ? { ...rr, ...t.functions } : rr)[e.operator];
            return typeof h == "function" ? h(e, r) : typeof h == "string" ? `${h}(${((s = e.ops) == null ? void 0 : s.map((m) => r(m)).join(", ")) ?? ""})` : `${e.operator}(${((o = e.ops) == null ? void 0 : o.map((m) => r(m)).join(", ")) ?? ""})`;
          }
          return JSON.stringify(e.json);
        }
        function os(e, t) {
          return e ? t ? ((t.startsWith("-") || t.startsWith("+")) && (t = `(${t})`), e.match(/^[-+]?\d+$/) && t.match(/^[a-zA-Z\(]/) ? e + t : `${e} * ${t}`) : e : t;
        }
        function ru(e, t) {
          return e ? t ? t.startsWith("-") ? `${e} - ${t.substring(1)}` : t.startsWith("+") ? `${e} + ${t.substring(1)}` : `${e} + ${t}` : e : t;
        }
        function nu(e, t) {
          for (e.isInteger() && t.isInteger(); !t.isZero(); ) [e, t] = [t, e.modulo(t)];
          return e.abs();
        }
        function Rm(e, t) {
          return e.mul(t).div(nu(e, t));
        }
        function Om(e, t) {
          if (!t.isInteger() || t.isNegative()) return e._BIGNUM_NAN;
          if (t.lessThan(1)) return e._BIGNUM_ONE;
          let i = t;
          for (; t.greaterThan(2); ) t = t.minus(2), i = i.mul(t);
          return i;
        }
        function Rn(e) {
          return e.isFinite() ? e.d.length > 3 || e.d.length === 3 && e.d[0] >= 90 ? !1 : (e.precision() <= 16, e.e < 308 && e.e > -306) : !0;
        }
        var ls = class Pc extends Ge {
          constructor(i, r) {
            super();
            b(this, "__brand");
            b(this, "decimal");
            b(this, "bignum");
            if (this.bignum = r, typeof i == "number") this.decimal = r(i), this.im = 0;
            else if (i instanceof he) this.decimal = i, this.im = 0;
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
            if (this.isExact) return this._makeExact(Je(this.decimal));
          }
          toJSON() {
            return this.isNaN ? "NaN" : this.isPositiveInfinity ? "PositiveInfinity" : this.isNegativeInfinity ? "NegativeInfinity" : this.isComplexInfinity ? "ComplexInfinity" : this.im === 0 ? Rn(this.decimal) ? this.decimal.toNumber() : { num: On(this.decimal) } : Rn(this.decimal) ? ["Complex", wt(this.decimal.toNumber()), wt(this.im)] : ["Complex", { num: On(this.decimal) }, wt(this.im)];
          }
          toString() {
            if (this.isZero) return "0";
            if (this.isOne) return "1";
            if (this.isNegativeOne) return "-1";
            if (this.im === 0) return On(this.decimal);
            if (this.decimal.isZero()) return this.im === 1 ? "i" : this.im === -1 ? "-i" : `${gt(this.im)}i`;
            if (this.isComplexInfinity) return "~oo";
            let i = "";
            return this.im === 1 ? i = "+ i" : this.im === -1 ? i = "- i" : this.im > 0 ? i = `+ ${this.im}i` : i = `- ${-this.im}i`, `(${On(this.decimal)} ${i})`;
          }
          clone(i) {
            return new Pc(i, this.bignum);
          }
          _makeExact(i) {
            return new tt(i, (r) => this.clone(r), this.bignum);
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
            if (this.isOne) return typeof i == "number" || i instanceof he ? this.clone(i) : this.clone({ re: i.bignumRe ?? i.re, im: i.im });
            if (typeof i == "number") return this.im === 0 ? this.clone(this.decimal.mul(i)) : this.clone({ re: this.decimal.mul(i), im: this.im * i });
            if (i instanceof he) return this.im === 0 ? this.clone(this.decimal.mul(i)) : this.clone({ re: this.decimal.mul(i), im: this.im * i.toNumber() });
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
            if (i instanceof Ge) {
              if (i.isNaN) return this.clone(NaN);
              if (i.isZero) return this.clone(1);
              if (i.isOne) return this;
              i.im ? i = { re: i.re, im: i.im } : i = i.re;
            }
            if (typeof i == "object" && ("re" in i || "im" in i)) {
              let [u, f] = [(i == null ? void 0 : i.re) ?? 0, (i == null ? void 0 : i.im) ?? 0];
              if (Number.isNaN(f) || Number.isNaN(u)) return this.clone(NaN);
              if (f === 0) i = u;
              else {
                if (this.im === 1 / 0) return this.clone(NaN);
                if (this.isNegativeInfinity) return this.clone(0);
                if (this.isPositiveInfinity) return this.clone({ im: 1 / 0 });
                let h = this.pow(u), m = this.decimal.ln().mul(f), x = this.clone({ re: m.cos(), im: nr(m.sin().toNumber()) });
                return h.mul(x);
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
            let r = this.decimal, n = this.im, a = r.mul(r).add(n * n).sqrt(), s = he.atan2(n, r), o = a.pow(i), l = s.mul(i);
            return this.clone({ re: o.mul(l.cos()), im: nr(o.mul(l.sin()).toNumber()) });
          }
          root(i) {
            if (!Number.isInteger(i)) return this._makeExact(NaN);
            if (i === 0) return this._makeExact(NaN);
            if (i === 1) return this;
            if (this.isZero) return this;
            if (this.isOne) return this;
            if (this.isNegativeOne) return this;
            if (this.im === 0) return this.decimal.isNegative() ? this._makeExact(NaN) : i === 2 ? this.clone(this.decimal.sqrt()) : i === 3 ? this.clone(this.decimal.cbrt()) : this.clone(this.decimal.pow(1 / i));
            let r = this.decimal, n = this.im, a = r.mul(r).add(n * n).sqrt(), s = he.atan2(n, r), o = a.pow(1 / i), l = s.div(i);
            return this.clone({ re: o.mul(l.cos()), im: nr(o.mul(l.sin()).toNumber()) });
          }
          sqrt() {
            if (this.isZero || this.isOne) return this;
            if (this.im !== 0) {
              let i = this.decimal, r = this.im, n = i.mul(i).add(r * r).sqrt(), a = i.add(n).div(2).sqrt(), s = nr(Math.sign(r) * n.sub(i).div(2).sqrt().toNumber());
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
            let r = this.decimal, n = this.im, a = r.mul(r).add(n * n).sqrt(), s = he.atan2(n, r).toNumber();
            return i === void 0 ? this.clone({ re: a.ln(), im: s }) : this.clone({ re: a.log(i), im: s });
          }
          exp() {
            if (this.isNaN) return this._makeExact(NaN);
            if (this.isZero) return this._makeExact(1);
            if (this.isNegativeInfinity) return this._makeExact(0);
            if (this.isPositiveInfinity) return this._makeExact(1 / 0);
            if (this.im !== 0) {
              let i = this.decimal.exp();
              return this.clone({ re: i.mul(nr(Math.cos(this.im))), im: nr(i.mul(Math.sin(this.im)).toNumber()) });
            }
            return this.clone(this.decimal.exp());
          }
          floor() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : this.decimal.isInteger() ? this : this._makeExact(Je(this.decimal.floor()));
          }
          ceil() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : this.decimal.isInteger() ? this : this._makeExact(Je(this.decimal.ceil()));
          }
          round() {
            return this.isNaN || this.im !== 0 ? this._makeExact(NaN) : this.decimal.isInteger() ? this : this._makeExact(Je(this.decimal.round()));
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
        function On(e) {
          let t = e.toString();
          if (e.isInteger() && t.includes("e")) {
            let i = e.toFixed(), r = i.match(/0+$/);
            if ((r ? r[0].length : 0) <= 5) return i;
          }
          return t;
        }
        function nr(e) {
          return Math.abs(e) <= 1e-14 ? 0 : e;
        }
        var us = class Lc extends Ge {
          constructor(i, r) {
            super();
            b(this, "__brand");
            b(this, "decimal");
            b(this, "bignum");
            if (this.bignum = r, typeof i == "number") this.decimal = i, this.im = 0;
            else if (i instanceof he) this.decimal = i.toNumber(), this.im = 0;
            else {
              let n = i.re === void 0 ? 0 : i.re instanceof he ? i.re.toNumber() : i.re;
              this.decimal = n, this.im = i.im ?? 0, isFinite(this.im) || (this.decimal = this.im);
            }
            isNaN(this.im);
          }
          _makeExact(i) {
            return new tt(i, (r) => this.clone(r), this.bignum);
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
            return this.isNaN ? "NaN" : this.isPositiveInfinity ? "PositiveInfinity" : this.isNegativeInfinity ? "NegativeInfinity" : this.im === 0 ? wt(this.decimal) : ["Complex", wt(this.decimal), wt(this.im)];
          }
          toString() {
            if (this.isZero) return "0";
            if (this.isOne) return "1";
            if (this.isNegativeOne) return "-1";
            if (this.im === 0) return gt(this.decimal);
            if (this.decimal === 0) return this.im === 1 ? "i" : this.im === -1 ? "-i" : `${gt(this.im)}i`;
            if (this.isComplexInfinity) return "~oo";
            let i = "";
            return this.im === 1 ? i = "+ i" : this.im === -1 ? i = "- i" : this.im > 0 ? i = `+ ${gt(this.im)}i` : i = `- ${gt(-this.im)}i`, `(${gt(this.decimal)} ${i})`;
          }
          clone(i) {
            return new Lc(i, this.bignum);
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
            let r = i instanceof he ? i.toNumber() : i;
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
            if (i instanceof he && (i = i.toNumber()), i === 1) return this;
            if (i === -1) return this.neg();
            if (i === 0) return this.clone(0);
            if (this.isOne) return typeof i == "number" || i instanceof he ? this.clone(i) : this.clone({ re: i.bignumRe ?? i.re, im: i.im });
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
            if (i instanceof Ge) {
              if (i.isNaN) return this.clone(NaN);
              if (i.isZero) return this.clone(1);
              if (i.isOne) return this;
              i.im ? i = { re: i.re, im: i.im } : i = i.re;
            }
            if (typeof i == "object" && ("re" in i || "im" in i)) {
              let [u, f] = [(i == null ? void 0 : i.re) ?? 0, (i == null ? void 0 : i.im) ?? 0];
              if (Number.isNaN(f) || Number.isNaN(u)) return this.clone(NaN);
              if (f === 0) i = u;
              else {
                if (this.im === 1 / 0) return this.clone(NaN);
                if (this.isNegativeInfinity) return this.clone(0);
                if (this.isPositiveInfinity) return this.clone({ im: 1 / 0 });
                let h = this.pow(u).re, m = Math.log(this.decimal) * f;
                return this.clone({ re: au(h * Math.cos(m)), im: au(h * Math.sin(m)) });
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
        function au(e) {
          return Math.abs(e) <= 1e-14 ? 0 : e;
        }
        var su = class {
          constructor(e, t) {
            b(this, "engine");
            b(this, "terms", []);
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
            n.length === 1 ? this.add(n[0], e.One) : n.length > 0 && ou(e, n).forEach((a) => this.add(a, e.One));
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
            let n = Vm(e, r);
            if (!n.isZero) {
              if (i.length === 0) return e.box(n);
              i.push(e.box(n));
            }
            return li(e, i);
          }
          asExpression() {
            let e = this.engine, t = this.terms;
            return t.length === 0 ? e.Zero : li(e, t.map(({ coef: i, term: r }) => {
              if (i.length === 0) return r;
              let n = ou(e, i);
              if (n.length === 0) return r;
              if (n.length > 1) return ft(e, [li(e, n.map((s) => e.box(s))), r]);
              let a = n[0];
              return a.isNaN ? e.NaN : a.isZero ? e.Zero : a.eq(1) ? r : a.eq(-1) ? r.neg() : r.is(1) ? e.box(a) : r.mul(e.box(a));
            }));
          }
        };
        function ou(e, t) {
          let i = (a) => e.bignum(a), r = (a) => new tt(a, n, i), n = e.precision > Ci ? (a) => new ls(a, i) : (a) => new us(a, r);
          return tt.sum(t, n, i);
        }
        function Vm(e, t) {
          let i = (s) => e.bignum(s), r = (s) => new tt(s, n, i), n = e.precision > Ci ? (s) => new ls(s, i) : (s) => new us(s, r), a = tt.sum(t, n, i);
          return a.length === 0 ? r(0) : a.length === 1 ? a[0].N() : a.reduce((s, o) => s.add(o).N());
        }
        function li(e, t) {
          var r;
          if (t = Ze(t, "Add"), t = t.filter((n) => n.numericValue === null || !n.is(0)), t.length === 0) return e.Zero;
          if (t.length === 1 && !t[0].isIndexedCollection) return t[0];
          let i = [];
          for (let n = 0; n < t.length; n++) {
            let a = t[n];
            if (a.isNumberLiteral) {
              let s = a.numericValue;
              if (typeof s == "number" || F(s.type, "real") && !s.isExact || F(s.type, "integer")) {
                let o = t[n + 1];
                if (o) {
                  let l = (r = Zn(o)) == null ? void 0 : r.numericValue;
                  if (l !== void 0) {
                    let u = typeof l == "number" ? l : l == null ? void 0 : l.re;
                    if (u !== 0) {
                      let f = typeof s == "number" ? s : s.re;
                      i.push(e.number(e._numericValue({ re: f, im: u ?? 0 }))), n++;
                      continue;
                    }
                  }
                }
              }
            }
            i.push(a);
          }
          return i.length === 1 ? i[0] : e._fn("Add", [...i].sort(Ba));
        }
        function Bm(e) {
          return e.length === 0 ? "finite_integer" : e.length === 1 ? e[0].type : lt(...e.map((t) => t.type.type));
        }
        function Ue(...e) {
          return e.length > 0, e.every((t) => t.isValid) ? new su(e[0].engine, e).asExpression() : e[0].engine._fn("Add", e);
        }
        function Zm(...e) {
          return e.length > 0, e.every((t) => t.isValid) ? (e = e.map((t) => t.isNumberLiteral ? t.evaluate() : t.N()), new su(e[0].engine, e).N()) : e[0].engine._fn("Add", e);
        }
        function Ut(e, t) {
          if (e.operator === "Negate" && t.operator === "Negate") return Ut(e.op1, t.op1);
          let i = e.engine;
          if (e.operator === "Negate") return Ut(e.op1, t).neg();
          if (t.operator === "Negate") return Ut(e, t.op1).neg();
          if (e.operator === "Divide" && t.operator === "Divide") {
            let r = e.op2.mul(t.op2);
            return Ut(e.op1, t.op1).div(r);
          }
          return e.operator === "Divide" ? Ut(e.op1, t).div(e.op2) : t.operator === "Divide" ? Ut(e, t.op1).div(t.op2) : e.operator === "Add" ? Ue(...e.ops.map((r) => Ut(r, t))) : t.operator === "Add" ? Ue(...t.ops.map((r) => Ut(e, r))) : new ui(i, [e, t]).asExpression();
        }
        function Vn(e, t) {
          if (t.length === 0) return null;
          if (t.length === 1) return t[0];
          if (t.length === 2) return Ut(t[0], t[1]);
          let i = Vn(e, t.slice(1));
          return i === null ? null : Ut(t[0], i);
        }
        var Fr = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1], [1, 6, 15, 20, 15, 6, 1], [1, 7, 21, 35, 35, 21, 7, 1], [1, 8, 28, 56, 70, 56, 28, 8, 1]];
        function lu(e, t) {
          for (; e >= Fr.length; ) {
            let i = Fr.length, r = [1], n = Fr[i - 1];
            for (let a = 1; a < i; a++) r[a] = n[a - 1] + n[a];
            r[i] = 1, Fr.push(r);
          }
          return Fr[e][t];
        }
        function Gm(e) {
          let t = e.reduce((r, n) => r + n, 0), i = 1;
          for (let r = 0; r < e.length; r += 1) i *= lu(t, e[r]), t -= e[r];
          return i;
        }
        function* uu(e, t) {
          if (e === 1) {
            yield [t];
            return;
          }
          for (let i = 0; i <= t; i += 1) for (let r of uu(e - 1, t - i)) yield [i, ...r];
        }
        function cs(e, t) {
          let i = e.engine;
          if (t < 0) {
            let s = cs(e, -t);
            return s ? s.inv() : null;
          }
          if (t === 0) return i.One;
          if (t === 1) return Wt(e);
          if (e.operator === "Negate" && Number.isInteger(t)) {
            let s = t % 2 === 0 ? 1 : -1, o = cs(e.op1, t);
            return o === null ? null : s > 0 ? o : o.neg();
          }
          if (e.operator, e.operator !== "Add") return null;
          let r = e.ops, n = uu(r.length, t), a = [];
          for (let s of n) {
            let o = [i.number(Gm(s))];
            for (let l = 0; l < s.length; l += 1) s[l] !== 0 && (s[l] === 1 ? o.push(r[l]) : o.push(r[l].pow(s[l])));
            a.push(bt(...o));
          }
          return Ue(...a);
        }
        function jm(e, t, i) {
          var n;
          let r = null;
          if (t === "Divide") {
            let a = Wt(i[0]);
            return a === null ? null : a.operator === "Add" ? Ue(...a.ops.map((s) => s.div(i[1]))) : e._fn("Divide", [a, i[1]]);
          }
          if (t === "Multiply") return Vn(e, i);
          if (t === "Negate") return ((n = Wt(i[0])) == null ? void 0 : n.neg()) ?? null;
          if (t === "Add") return Ue(...i.map((a) => Wt(a) ?? a));
          if (t === "Power") {
            let a = ze(i[1]);
            r = a !== null ? cs(i[0], a) : null;
          }
          return r;
        }
        function Wt(e) {
          return e = e == null ? void 0 : e.canonical, !e || typeof e.operator != "string" ? null : Di(e.operator) ? e.engine._fn(e.operator, e.ops.map((t) => Wt(t) ?? t)) : jm(e.engine, e.operator, e.ops ?? []);
        }
        function fs(e) {
          if (!e.operator || !e.ops) return null;
          let t = e.ops.map((r) => fs(r) ?? r), i = e.engine.function(e.operator, t);
          return Wt(i) ?? i;
        }
        function Um(e) {
          let t = -1;
          for (; e.operator === "Negate"; ) e = e.op1, t = -t;
          return t === 1 ? e : e.isNumberLiteral ? e.neg() : e.engine._fn("Negate", [e]);
        }
        function Rr(e) {
          let t = -1;
          for (; e.operator === "Negate"; ) e = e.op1, t = -t;
          if (t === 1) return e;
          if (e.numericValue !== null) return e.neg();
          let i = e.engine;
          return e.operator === "Subtract" ? e.op2.sub(e.op1) : e.operator === "Add" ? Ue(...e.ops.map((r) => Rr(r))) : e.operator === "Multiply" ? cu(i, e.ops) : e.operator === "Divide" ? Rr(e.op1).div(e.op2) : i._fn("Negate", [e]);
        }
        function cu(e, t) {
          if (t.length === 0) return e.NegativeOne;
          if (t.length === 1) return Rr(t[0]);
          let i = [], r = !1;
          for (let n of t) !r && n.operator === "Negate" ? (r = !0, n.op1.is(1) || i.push(n.op1)) : i.push(n);
          if (!r) {
            i = [];
            for (let n of t) r || n.numericValue === null && !n.isInteger ? i.push(n) : (r = !0, n.is(-1) || i.push(n.neg()));
          }
          if (r) return e._fn("Multiply", i.sort(it));
          if (!r) {
            i = [];
            for (let n of t) r || n.numericValue === null || !n.isNumber ? i.push(n) : (r = !0, n.is(-1) || i.push(n.neg()));
          }
          return r ? e._fn("Multiply", i.sort(it)) : e._fn("Negate", [e._fn("Multiply", [...t].sort(it))]);
        }
        function wi(e, t) {
          let i = e.engine;
          if (!e.isValid || !t.isValid) return i._fn("Divide", [e, t]);
          if (e.isNaN || t.isNaN) return i.NaN;
          if (t.is(0)) return e.is(0) ? i.NaN : i.ComplexInfinity;
          if (e.is(0)) return i.Zero;
          if (t.is(0) === !1 && (e.symbol !== null && e.symbol === t.symbol && e.isConstant || e.isSame(t))) return i.One;
          if (e.operator === "Negate" && t.operator === "Negate" && (e = e.op1, t = t.op1), e.operator === "Divide" && t.operator === "Divide") return wi(ft(i, [e.op1, t.op2]), ft(i, [e.op2, t.op1]));
          if (e.operator === "Divide") return wi(e.op1, ft(i, [e.op2, t]));
          if (t.operator === "Divide") return wi(ft(i, [e, t.op2]), t.op1);
          if (t.is(1)) return e;
          if (t.is(-1)) return e.neg();
          if (e.is(1)) return t.inv();
          if (t.isInfinity) return e.isInfinity ? i.NaN : i.Zero;
          if (e.operator === "Sqrt" && t.operator === "Sqrt") {
            let f = ze(e.op1), h = ze(t.op1);
            if (f !== null && h !== null) return i.number(i._numericValue({ radical: f * h, rational: [1, h] }));
          } else if (e.operator === "Sqrt") {
            let f = ze(e.op1), h = ze(t);
            if (f !== null && h !== null) return i.number(i._numericValue({ radical: f, rational: [1, h] }));
          } else if (t.operator === "Sqrt") {
            let f = ze(e), h = ze(t.op1);
            if (f !== null && h !== null) return i.number(i._numericValue({ radical: h, rational: [f, h] }));
          }
          let r = e.numericValue, n = t.numericValue;
          if (r !== null && n !== null) {
            if (typeof r != "number" && r.im !== 0 || typeof n != "number" && n.im !== 0) return i._fn("Divide", [e, t]);
            if (typeof r == "number" && Number.isInteger(r) && typeof n == "number" && Number.isInteger(n)) return i.number([r, n]);
            if (typeof r == "number" && Number.isInteger(r)) {
              if (r === 0) return i.Zero;
              if (typeof n != "number" && F(n.type, "integer")) {
                let f = n.bignumRe;
                if (f !== void 0) {
                  if (f.isInteger()) return i.number([Je(r), Je(f)]);
                } else {
                  let h = n.re;
                  if (Number.isInteger(h)) return i.number([r, h]);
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
          return u.isOne ? l.is(1) ? s : i._fn("Divide", [s, l]) : u.isNegativeOne ? l.is(1) ? s.neg() : i._fn("Divide", [s.neg(), l]) : u.isExact ? s.is(1) && l.is(1) ? i.number(u) : l.is(1) ? ft(i, [i.number(u), s]) : i._fn("Divide", [ft(i, [i.number(u.numerator), s]), ft(i, [i.number(u.denominator), l])]) : i._fn("Divide", [e, t]);
        }
        function ps(e, t) {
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
          let r = new ui(i, [e]);
          return r.div(typeof t == "number" ? i._numericValue(t) : t), r.asRationalExpression();
        }
        function ft(e, t) {
          let i = 1, r = [];
          for (let a of t) {
            let [s, o] = Wm(a);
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
                if (typeof l != "number" && (l = l.re), l >= de) {
                  n.push(s);
                  continue;
                }
                if (s.type.matches("finite_rational")) {
                  let u = s.numericValue, [f, h] = typeof u == "number" ? [u, 1] : [u.numerator.re, u.denominator.re];
                  n.push(e.number(e._numericValue({ rational: [f, h], radical: l }))), a++;
                  continue;
                }
              } else if (o.isNumberLiteral && o.numericValue instanceof Ge) {
                let l = o.numericValue;
                if (l instanceof tt && _t(l.rational) && l.radical !== 1) {
                  let u = xi(s);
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
          return i < 0 ? n.length === 0 ? e.number(-1) : n.length === 1 ? n[0].neg() : cu(e, n) : n.length === 0 ? e.number(1) : n.length === 1 ? n[0] : e._fn("Multiply", [...n].sort(it));
        }
        function Wm(e) {
          let t = 1;
          for (; e.operator === "Negate"; ) t = -t, e = e.op1;
          return e.isNumberLiteral && e.isNegative && (t = -t, e = e.neg()), [e, t];
        }
        function bt(...e) {
          if (e.length > 0, e.length === 1) return e[0];
          let t = e[0].engine, i = Vn(t, e);
          if (i) {
            if (i.operator !== "Multiply") return i;
            e = i.ops;
          }
          return new ui(t, e).asRationalExpression();
        }
        function Jm(...e) {
          e.length > 0;
          let t = e[0].engine;
          e = e.map((r) => r.N());
          let i = Vn(t, e);
          if (i) {
            if (i.operator !== "Multiply") return i;
            e = i.ops;
          }
          return new ui(t, e).asExpression({ numericApproximation: !0 });
        }
        var ui = class zc {
          constructor(t, i, r) {
            b(this, "engine");
            b(this, "coefficient");
            b(this, "terms", []);
            b(this, "_isCanonical", !0);
            if (this.options = r, r = r ? { ...r } : {}, "canonical" in r || (r.canonical = !0), this._isCanonical = r.canonical, this.engine = t, this.coefficient = t._numericValue(1), i) for (let n of i) this.mul(n);
          }
          static from(t) {
            return new zc(t.engine, [t]);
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
                  this.coefficient = this.engine._numericValue(bi(i) ? NaN : 0);
                  return;
                }
                if (t.is(-1)) {
                  _t(i) ? this.coefficient = this.coefficient.neg() : this.coefficient = this.coefficient.mul(this.engine._numericValue(-1).pow(this.engine._numericValue(i)));
                  return;
                }
                if (t.isInfinity) {
                  _t(i) ? this.coefficient = this.engine._numericValue(t.isNegative ? -1 / 0 : 1 / 0) : this.terms.push({ term: t, exponent: i });
                  return;
                }
                _t(i) ? this.coefficient = this.coefficient.mul(a) : this.coefficient = this.coefficient.mul(this.engine._numericValue(a).pow(this.engine._numericValue(i)));
                return;
              }
              let s = El(t);
              if (s !== null) {
                this.coefficient = this.coefficient.mul(this.engine._numericValue({ radical: s[0] * s[1], rational: [1, Number(s[1])] }).pow(this.engine._numericValue(i)));
                return;
              }
              if (!t.symbol) {
                let o;
                [o, t] = t.toNumericValue(), i && !_t(i) && (o = o.pow(this.engine._numericValue(i))), this.coefficient = this.coefficient.mul(o);
              }
            }
            if (t.is(1) && (!i || _t(i)) || t.is(0) === !1 && i && bi(i)) return;
            if (t.is(0)) {
              i && bi(i) ? this.coefficient = this.engine._numericValue(NaN) : this.coefficient = this.engine._numericValue(0);
              return;
            }
            let r = i ?? [1, 1];
            if (t.operator === "Power") {
              let a = xi(t.op2);
              if (a) {
                this.mul(t.op1, Qi(r, a));
                return;
              }
            }
            if (t.operator === "Sqrt") {
              this.mul(t.op1, Qi(r, [1, 2]));
              return;
            }
            if (t.operator === "Root") {
              let a = xi(t.op2);
              if (a) {
                this.mul(t.op1, Qi(r, Jh(a)));
                return;
              }
            }
            if (t.operator === "Divide") {
              this.mul(t.op1, r), this.mul(t.op2, En(r));
              return;
            }
            let n = !1;
            for (let a of this.terms) if (a.term.isSame(t)) {
              a.exponent = Cr(a.exponent, r), n = !0;
              break;
            }
            n || this.terms.push({ term: t, exponent: r });
          }
          div(t) {
            t instanceof Ge ? this.coefficient = this.coefficient.div(t) : this.mul(t, [-1, 1]);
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
              let s = Oa(a.exponent);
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
              let s = Bn(i, a).neg();
              return this.coefficient = i._numericValue(-1), s;
            }
            return Bn(i, a);
          }
          asNumeratorDenominator() {
            let t = this.engine, i = this.coefficient;
            if (i.isZero) return [t.Zero, t.One];
            if (i.isPositiveInfinity || i.isNegativeInfinity) return this.terms.length === 0 ? [i.isPositiveInfinity ? t.PositiveInfinity : t.NegativeInfinity, t.One] : [t.NaN, t.NaN];
            let r = i.isNegativeOne;
            r && (this.coefficient = t._numericValue(1));
            let n = this.groupedByDegrees({ mode: "rational" });
            if (this.coefficient = i, n === null) return [t.NaN, t.NaN];
            let a = n.filter((l) => l.exponent[0] >= 0), s = n.filter((l) => l.exponent[0] < 0).map((l) => ({ exponent: En(l.exponent), terms: l.terms })), o = Bn(t, a);
            return [r ? o.neg() : o, Bn(t, s)];
          }
          asRationalExpression() {
            let [t, i] = this.asNumeratorDenominator();
            return wi(t, i);
          }
        };
        function Hm(e, t) {
          let i = e.engine, r = e.coefficient.gcd(t.coefficient);
          if (r.isOne) return [i._numericValue(1), i.One];
          let n = [];
          for (let a of e.terms) {
            let s = t.terms.find((l) => a.term.isSame(l.term));
            if (!s) continue;
            let o = wl(a.exponent, s.exponent);
            if (_t(o)) n.push(a.term);
            else {
              let [l, u] = Hh(o);
              u === 1 ? n.push(a.term.pow(l)) : l === 1 ? n.push(a.term.root(u)) : n.push(a.term.pow(l).root(u));
            }
          }
          return [r, n.length === 0 ? i.One : bt(...n)];
        }
        function Bn(e, t) {
          let i = t.map(({ terms: r, exponent: n }) => {
            let a = Ze(r, "Multiply"), s = a.length <= 1 ? a[0] : e._fn("Multiply", [...a].sort(it));
            return _t(n) ? s : s.pow(e.number(n));
          });
          return i = Ze(i, "Multiply"), i.length === 0 ? e.One : i.length === 1 ? i[0] : e._fn("Multiply", i.sort(it));
        }
        function fu(e, t, i, r, n) {
          if (t.numericValue !== null && t.isNegative) {
            let a = t.numericValue;
            if (typeof a == "number") return se(e, "Subtract", [i, e.number(-a)], r, n);
            if (t.type.matches("rational")) return se(e, "Subtract", [i, e.number(a.neg())], r, n);
          }
          return t.operator === "Negate" && i.operator !== "Negate" ? se(e, "Subtract", [i, t.op1], r, n) : null;
        }
        function Km(e, t, i, r, n) {
          var s, o, l, u, f;
          let a = r.exclude;
          if (t === "Add" && i.length === 2 && !a.includes("Subtract")) {
            let h = fu(e, i[0], i[1], r, n) ?? fu(e, i[1], i[0], r, n);
            if (h) return h;
          }
          if (t === "Divide" && i.length === 2 && a.includes("Divide")) return se(e, "Multiply", [i[0], e._fn("Power", [i[1], e.NegativeOne])], r, n);
          if (t === "Multiply" && !a.includes("Negate") && i[0].im === 0 && i[0].re === -1) return i.length === 2 ? se(e, "Negate", [i[1]], r) : se(e, "Negate", [e._fn("Multiply", [...i.slice(1)].sort(it))], r, n);
          if (t === "Multiply" && !a.includes("Divide")) {
            let h = new ui(e, i, { canonical: !1 }).asRationalExpression();
            if (h.operator === "Divide") return se(e, h.operator, h.ops, r, n);
          }
          if (t === "Power") {
            if (!a.includes("Exp") && ((s = i[0]) == null ? void 0 : s.symbol) === "ExponentialE") return se(e, "Exp", [i[1]], r, n);
            if (((o = i[1]) == null ? void 0 : o.numericValue) !== null) {
              let h = ze(i[1]);
              if (h === 2 && !a.includes("Square")) return se(e, "Square", [i[0]], r, n);
              if (h !== null && h < 0 && !a.includes("Divide")) return se(e, "Divide", [e.One, h === -1 ? i[0] : i[0].pow(-h)], r, n);
              let m = i[1].re;
              if (!a.includes("Sqrt") && m === 0.5) return se(e, "Sqrt", [i[0]], r, n);
              if (!a.includes("Sqrt") && m === -0.5) return se(e, "Divide", [e.One, e._fn("Sqrt", [i[0]])], r, n);
              if (Ki(m)) {
                let x = jh(m), k = Uh(m);
                if (x === 1) {
                  if (!a.includes("Sqrt") && k === 2) return se(e, "Sqrt", [i[0]], r, n);
                  if (!a.includes("Root")) return se(e, "Root", [i[0], e.number(m[1])], r, n);
                }
                if (x === -1) {
                  if (!a.includes("Sqrt") && k === 2) return se(e, "Divide", [e.One, e._fn("Sqrt", [i[0]])], r, n);
                  if (!a.includes("Root")) return se(e, "Divide", [e.One, e._fn("Root", [i[0], e.number(m[1])])], r, n);
                }
              }
            }
          }
          if (t === "Add" && i.length === 2 && !a.includes("Subtract")) {
            if (((l = i[1]) == null ? void 0 : l.numericValue) !== null) {
              let h = ze(i[1]);
              if (h !== null && h < 0) return se(e, "Subtract", [i[0], e.number(-h)], r, n);
            }
            if (((u = i[1]) == null ? void 0 : u.operator) === "Negate") return se(e, "Subtract", [i[0], i[1].op1], r, n);
          }
          if (t === "Tuple") {
            if (i.length === 1 && !a.includes("Single")) return se(e, "Single", i, r, n);
            if (i.length === 2 && !a.includes("Pair")) return se(e, "Pair", i, r, n);
            if (i.length === 3 && !a.includes("Triple")) return se(e, "Triple", i, r, n);
          }
          if (t === "Function" && i.length > 0 && i[0].operator === "Block") {
            let h = i[0];
            if (h.nops === 1) {
              let m = i.slice(1);
              return m.every((x) => /_\d?/.test(x.symbol)) ? (f = h.op1.ops) != null && f.every((x, k) => {
                var S;
                return x.symbol === ((S = m[k]) == null ? void 0 : S.symbol);
              }) ? se(e, "Function", [e.symbol(h.op1.operator, { canonical: !1 })], r, n) : se(e, "Function", [h.op1], r, n) : se(e, "Function", [h.op1, ...i.slice(1)], r, n);
            }
          }
          return se(e, t, i, r, n);
        }
        function se(e, t, i, r, n) {
          var l, u;
          let a = r.exclude;
          if (t === "Negate" && i.length === 1) {
            let f = (l = i[0]) == null ? void 0 : l.numericValue;
            if (f !== null) {
              if (typeof f == "number") return qt(e, -f, r);
              if (f instanceof he || f instanceof j) return qt(e, f.neg(), r);
              if (Ki(f)) return qt(e, En(f), r);
            }
          }
          if (typeof t == "string" && a.includes(t)) {
            if (t === "Rational" && i.length === 2) return se(e, "Divide", i, r, n);
            if (t === "Complex" && i.length === 2) return se(e, "Add", [i[0], e._fn("Multiply", [i[1] ?? e.symbol("Undefined"), e.I])], r, n);
            if (t === "Sqrt" && i.length === 1) return se(e, "Power", [i[0], a.includes("Half") ? e.number([1, 2]) : e.Half], r, n);
            if (t === "Root" && i.length === 2 && ((u = i[1]) == null ? void 0 : u.numericValue) !== null) {
              let f = ze(i[1]);
              if (f === 2) return se(e, "Sqrt", [i[0]], r);
              if (f !== null) return f < 0 ? se(e, "Divide", [e.One, e._fn("Power", [i[0] ?? e.symbol("Undefined"), e.number([1, -f])])], r, n) : se(e, "Power", [i[0], e.number([1, -f])], r, n);
            }
            if (t === "Square" && i.length === 1) return se(e, "Power", [i[0], e.number(2)], r, n);
            if (t === "Exp" && i.length === 1) return se(e, "Power", [e.E, i[0]], r, n);
            if (t === "Pair" || t == "Single" || t === "Triple") return se(e, "Tuple", i, r, n);
            if (t === "Subtract" && i.length === 2) return se(e, "Add", [i[0], e._fn("Negate", [i[1] ?? e.symbol("Undefined")])], r, n);
            if (t === "Subtract" && i.length === 1) return se(e, "Negate", i, r, n);
          }
          let s = [t, ...i.map((f) => f ? hu(e, f, r) : "Undefined")], o = { ...n ?? {} };
          return r.metadata.includes("latex") ? o.latex = o.latex ?? e.box({ fn: s }).latex : o.latex = "", r.metadata.includes("wikidata") || (o.wikidata = ""), !o.latex && !o.wikidata && r.shorthands.includes("function") ? s : o.latex && o.wikidata ? { fn: s, latex: o.latex, wikidata: o.wikidata } : o.latex ? { fn: s, latex: o.latex } : o.wikidata ? { fn: s, wikidata: o.wikidata } : { fn: s };
        }
        function Qm(e, t) {
          return e = e, t.shorthands.includes("string") ? yi(e) || Xt(e) ? `'${e}'` : e : { str: e };
        }
        function ki(e, t, i, r) {
          if (t === "Half" && i.exclude.includes("Half")) return qt(e, [1, 2], i, r);
          if (r = { ...r }, i.metadata.includes("latex") ? (r.latex = r.latex ?? e.box({ sym: t }).latex, r.latex !== void 0 && (r.latex = r.latex)) : r.latex = void 0, i.metadata.includes("wikidata")) {
            if (r.wikidata === void 0) {
              let n = e.lookupDefinition(t);
              if (n) {
                let a = Oe(n) ? n.operator.wikidata : n.value.wikidata;
                a !== void 0 && (r.wikidata = a);
              }
            }
          } else r.wikidata = void 0;
          return t = t, r.latex === void 0 && r.wikidata === void 0 && i.shorthands.includes("symbol") ? Xt(t) ? t : `\`${t}\`` : r.latex !== void 0 && r.wikidata !== void 0 ? { sym: t, latex: r.latex, wikidata: r.wikidata } : r.latex !== void 0 ? { sym: t, latex: r.latex } : r.wikidata !== void 0 ? { sym: t, wikidata: r.wikidata } : { sym: t };
        }
        function pu(e, t) {
          if (!t.repeatingDecimal) return e;
          let [i, r, n, a] = e.match(/^(.*)\.([0-9]+)([e|E][-+]?[0-9]+)?$/) ?? [];
          if (!n) return e.toLowerCase();
          let s = n[n.length - 1];
          n = n.slice(0, -1);
          let o = 16, l = "";
          for (let u = 0; u < n.length - o; u++) {
            l = n.substring(0, u);
            for (let f = 0; f <= o; f++) {
              let h = n.substring(u, u + f + 1), m = Math.floor((n.length - l.length) / h.length);
              if (m < 3) break;
              if ((l + h.repeat(m + 1)).startsWith(n)) return h === "0" ? s === "0" ? r + "." + l + (a ?? "") : e : r + "." + l + "(" + h + ")" + (a ?? "");
            }
          }
          for (n += s; n.endsWith("0"); ) n = n.slice(0, -1);
          return typeof t.fractionalDigits == "number" && (n = n.slice(0, t.fractionalDigits)), a ? `${r}.${n}${a.toLowerCase()}` : `${r}.${n}`;
        }
        function qt(e, t, i, r) {
          r = { ...r }, i.metadata.includes("latex") || (r.latex = void 0);
          let n = r.latex === void 0 && r.wikidata === void 0 && !i.metadata.includes("latex") && i.shorthands.includes("number"), a = i.exclude;
          if (t instanceof Ge) {
            if (t.isNaN) return ki(e, "NaN", i, r);
            if (t.isPositiveInfinity) return ki(e, "PositiveInfinity", i, r);
            if (t.isNegativeInfinity) return ki(e, "NegativeInfinity", i, r);
            if (t.isComplexInfinity) return ki(e, "ComplexInfinity", i, r);
            if (n) {
              if (t.isZero) return 0;
              if (t.isOne) return 1;
              if (t.isNegativeOne) return -1;
            }
            if (t instanceof tt) {
              t.im;
              let l = (u) => $r(u) ? qt(e, t.rational[0], i) : ["Rational", qt(e, t.rational[0], i), qt(e, t.rational[1], i)];
              return t.radical === 1 ? l(t.rational) : _t(t.rational) ? ["Sqrt", t.radical] : Ra(t.rational) ? ["Negate", ["Sqrt", t.radical]] : t.rational[0] == 1 ? ["Divide", ["Sqrt", t.radical], qt(e, t.rational[1], i)] : t.rational[0] == -1 ? ["Negate", ["Divide", ["Sqrt", t.radical], qt(e, t.rational[1], i)]] : ["Multiply", l(t.rational), ["Sqrt", t.radical]];
            }
            if (t.im === 0) {
              let l = t.bignumRe ?? t.re;
              return qt(e, l, i, r);
            }
            return Number.isFinite(t.im) ? se(e, "Complex", [e.number(t.bignumRe ?? t.re), e.number(t.im)], i, { ...r, wikidata: "Q11567" }) : ki(e, "ComplexInfinity", i, r);
          }
          let s = "";
          if (t instanceof he) {
            let l;
            if (t.isNaN()) l = "NaN";
            else if (!t.isFinite()) l = t.isPositive() ? "PositiveInfinity" : "NegativeInfinity";
            else {
              if (n && Rn(t)) return t.toNumber();
              if (t.isInteger() && t.e < t.precision() + 4) s = t.toFixed(0);
              else {
                let u = i.fractionalDigits, f;
                if (u === "max" ? f = t.toString() : u === "auto" ? f = t.toPrecision(e.precision) : f = t.toDecimalPlaces(u).toString(), s = pu(f, i), n) {
                  let h = t.toNumber();
                  if (h.toString() === s) return h;
                }
              }
            }
            return i.metadata.includes("latex") && (r.latex = r.latex ?? e.box(l ?? { num: s }).latex), l ? r.latex !== void 0 ? { sym: l, latex: r.latex } : n ? l : { sym: l } : r.latex !== void 0 ? { num: s, latex: r.latex } : n ? s : { num: s };
          }
          if (t instanceof j) return t.isInfinite() ? ki(e, "ComplexInfinity", i, r) : t.isNaN() ? (s = "NaN", i.metadata.includes("latex") && (r.latex = r.latex ?? e.box({ num: s }).latex), r.latex !== void 0 ? { num: s, latex: r.latex } : { num: s }) : se(e, "Complex", [e.number(t.re), e.number(t.im)], i, { ...r, wikidata: "Q11567" });
          if (Ki(t)) {
            let l = !a.includes("Rational");
            return n && i.shorthands.includes("function") && Pe(t) ? t[0] === 1 && t[1] === 2 && !a.includes("Half") ? ki(e, "Half", i, r) : [l ? "Rational" : "Divide", t[0], t[1]] : se(e, l ? "Rational" : "Divide", [e.number(t[0]), e.number(t[1])], i, { ...r });
          }
          if (typeof t == "bigint") if (t >= Number.MIN_SAFE_INTEGER && t <= Number.MAX_SAFE_INTEGER) t = Number(t);
          else return i.metadata.includes("latex") && (r.latex = r.latex ?? e.box({ num: t.toString() }).latex), r.latex !== void 0 ? { num: t.toString(), latex: r.latex } : n ? wt(t, i.fractionalDigits) : { num: gt(t, i.fractionalDigits) };
          let o;
          return Number.isNaN(t) ? o = "NaN" : Number.isFinite(t) ? s = pu(t.toString(), i) : o = t > 0 ? "PositiveInfinity" : "NegativeInfinity", i.metadata.includes("latex") && (r.latex = r.latex ?? e.box({ num: s }).latex), o ? r.latex !== void 0 ? { sym: o, latex: r.latex } : n ? o : { sym: o } : r.latex !== void 0 ? { num: s, latex: r.latex } : n && s === t.toString() ? t : { num: s };
        }
        function hu(e, t, i) {
          let r = t.wikidata;
          return t.numericValue !== null ? qt(e, t.numericValue, i, { latex: t.verbatimLatex }) : t.rank > 0 ? t.json : t.string !== null ? Qm(t.string, i) : t.symbol !== null ? ki(e, t.symbol, i, { latex: t.verbatimLatex, wikidata: r }) : t.ops ? t.isValid && (t.isCanonical || t.isStructural) && i.prettify ? Km(e, t.operator, t.structural.ops, i, { latex: t.verbatimLatex, wikidata: r }) : se(e, t.operator, t.structural.ops, i, { latex: t.verbatimLatex, wikidata: r }) : t.json;
        }
        var We = class {
          constructor(e, t) {
            b(this, "engine");
            b(this, "verbatimLatex");
            this.engine = e, (t == null ? void 0 : t.latex) !== void 0 && (this.verbatimLatex = t.latex);
          }
          valueOf() {
            var e;
            try {
              return this.symbol === "True" ? !0 : this.symbol === "False" ? !1 : this.symbol === "NaN" ? NaN : this.symbol === "PositiveInfinity" ? 1 / 0 : this.symbol === "NegativeInfinity" ? -1 / 0 : this.symbol === "ComplexInfinity" ? "~oo" : this.isInfinity ? this.isPositive ? 1 / 0 : this.isNegative ? -1 / 0 : "~oo" : typeof this.string == "string" ? this.string : typeof this.symbol == "string" ? ((e = this.value) == null ? void 0 : e.valueOf()) ?? this.symbol : Fn(this);
            } catch (t) {
              if (t instanceof Ni) {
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
                if (!e.isLazyCollection) return Fn(e);
              }
              return Fn(this);
            } catch (e) {
              if (e instanceof Ni) {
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
            let t = this.toMathJson({ prettify: (e == null ? void 0 : e.prettify) ?? !0 }), i = { imaginaryUnit: "\\imaginaryI", positiveInfinity: "\\infty", negativeInfinity: "-\\infty", notANumber: "\\operatorname{NaN}", decimalSeparator: this.engine.decimalSeparator, digitGroupSeparator: "\\,", exponentProduct: "\\cdot", beginExponentMarker: "10^{", endExponentMarker: "}", digitGroup: 3, truncationMarker: "\\ldots", repeatingDecimal: "vinculum", fractionalDigits: "max", notation: "auto", avoidExponentsInRange: [-7, 20], prettify: !0, materialization: !1, invisibleMultiply: "", invisiblePlus: "", multiply: "\\times", missingSymbol: "\\blacksquare", applyFunctionStyle: Gp, groupStyle: jp, rootStyle: Up, fractionStyle: Wp, logicStyle: Jp, powerStyle: Hp, numericSetStyle: Kp };
            return (e == null ? void 0 : e.fractionalDigits) === "auto" ? i.fractionalDigits = -this.engine.precision : i.fractionalDigits = (e == null ? void 0 : e.fractionalDigits) ?? "max", typeof i.fractionalDigits == "number" && i.fractionalDigits > this.engine.precision && (i.fractionalDigits = this.engine.precision), i = { ...i, ...e ?? {}, fractionalDigits: i.fractionalDigits }, !i.prettify && this.verbatimLatex ? this.verbatimLatex : zm(t, this.engine._indexedLatexDictionary, i);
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
            return hu(this.engine, this, i);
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
            return typeof e == "number" || typeof e == "bigint" || e == null ? !1 : typeof e == "boolean" ? e === !0 ? ((t = this.value) == null ? void 0 : t.symbol) === "True" : e === !1 ? ((i = this.value) == null ? void 0 : i.symbol) === "False" : !1 : typeof e == "string" ? ((r = this.value) == null ? void 0 : r.string) === e : Mr(this, this.engine.box(e));
          }
          isSame(e) {
            return Mr(this, e);
          }
          isEqual(e) {
            return vl(this, e);
          }
          isLess(e) {
            let t = Tn(this, e);
            if (t !== void 0) return t === "<";
          }
          isLessEqual(e) {
            let t = Tn(this, e);
            if (t !== void 0) return t === "<=" || t === "<" || t === "=";
          }
          isGreater(e) {
            let t = Tn(this, e);
            if (t !== void 0) return t === ">";
          }
          isGreaterEqual(e) {
            let t = Tn(this, e);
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
            return mu(this, e);
          }
          get subexpressions() {
            return this.getSubexpressions("");
          }
          get symbols() {
            let e = /* @__PURE__ */ new Set();
            return du(this, e), Array.from(e).sort();
          }
          get unknowns() {
            let e = /* @__PURE__ */ new Set();
            return gu(this, e), Array.from(e).sort();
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
            return Y.unknown;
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
            return Wt(this) ?? this;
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
              return e ?? (e = {}), Tm(this, e.functions, e.vars, e.imports, e.preamble);
            } catch (t) {
              if ((e == null ? void 0 : e.fallback) ?? !0) return Zh(this);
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
        function mu(e, t) {
          let i = !t || e.operator === t ? [e] : [];
          if (e.ops) for (let r of e.ops) i.push(...mu(r, t));
          return i;
        }
        function du(e, t) {
          if (e.symbol) {
            t.add(e.symbol);
            return;
          }
          if (e.ops) for (let i of e.ops) du(i, t);
        }
        function gu(e, t) {
          var i;
          if (e.symbol) {
            let r = e.symbol;
            if (r === "Unknown" || r === "Undefined" || r === "Nothing" || (i = e.valueDefinition) != null && i.isConstant || e.operatorDefinition) return;
            e.engine._getSymbolValue(r) === void 0 && t.add(r);
            return;
          }
          if (e.ops) for (let r of e.ops) gu(r, t);
        }
        var ar = class {
          constructor(e, t, i) {
            b(this, "name");
            b(this, "wikidata");
            b(this, "description");
            b(this, "url");
            b(this, "_engine");
            b(this, "_defValue");
            b(this, "_value");
            b(this, "_type");
            b(this, "inferredType");
            b(this, "_isConstant", !1);
            b(this, "holdUntil", "evaluate");
            b(this, "eq");
            b(this, "neq");
            b(this, "cmp");
            b(this, "collection");
            if (this._engine = e, this.name = t, i.wikidata && (this.wikidata = i.wikidata), i.description && (this.description = i.description), i.url && (this.url = i.url), i.holdUntil && (this.holdUntil = i.holdUntil), i.isConstant && (this._isConstant = i.isConstant, this._defValue = i.value), i.type) {
              let r = i.type instanceof Y ? i.type : ce(i.type);
              if (!cn(r)) throw new Error([`Symbol "${this.name}"`, `The type "${i.type}" is invalid `].join(`
|   `));
              this._type = new Y(r, e._typeResolver), this.inferredType = i.inferred ?? !1, e.listenToConfigurationChange(this);
            }
            if (this._value = yu(this._engine, i.value), this._value) {
              if (!this._type || this._type.isUnknown) this.isConstant ? (this._type = this._value.type, this.inferredType = !1) : (this._type = Ym(e, this._value), this.inferredType = !0);
              else if (!this._value.type.matches(this._type)) throw new Error([`Symbol "${this.name}"`, `The value "${this._value.toString()}" of type "${this._value.type}" is not compatible with the type "${this._type}"`].join(`
|   `));
            }
            if (i.eq && (this.eq = i.eq), i.neq && (this.neq = i.neq), i.cmp && (this.cmp = i.cmp), i.collection && (this.collection = gl(i.collection)), this.holdUntil === "never" && !this.isConstant) throw new Error([`Symbol "${this.name}"`, 'The "holdUntil" property cannot be "never" for a non-constant symbol'].join(`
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
            return this._value === null && (this._value = yu(this._engine, this._defValue)), this._value;
          }
          get type() {
            var e;
            return this._type ?? ((e = this._value) == null ? void 0 : e.type) ?? Y.unknown;
          }
          set type(e) {
            if (this._isConstant) throw new Error(`The type of the constant "${this.name}" cannot be changed`);
            this._type = e instanceof Y ? e : new Y(e, this._engine._typeResolver), this._type.isUnknown && (this._defValue = void 0, this._value = void 0);
          }
          onConfigurationChange() {
            this.isConstant && (this._value = null);
          }
        };
        function yu(e, t) {
          if (t !== void 0) return Ea(t) ? e.parse(t) ?? e.symbol("Undefined") : typeof t == "function" ? e.box(t(e) ?? "Undefined") : t instanceof We ? t : e.box(t);
        }
        function Ym(e, t) {
          return t ? t.type.matches("integer") ? e.type("integer") : t.type.matches("rational") || t.type.matches("real") ? e.type("real") : t.type.matches("complex") ? e.type("number") : t.type : e.type("unknown");
        }
        function Xm(e) {
          return e != null && e instanceof We && e.type.matches("dictionary");
        }
        function sr(e) {
          return e instanceof We;
        }
        function Ke(e) {
          return e.precision > Ci;
        }
        function or(e) {
          let t = 0;
          for (let i = 0; i < e.length; i++) t = Math.imul(31, t) + e.charCodeAt(i) | 0;
          return Math.abs(t);
        }
        function hs(e) {
          return e == null ? [] : typeof e == "string" ? [e] : sr(e) ? hs(e.symbol) : typeof e[Symbol.iterator] == "function" ? Array.from(e).map((t) => typeof t == "string" ? t : t.symbol) : [];
        }
        function ms(e) {
          return e.symbol === "Numbers" ? "number" : e.symbol === "ComplexNumbers" ? "complex" : e.symbol === "ImaginaryNumbers" ? "imaginary" : e.symbol === "RealNumbers" ? "real" : e.symbol === "RationalNumbers" ? "rational" : e.symbol === "Integers" ? "integer" : "unknown";
        }
        function ed(e) {
          if (!e) return e;
          let t = e.engine, i = t.angularUnit;
          return i === "rad" || (i === "deg" && (e = e.mul(t.Pi).div(180)), i === "grad" && (e = e.mul(t.Pi).div(200)), i === "turn" && (e = e.mul(t.Pi).mul(2))), e;
        }
        function vu(e) {
          if (!e) return e;
          let t = ed(e);
          if (!t) return;
          if (t.N().im !== 0) return t;
          let i = t.engine, [r, n] = Ri(t);
          if (r.isZero) return i.number(n);
          let a = i._numericValue(r.bignumRe ? r.bignumRe.mod(2) : r.re % 2);
          return i.number(n.add(i.Pi.mul(a).N().numericValue));
        }
        function Zn(e) {
          var i, r;
          if (typeof e == "number") return;
          let t = e.engine;
          if (e.symbol === "ImaginaryUnit") return t.One;
          if (e.re === 0) return t.number(e.im);
          if (e.operator === "Negate") return (i = Zn(e.op1)) == null ? void 0 : i.neg();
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
            return n.is(0) || (r = Zn(e.op1)) == null ? void 0 : r.div(n);
          }
        }
        function ds(e) {
          let { engine: t } = e;
          return e === t.I ? !0 : e.isNumberLiteral ? e.re === 0 && e.im === 1 : e.symbol !== null ? e.canonical.isSame(t.I) : !1;
        }
        function Ri(e) {
          let t = e.engine;
          if (e.symbol === "Pi") return [t._numericValue(1), t._numericValue(0)];
          if (e.operator === "Negate") {
            let [i, r] = Ri(e.ops[0]);
            return [i.neg(), r.neg()];
          }
          if (e.operator === "Add" && e.nops === 2) {
            let [i, r] = Ri(e.op1), [n, a] = Ri(e.op2);
            return [i.add(n), r.add(a)];
          }
          if (e.operator === "Multiply" && e.nops === 2) {
            if (e.op1.isNumberLiteral) {
              let [i, r] = Ri(e.op2), n = e.op1.numericValue;
              return [i.mul(n), r.mul(n)];
            }
            if (e.op2.isNumberLiteral) {
              let [i, r] = Ri(e.op1), n = e.op2.numericValue;
              return [i.mul(n), r.mul(n)];
            }
          }
          if (e.operator === "Divide" && e.op2.isNumberLiteral) {
            let [i, r] = Ri(e.op1), n = e.op2.numericValue;
            return [i.div(n), r.div(n)];
          }
          return [t._numericValue(0), t._numericValue(e.N().numericValue ?? 0)];
        }
        function gs(e) {
          if (e == null || typeof e != "object" || sr(e)) return !1;
          if (("signature" in e || "complexity" in e) && "constant" in e) throw new Error("Operator definition cannot have a `constant` field and value definition cannot have a `signature` field.");
          if (!("evaluate" in e) && !("signature" in e) && !("sgn" in e) && !("complexity" in e) && !("canonical" in e)) return !1;
          if ("type" in e && e.type !== void 0 && typeof e.type != "function") throw new Error("The `type` field of an operator definition should be a function");
          if ("sgn" in e && e.sgn !== void 0 && typeof e.sgn != "function") throw new Error("The `sgn` field of an operator definition should be a function");
          return !0;
        }
        function ys(e) {
          if (e == null || typeof e != "object" || sr(e)) return !1;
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
        function Re(e) {
          return e !== void 0 && "value" in e;
        }
        function Oe(e) {
          return e !== void 0 && "operator" in e;
        }
        function Gn(e, t, i, r) {
          r instanceof ar ? (delete i.operator, i.value = r.value) : ys(r) ? (delete i.operator, i.value = new ar(e, t, r)) : r instanceof ja ? (delete i.value, i.operator = r) : gs(r) && (delete i.value, i.operator = new ja(e, t, r));
        }
        function ci(e, t, i) {
          if (t = Ze(t), !e.strict || t.length === i) return t;
          let r = [...t.slice(0, i)], n = Math.min(i, t.length);
          for (; n < i; ) r.push(e.error("missing")), n += 1;
          for (; n < t.length; ) r.push(e.error("unexpected-argument", t[n].toString())), n += 1;
          return r;
        }
        function kt(e, t, i) {
          var o, l, u, f;
          let r = typeof i == "number" ? i : i == null ? void 0 : i.count, n = typeof i == "number" || i == null ? void 0 : i.flatten;
          if (t = Ze(t, n), !e.strict) {
            let h = "real";
            for (let m of t) if (F("complex", m.type.type)) {
              h = "number";
              break;
            }
            for (let m of t) at(m) || m.infer(h);
            return t;
          }
          let a = !0;
          r ?? (r = t.length);
          let s = [];
          for (let h = 0; h <= Math.max(r - 1, t.length - 1); h++) {
            let m = t[h];
            if (h > r - 1) a = !1, s.push(e.error("unexpected-argument", m.toString()));
            else if (m === void 0) a = !1, s.push(e.error("missing"));
            else if (!m.isValid) a = !1, s.push(m);
            else if (m.isNumber) s.push(m);
            else if (m.symbol && !e.lookupDefinition(m.symbol)) s.push(m);
            else if (m.type.isUnknown) s.push(m);
            else if (at(m)) {
              for (let x of m.each()) if (!x.isNumber) {
                a = !1;
                break;
              }
              a ? s.push(m) : s.push(e.typeError("number", m.type, m));
            } else (o = m.valueDefinition) != null && o.inferredType && F("number", m.type.type) || (l = m.operatorDefinition) != null && l.inferredSignature && F("number", m.type.type) || m.operator === "Hold" || ((f = (u = m.valueDefinition) == null ? void 0 : u.value) == null ? void 0 : f.operator) === "Hold" ? s.push(m) : (a = !1, s.push(e.typeError("number", m.type, m)));
          }
          if (a) {
            let h = "real";
            for (let m of s) if (F("complex", m.type.type)) {
              h = "number";
              break;
            }
            for (let m of s) if (at(m)) for (let x of m.each()) x.infer(h);
            else m.infer(h);
          }
          return s;
        }
        function rt(e, t, i) {
          return t == null ? e.error("missing") : i === void 0 ? e.error("unexpected-argument", t.toString()) : (t = t.canonical, !t.isValid || t.type.matches(i) ? t : e.typeError(i, t.type, t));
        }
        function vs(e, t, i) {
          if (t.length === i.length && t.every((n, a) => n.type.matches(i[a]))) return t;
          let r = [];
          for (let n = 0; n <= i.length - 1; n++) r.push(rt(e, t[n], i[n]));
          for (let n = i.length; n <= t.length - 1; n++) r.push(e.error("unexpected-argument", t[n].toString()));
          return r;
        }
        function jn(e, t, i, r, n) {
          var m, x, k, S, I, Z, X, H;
          if (!e.strict || typeof i == "string" || i.kind !== "signature") return null;
          let a = [], s = !0, o = ((m = i.args) == null ? void 0 : m.map((J) => J.type)) ?? [], l = ((x = i.optArgs) == null ? void 0 : x.map((J) => J.type)) ?? [], u = (k = i.variadicArg) == null ? void 0 : k.type, f = i.variadicMin ?? 0, h = 0;
          for (let J of o) {
            let R = t[h++];
            if (!R) {
              a.push(e.error("missing")), s = !1;
              continue;
            }
            if (r) {
              a.push(R);
              continue;
            }
            if (!R.isValid) {
              a.push(R), s = !1;
              continue;
            }
            if (R.type.isUnknown) {
              a.push(R);
              continue;
            }
            if (n && at(R)) {
              a.push(R);
              continue;
            }
            if ((S = R.valueDefinition) != null && S.inferredType && R.type.matches(J)) {
              a.push(R);
              continue;
            }
            if ((I = R.operatorDefinition) != null && I.inferredSignature && R.type.matches(J)) {
              a.push(R);
              continue;
            }
            if (!R.type.matches(J)) {
              a.push(e.typeError(J, R.type, R)), s = !1;
              continue;
            }
            a.push(R);
          }
          for (let J of l) {
            let R = t[h];
            if (!R) break;
            if (r) {
              a.push(R), h += 1;
              continue;
            }
            if (!R.isValid) {
              a.push(R), s = !1, h += 1;
              continue;
            }
            if (R.type.isUnknown) {
              a.push(R), h += 1;
              continue;
            }
            if (n && at(R)) {
              a.push(R), h += 1;
              continue;
            }
            if ((Z = R.valueDefinition) != null && Z.inferredType && R.type.matches(J)) {
              a.push(R), h += 1;
              continue;
            }
            if (!R.type.matches(J)) {
              a.push(e.typeError(J, R.type, R)), s = !1, h += 1;
              continue;
            }
            a.push(R), h += 1;
          }
          if (u) {
            let J = 0;
            for (let R of t.slice(h)) {
              if (h += 1, J += 1, r) {
                a.push(R);
                continue;
              }
              if (!R.isValid) {
                a.push(R), s = !1;
                continue;
              }
              if (R.type.isUnknown) {
                a.push(R);
                continue;
              }
              if (n && at(R)) {
                a.push(R);
                continue;
              }
              if ((X = R.valueDefinition) != null && X.inferredType && R.type.matches(u)) {
                a.push(R);
                continue;
              }
              if (!R.type.matches(u)) {
                a.push(e.typeError(u, R.type, R)), s = !1;
                continue;
              }
              a.push(R);
            }
            J < f && (a.push(e.error("missing")), s = !1);
          }
          if (h < t.length) for (let J of t.slice(h)) a.push(e.error("unexpected-argument", J.toString())), s = !1;
          if (!s) return a;
          h = 0;
          for (let J of o) r || (!n || !at(t[h])) && t[h].infer(J), h += 1;
          for (let J of l) {
            if (!t[h]) break;
            (!n || !at(t[h])) && ((H = t[h]) == null || H.infer(J)), h += 1;
          }
          if (u) for (let J of t.slice(h)) r || (!n || !at(J)) && J.infer(u), h += 1;
          return null;
        }
        function bu(e) {
          let t = {}, i = id(e.engine), r = td(e.engine);
          if (e.symbol && !t[e.symbol] && !e.symbol.startsWith("_")) {
            if (!i.includes(e.symbol)) {
              let n = xa(e.symbol, i);
              n && (t[e.symbol] = n);
            }
          } else if (e.ops && !t[e.operator] && !e.operator.startsWith("_")) {
            let n = e.operator;
            if (!r.includes(n)) {
              let a = xa(n, r);
              a && (t[n] = a);
            }
            for (let a of e.ops) t = { ...t, ...bu(a) };
          }
          return t;
        }
        function td(e) {
          let t = [], i = e.context.lexicalScope;
          for (; i; ) {
            for (let r of i.bindings.keys()) {
              let n = i.bindings.get(r);
              Oe(n) && t.push(r);
            }
            i = i.parent;
          }
          return t;
        }
        function id(e) {
          let t = [], i = e.context.lexicalScope;
          for (; i; ) {
            for (let r of i.bindings.keys()) {
              let n = i.bindings.get(r);
              Re(n) && t.push(r);
            }
            i = i.parent;
          }
          return t;
        }
        function Jt(e) {
          let t = bu(e);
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
        function bs(e) {
          if (e !== void 0) return isNaN(e) ? "unsigned" : e > 0 ? "positive" : e < 0 ? "negative" : "zero";
        }
        function xs(e) {
          return e === "positive" ? "negative" : e === "non-negative" ? "non-positive" : e === "negative" ? "positive" : e === "non-positive" ? "non-negative" : e;
        }
        function lr(e) {
          if (e.isGreater(1)) return "positive";
          if (e.isGreaterEqual(1)) return "non-negative";
          if (e.isLessEqual(1) && e.isGreaterEqual(0)) return "non-positive";
          if (e.isLess(1) && e.isGreaterEqual(0)) return "negative";
          if (e.is(1)) return "zero";
          if (e.isNegative || e.isReal === !1) return "unsigned";
        }
        var rd = [{ Abs: { wikidata: "Q3317982", broadcastable: !0, idempotent: !0, complexity: 1200, signature: "(number) -> number", type: ([e]) => e.type, sgn: ([e]) => e.is(0) ? "zero" : e.isNumberLiteral ? "positive" : "non-negative", evaluate: ([e]) => nd(e) }, Add: { wikidata: "Q32043", associative: !0, commutative: !0, commutativeOrder: Ba, broadcastable: !0, idempotent: !0, complexity: 1300, lazy: !0, signature: "(number+) -> number", type: Bm, sgn: (e) => {
          if (e.some((t) => t.isNaN)) return "unsigned";
          if (e.every((t) => t.is(0))) return "zero";
          if (e.every((t) => t.isNonNegative)) return e.some((t) => t.isPositive) ? "positive" : "non-negative";
          if (e.every((t) => t.isNonPositive)) return e.some((t) => t.isNegative) ? "negative" : "non-positive";
        }, evaluate: (e, { numericApproximation: t }) => t ? Zm(...e) : Ue(...e.map((i) => i.evaluate())) }, Ceil: { description: "Rounds a number up to the next largest integer", complexity: 1250, broadcastable: !0, signature: "(real) -> integer", sgn: ([e]) => {
          if (e.isLessEqual(-1)) return "negative";
          if (e.isPositive) return "positive";
          if (e.isNonNegative) return "non-negative";
          if (e.isNonPositive && e.isGreater(-1)) return "zero";
          if (e.isNonPositive) return "non-positive";
          if (e.isReal == !1 && e.isNumberLiteral) return e.im > 0 || e.im <= -1 ? "unsigned" : bs(e.re);
        }, evaluate: ([e]) => Te(e, Math.ceil, (t) => t.ceil(), (t) => t.ceil(0)) }, Chop: { associative: !0, broadcastable: !0, idempotent: !0, complexity: 1200, signature: "(number) -> number", type: ([e]) => e.type, evaluate: (e) => {
          let t = e[0], i = t.engine;
          return Te(t, (r) => i.chop(r), (r) => i.chop(r), (r) => i.complex(i.chop(r.re), i.chop(r.im)));
        } }, Divide: { wikidata: "Q1226939", complexity: 2500, broadcastable: !0, signature: "(number, number+) -> number", type: ([e, t]) => t.is(1) ? e.type : t.isNaN || e.isNaN ? "number" : t.isFinite === !1 || e.isFinite === !1 ? "non_finite_number" : t.isInteger && e.isInteger ? "finite_rational" : t.isReal && e.isReal ? "finite_real" : "finite_number", sgn: (e) => {
          let [t, i] = [e[0], e[1]];
          if (i.is(0)) return "unsigned";
          if (i.isPositive) return t.sgn;
          if (i.isNegative) return xs(t.sgn);
          let r = i.sgn;
          if (t.is(0) && r === "not-zero" || t.isFinite && i.isInfinity) return "zero";
          if (t.sgn === "not-zero" && r === "not-zero") return "not-zero";
        }, canonical: (e, { engine: t }) => {
          let i = t;
          e = kt(i, e);
          let r = e[0];
          if (r === void 0) return i.error("missing");
          if (e.length < 2) return r;
          let n = e.slice(1);
          for (let a of n) r = wi(r, a);
          return r;
        }, evaluate: ([e, t]) => e.div(t) }, Exp: { wikidata: "Q168698", broadcastable: !0, complexity: 3500, signature: "(number) -> number", canonical: (e, { engine: t }) => (e = kt(t, e, 1), t.function("Power", [t.E, ...e])) }, Factorial: { description: "Factorial function: the product of all positive integers less than or equal to n", wikidata: "Q120976", broadcastable: !0, complexity: 9e3, signature: "(integer) -> integer", sgn: ([e]) => e.isNonNegative ? "positive" : e.isNegative || e.isReal === !1 ? "unsigned" : void 0, canonical: (e, { engine: t }) => {
          let i = e[0];
          return i.isNumberLiteral && i.isNegative ? t._fn("Factorial", [i.neg()]).neg() : t._fn("Factorial", [i]);
        }, evaluate: ([e]) => {
          let t = e.engine;
          if (e.im !== 0 && e.im !== void 0) return t.number(t.complex(e.re, e.im).add(1));
          if (e.isFinite) {
            if (e.isNegative) return t.number(tr(1 + e.re));
            try {
              return t.number($n(Fa(BigInt((e.bignumRe ?? e.re).toFixed())), t._timeRemaining));
            } catch {
              return;
            }
          }
        }, evaluateAsync: async ([e], { signal: t }) => {
          let i = e.engine;
          if (e.im !== 0 && e.im !== void 0) return i.number(i.complex(e.re, e.im).add(1));
          if (e.isFinite) {
            if (e.isNegative) return i.number(tr(1 + e.re));
            try {
              return i.number(await In(Fa(BigInt((e.bignumRe ?? e.re).toFixed())), (i._deadline ?? 1 / 0) - Date.now(), t));
            } catch {
              return;
            }
          }
        } }, Factorial2: { description: "Double Factorial Function", complexity: 9e3, broadcastable: !0, signature: "(integer) -> integer", sgn: ([e]) => e.isNonNegative ? "positive" : e.isNegative || e.isReal === !1 ? "unsigned" : void 0, evaluate: (e) => {
          let t = e[0], i = ue(t);
          if (i === null) return;
          let r = t.engine;
          return Ke(r) ? r.number(Om(r, r.bignum(i))) : r.number(Ap(i));
        } }, Floor: { wikidata: "Q56860783", complexity: 1250, broadcastable: !0, signature: "(number) -> integer", sgn: ([e]) => {
          if (e.isNegative) return "negative";
          if (e.isGreaterEqual(1)) return "positive";
          if (e.isNonNegative && e.isLess(1)) return "zero";
          if (e.isNonNegative) return "non-negative";
          if (e.isReal == !1 && e.isNumberLiteral) return e.im < 0 || e.im >= 1 ? "unsigned" : bs(e.re);
        }, evaluate: ([e]) => Te(e, Math.floor, (t) => t.floor(), (t) => t.floor(0)) }, Gamma: { wikidata: "Q190573", complexity: 8e3, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => e.isPositive ? "positive" : e.is(0) ? "zero" : void 0, evaluate: ([e], { numericApproximation: t, engine: i }) => t ? Te(e, (r) => tr(r), (r) => Bl(i, r), (r) => r) : void 0 }, GammaLn: { complexity: 8e3, broadcastable: !0, signature: "(number) -> number", evaluate: (e, { numericApproximation: t, engine: i }) => t ? Te(e[0], (r) => Dn(r), (r) => Vl(i, r), (r) => r) : void 0 }, Ln: { description: "Natural Logarithm", wikidata: "Q204037", complexity: 4e3, broadcastable: !0, signature: "(number, base: number?) -> number", sgn: ([e]) => lr(e), evaluate: ([e], { numericApproximation: t, engine: i }) => t ? Te(e, (r) => r === 0 ? -1 / 0 : r >= 0 ? Math.log(r) : i.complex(r).log(), (r) => r.isZero() ? -1 / 0 : r.isNeg() ? i.complex(r.toNumber()).log() : r.ln(), (r) => r.isZero() ? NaN : r.log()) : e.ln() }, Log: { description: "Log(z, b = 10) = Logarithm of base b", wikidata: "Q11197", complexity: 4100, broadcastable: !0, signature: "(number, base: number?) -> number", sgn: ([e, t]) => {
          if (!t) return lr(e);
          if (t.is(1) || t.isReal == !1) return "unsigned";
          if (t.isGreater(1)) return lr(e);
          if (t.isLess(1)) return xs(lr(e));
        }, evaluate: (e, { numericApproximation: t, engine: i }) => {
          var n;
          if (!t) return ((n = e[0]) == null ? void 0 : n.ln(e[1] ?? 10)) ?? void 0;
          let r = i;
          return e[1] === void 0 ? Te(e[0], (a) => a === 0 ? -1 / 0 : a >= 0 ? Math.log10(a) : r.complex(a).log().div(Math.LN10), (a) => a.isZero() ? -1 / 0 : a.isNeg() ? r.complex(a.toNumber()).log().div(Math.LN10) : he.log10(a), (a) => a.isZero() ? NaN : a.log().div(Math.LN10)) : Li(e[0], e[1], (a, s) => Math.log(a) / Math.log(s), (a, s) => a.log(s), (a, s) => a.log().div(typeof s == "number" ? Math.log(s) : s.log()));
        } }, Lb: { description: "Base-2 Logarithm", wikidata: "Q581168", complexity: 4100, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => lr(e), canonical: ([e], { engine: t }) => t._fn("Log", [e, t.number(2)]) }, Lg: { description: "Base-10 Logarithm", wikidata: "Q966582", complexity: 4100, broadcastable: !0, signature: "(number) -> number", sgn: ([e]) => lr(e), canonical: ([e], { engine: t }) => t._fn("Log", [e]) }, Mod: { description: "Modulo", wikidata: "Q1799665", complexity: 2500, broadcastable: !0, signature: "(number, number) -> number", sgn: (e) => {
          var i;
          let t = e[1];
          if (!(t === void 0 || t.isReal == !1)) {
            if (t.is(0)) return "unsigned";
            if (e[0].isNumberLiteral && t.isNumberLiteral) return ((i = Li(e[0], t, (r, n) => (r % n + n) % n, (r, n) => r.modulo(n))) == null ? void 0 : i.sgn) ?? void 0;
          }
        }, evaluate: ([e, t]) => Li(e, t, (i, r) => (i % r + r) % r, (i, r) => i.modulo(r)) }, Multiply: { wikidata: "Q40276", associative: !0, commutative: !0, idempotent: !0, complexity: 2100, broadcastable: !0, lazy: !0, signature: "(number*) -> number", type: (e) => e.length === 0 ? "finite_integer" : e.length === 1 ? e[0].type : e.some((t) => t.isNaN) ? "number" : e.some((t) => t.isFinite === !1) ? "non_finite_number" : e.every((t) => t.isInteger) ? "finite_integer" : e.every((t) => t.isReal) ? "finite_real" : e.every((t) => t.isRational) ? "finite_rational" : "finite_number", sgn: (e) => {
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
        }, evaluate: (e, { numericApproximation: t }) => t ? Jm(...e) : bt(...e.map((i) => i.evaluate())) }, Negate: { description: "Additive Inverse", wikidata: "Q715358", complexity: 2e3, broadcastable: !0, signature: "(number) -> number", type: ([e]) => e.type, sgn: ([e]) => xs(e.sgn), canonical: (e, { engine: t }) => (e = kt(t, e), e.length === 0 ? t.error("missing") : e[0].neg()), evaluate: ([e]) => e.neg() }, PlusMinus: { description: "Plus or Minus", wikidata: "Q120812", complexity: 1200, signature: "(value, value) -> tuple", canonical: (e, { engine: t }) => (e = kt(t, e, 2), e.length === 0 ? t.error("missing") : t._fn("PlusMinus", [e[0], e[1].abs()])), type: ([e, t]) => ce(`tuple<${e.type}, ${t.type}>`), evaluate: ([e, t], { engine: i }) => i.tuple(e.add(t.neg()), e.add(t)) }, Power: { wikidata: "Q33456", broadcastable: !0, complexity: 3500, signature: "(number, number) -> number", type: ([e, t]) => e.isNaN || t.isNaN ? "number" : t.isFinite ? e.isInteger && t.isInteger ? "finite_integer" : e.isRational && t.isInteger ? "finite_rational" : e.isReal && t.isReal ? "finite_real" : "finite_number" : "non_finite_number", canonical: (e, { engine: t }) => {
          if (e = kt(t, e, 2), e.length !== 2) return t._fn("Power", e);
          let [i, r] = e;
          return Xi(i, r);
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
        }, evaluate: ([e, t], { numericApproximation: i }) => ut(e, t, { numericApproximation: i ?? !1 }) }, Rational: { complexity: 2400, signature: "(number, integer?) -> rational", sgn: ([e]) => e.sgn, canonical: (e, { engine: t }) => {
          let i = t;
          return e = Ze(e), e.length === 0 ? i._fn("Rational", [i.error("missing")]) : e.length === 1 ? i._fn("Rational", [rt(i, e[0], "real")]) : (e = vs(i, e, ["integer", "integer"]), e.length !== 2 || !e[0].isValid || !e[1].isValid ? i._fn("Rational", e) : e[0].div(e[1]));
        }, evaluate: (e, { numericApproximation: t, engine: i }) => {
          let r = i;
          if (e.length === 1) {
            let s = e[0].N();
            return s.numericValue === null || s.im !== 0 ? void 0 : r.number(Kh(s.re));
          }
          if (t) return Li(e[0], e[1], (s, o) => s / o, (s, o) => s.div(o), (s, o) => s.div(o));
          let [n, a] = [ze(e[0]), ze(e[1])];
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
          e = kt(t, e, 2);
          let [i, r] = e;
          return qr(i, r);
        }, evaluate: ([e, t], { numericApproximation: i }) => Va(e, t, { numericApproximation: i }) }, Round: { complexity: 1250, broadcastable: !0, signature: "(number) -> integer", type: ([e]) => e.isNaN ? "number" : e.isFinite === !1 || e.isReal === !1 ? "non_finite_number" : "finite_integer", sgn: ([e]) => {
          if (e.isNaN) return "unsigned";
          if (e.isNumberLiteral) return e.im >= 0.5 || e.im <= -0.5 ? "unsigned" : bs(Math.round(e.re));
          if (e.isGreaterEqual(0.5)) return "positive";
          if (e.isLessEqual(-0.5)) return "negative";
          if (e.isLess(0.5) && e.isGreater(-0.5)) return "zero";
          if (e.isNonNegative) return "non-negative";
          if (e.isNonPositive) return "non-positive";
        }, evaluate: ([e]) => Te(e, Math.round, (t) => t.round(), (t) => t.round(0)) }, Sign: { complexity: 1200, broadcastable: !0, signature: "(number) -> integer", sgn: ([e]) => e.sgn, evaluate: ([e], { engine: t }) => {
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
          return e = Ze(e), e.length !== 1 ? i._fn("Square", e) : i._fn("Power", [e[0], i.number(2)]).canonical;
        } }, Subtract: { wikidata: "Q40754", complexity: 1350, broadcastable: !0, signature: "(number+) -> number", canonical: (e, { engine: t }) => {
          if (e = kt(t, e), e.length === 0) return t.error("missing");
          let i = e[0], r = e.slice(1);
          return li(t, [i, ...r.map((n) => n.neg())]);
        } } }, { ImaginaryUnit: { type: "imaginary", isConstant: !0, holdUntil: "never", wikidata: "Q193796", value: (e) => e.I }, i: { type: "imaginary", isConstant: !0, holdUntil: "never", value: (e) => e.I }, ExponentialE: { type: "finite_real", wikidata: "Q82435", isConstant: !0, holdUntil: "N", value: (e) => e.number(Ke(e) ? e._BIGNUM_ONE.exp() : Math.exp(1)) }, e: { type: "finite_real", isConstant: !0, holdUntil: "never", value: "ExponentialE" }, ComplexInfinity: { type: "complex", isConstant: !0, holdUntil: "never", value: (e) => e.ComplexInfinity }, PositiveInfinity: { type: "non_finite_number", isConstant: !0, holdUntil: "never", value: 1 / 0 }, NegativeInfinity: { type: "non_finite_number", isConstant: !0, holdUntil: "never", value: -1 / 0 }, NaN: { type: "number", isConstant: !0, holdUntil: "never", value: (e) => e.NaN }, ContinuationPlaceholder: { description: "This symbol indicates that some elements in a collection have been omitted, for example in a long list of numbers, or in an infinite set", type: "unknown", isConstant: !0 }, MachineEpsilon: { type: "finite_real", holdUntil: "N", isConstant: !0, value: { num: Number.EPSILON.toString() } }, Half: { type: "finite_rational", isConstant: !0, holdUntil: "never", value: ["Rational", 1, 2] }, GoldenRatio: { type: "finite_real", wikidata: "Q41690", isConstant: !0, holdUntil: "N", value: ["Divide", ["Add", 1, ["Sqrt", 5]], 2] }, CatalanConstant: { type: "finite_real", wikidata: "Q855282", isConstant: !0, holdUntil: "N", value: { num: `0.91596559417721901505460351493238411077414937428167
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
          let i = Ns(e);
          if (i !== void 0) return t.symbol(i ? "True" : "False");
        } }, IsComposite: { description: "`IsComposite(n)` returns `True` if `n` is not a prime number", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", canonical: (e, { engine: t }) => t.box(["Not", ["IsPrime", ...e]]) }, IsOdd: { description: "`IsOdd(n)` returns `True` if `n` is an odd number", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", evaluate: (e, { engine: t }) => {
          let i = !1, r = e.every((n) => {
            if (n.im !== 0) return !1;
            let a = Yi(n);
            if (a !== null) return a % BigInt(2) !== BigInt(0);
            let s = n.re;
            return Number.isInteger(s) ? s % 2 !== 0 : (i = !0, !1);
          });
          if (!i) return t.symbol(r ? "True" : "False");
        } }, IsEven: { description: "Even Number", complexity: 1200, broadcastable: !0, signature: "(number) -> boolean", canonical: (e, { engine: t }) => t.box(["Not", ["IsOdd", ...e]]) } }, { GCD: { description: "Greatest Common Divisor", complexity: 1200, broadcastable: !1, signature: "(any*) -> integer", sgn: () => "positive", evaluate: (e) => Nu(e, "GCD") }, LCM: { description: "Least Common Multiple", complexity: 1200, broadcastable: !1, signature: "(any*) -> integer", sgn: () => "positive", evaluate: (e) => Nu(e, "LCM") }, Numerator: { description: "Numerator of an expression", complexity: 1200, broadcastable: !0, lazy: !0, signature: "(number) -> number | nothing", canonical: (e, { engine: t }) => {
          if (e.length === 0) return t.Nothing;
          let i = e[0];
          return i.operator === "Rational" || i.operator === "Divide" ? i.op1 : t._fn("Numerator", oi(t, e));
        }, sgn: ([e]) => e.sgn, evaluate: (e, { engine: t }) => {
          let i = t;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return r.operator === "Rational" || r.operator === "Divide" ? r.op1.evaluate() : r.numerator;
        } }, Denominator: { description: "Denominator of an expression", complexity: 1200, broadcastable: !0, lazy: !0, signature: "(number) -> number | nothing", canonical: (e, { engine: t }) => {
          if (e.length === 0) return t.Nothing;
          let i = e[0];
          if (i.operator === "Rational" || i.operator === "Divide") return i.op2;
          let r = xi(i);
          return r !== void 0 ? t.number(r[1]) : t._fn("Denominator", oi(t, e));
        }, sgn: () => "positive", evaluate: (e, { engine: t }) => {
          let i = t;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return r.operator === "Rational" || r.operator === "Divide" ? r.op2.evaluate() : r.denominator;
        } }, NumeratorDenominator: { description: "Sequence of Numerator and Denominator of an expression", complexity: 1200, broadcastable: !0, lazy: !0, signature: "(number) -> tuple<number, number> | nothing", canonical: (e, { engine: t }) => {
          if (e.length === 0) return t.Nothing;
          let i = e[0];
          if (i.operator === "Rational" || i.operator === "Divide") return t.tuple(...i.ops);
          let r = xi(i.evaluate());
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
        }, evaluate: (e, { engine: t }) => Un(t, e, "Max") }, Min: { description: "Minimum of two or more numbers", complexity: 1200, broadcastable: !1, signature: "(value+) -> number | list", sgn: (e) => {
          if (e.some((t) => t.isReal == !1 || t.isNaN)) return "unsigned";
          if (!e.some((t) => t.isReal == !1 || t.isNaN !== !1)) {
            if (e.some((t) => t.isNegative)) return "negative";
            if (e.every((t) => t.isNonNegative)) return e.some((t) => t.is(0)) ? "zero" : "non-negative";
            if (e.some((t) => t.isNonPositive)) return "non-positive";
            if (e.every((t) => t.isPositive)) return "positive";
          }
        }, evaluate: (e, { engine: t }) => Un(t, e, "Min") }, Supremum: { description: "Like Max, but defined for open sets", complexity: 1200, broadcastable: !1, signature: "(value*) -> number | list", evaluate: (e, { engine: t }) => Un(t, e, "Supremum") }, Infimum: { description: "Like Min, but defined for open sets", complexity: 1200, broadcastable: !1, signature: "(value*) -> number | list", evaluate: (e, { engine: t }) => Un(t, e, "Infimum") }, Product: { description: "`Product(f, a, b)` computes the product of `f` from `a` to `b`", wikidata: "Q901718", complexity: 1e3, broadcastable: !1, scoped: !0, lazy: !0, signature: "((number+) -> number, (tuple<integer>|tuple<integer, integer>)+) -> number", canonical: ([e, ...t], { scope: i }) => Fl("Product", e, t, i), evaluate: (e, t) => {
          let i = (n, a) => (a = a.evaluate(t), a.isNumberLiteral ? n.mul(a.numericValue) : null), r = $n(Cn(e[0], e.slice(1), i, t.engine._numericValue(1)), t.engine._timeRemaining);
          return t.engine.number(r ?? NaN);
        }, evaluateAsync: async (e, t) => {
          let i = (n, a) => (a = a.evaluate(t), a.isNumberLiteral ? n.mul(a.numericValue) : null), r = await In(Cn(e[0], e.slice(1), i, t.engine._numericValue(1)), t.engine._timeRemaining, t.signal);
          return t.engine.number(r ?? NaN);
        } }, Sum: { description: "`Sum(f, [a, b])` computes the sum of `f` from `a` to `b`", wikidata: "Q218005", complexity: 1e3, broadcastable: !1, scoped: !0, lazy: !0, signature: "((number) -> number, bounds:tuple+) -> number", canonical: ([e, ...t], { scope: i }) => Fl("Sum", e, t, i), evaluate: ([e, ...t], { engine: i }) => i.number($n(Cn(e, t, (r, n) => (n = n.evaluate(), n.isNumberLiteral ? r.add(n.numericValue) : null), i._numericValue(0)), i._timeRemaining)), evaluateAsync: async (e, { engine: t, signal: i }) => t.number(await In(Cn(e[0], e.slice(1), (r, n) => (n = n.evaluate(), n.isNumberLiteral ? r.add(n.numericValue) : null), t._numericValue(0)), t._timeRemaining, i)) } }];
        function nd(e) {
          let t = e.engine, i = e.numericValue;
          if (i !== null) return typeof i == "number" ? t.number(Math.abs(i)) : t.number(i.abs());
          if (e.isNonNegative) return e;
          if (e.isNegative) return e.neg();
        }
        function xu(e, t) {
          let i = e.engine, r = t === "Max" || t === "Supremum";
          if (e.operator === "Interval") {
            let n = r ? e.op2 : e.op1;
            return !n.isNumber || n.numericValue === null ? [void 0, [e]] : [n, []];
          }
          if (e.operator === "Range") if (r) {
            let n = Ct(e), a = rm(n);
            return [i.number(Math.max(n[0], a)), []];
          } else return [i.number(Ct(e)[0]), []];
          if (e.operator === "Linspace") return e.nops === 1 ? e = r ? e.op1 : i.One : r ? e = e.op2 : e = e.op1, [e, []];
          if (e.isCollection) {
            let n, a = [];
            for (let s of e.each()) {
              let [o, l] = xu(s, t);
              o && (n ? (r && o.isGreater(n) || !r && o.isLess(n)) && (n = o) : n = o), a.push(...l);
            }
            return [n, a];
          }
          return !e.isNumber || e.numericValue === null ? [void 0, [e]] : [e, []];
        }
        function Un(e, t, i) {
          let r = i === "Max" || i === "Supremum";
          if (t = Ze(t), t.length === 0) return r ? e.NegativeInfinity : e.PositiveInfinity;
          let n, a = [];
          for (let s of t) {
            let [o, l] = xu(s, i);
            o && (n ? (r && o.isGreater(n) || !r && o.isLess(n)) && (n = o) : n = o), a.push(...l);
          }
          return a.length > 0 ? e.box(n ? [i, n, ...a] : [i, ...a]) : n ?? (r ? e.NegativeInfinity : e.PositiveInfinity);
        }
        function Nu(e, t) {
          let i = e[0].engine, r = t === "LCM" ? Rm : nu, n = [];
          if (Ke(i)) {
            let a = null;
            for (let s of e) if (a === null) a = kl(s), (a === null || !a.isInteger()) && n.push(s);
            else {
              let o = kl(s);
              o && o.isInteger() ? a = r(a, o) : n.push(s);
            }
            return n.length === 0 ? a === null ? i.One : i.number(a) : a === null ? i._fn(t, n) : i._fn(t, [i.number(a), ...n]);
          }
          for (let a of e) a.isInteger && n.push(a);
          return n.length === 0 ? i.One : i._fn(t, n);
        }
        function Ns(e) {
          if (!e.isInteger || e.isNegative || e.numericValue === null) return;
          let t = ue(e);
          if (t !== null) return Io(t);
          let i = Yi(e);
          if (i !== null) return Np(i);
        }
        var ad = { Sin: ["Cos", "_"], Cos: ["Negate", ["Sin", "_"]], Tan: ["Power", ["Sec", "_"], 2], Sec: ["Multiply", ["Tan", "_"], ["Sec", "_"]], Csc: ["Multiply", ["Negate", ["Cot", "_"]], ["Csc", "_"]], Cot: ["Negate", ["Power", ["Csc", "_"], 2]], Arcsin: ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]], Arccos: ["Negate", ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]]], Arctan: ["Power", ["Add", 1, ["Power", "_", 2]], -1], Arcsec: ["Multiply", ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]], ["Negate", ["Power", "_", 2]]], Arccsc: ["Multiply", ["Power", ["Subtract", 1, ["Power", "_", 2]], ["Negate", "Half"]], ["Negate", ["Power", "_", 2]]], Arccot: ["Negate", ["Power", ["Add", 1, ["Power", "_", 2]], -1]], Sinh: ["Cosh", "_"], Cosh: ["Sinh", "_"], Tanh: ["Power", ["Sech", "_"], 2], Sech: ["Multiply", ["Tanh", "_"], "Sech"], Csch: ["Multiply", ["Coth", "_"], "Csch"], Coth: ["Negate", ["Power", ["Csch", "_"], 2]], Arcsinh: ["Power", ["Add", ["Power", "_", 2], 1], ["Negate", "Half"]], Arccosh: ["Power", ["Subtract", ["Power", "_", 2], 1], ["Negate", "Half"]], Arctanh: ["Power", ["Subtract", 1, ["Power", "_", 2]], -1], Arcsech: ["Negate", ["Power", ["Multiply", "2", "Subtract", ["Power", "_", 2]], ["Negate", "Half"]]], Arccsch: ["Negate", ["Power", ["Multiply", "2", "Add", ["Power", "_", 2]], ["Negate", "Half"]]], Arccoth: ["Negate", ["Power", ["Subtract", 1, ["Power", "_", 2]], -1]], Ln: ["Divide", 1, "_"], Log: ["Power", ["Multiply", "_", ["Ln", "10"]], -1], Sqrt: ["Multiply", ["Power", "_", ["Negate", "Half"]], "Half"], Abs: ["Which", ["Equal", "_", 0], NaN, ["Less", "_", 0], -1, ["Greater", "_", 0], 1, "True", ["D", ["Abs", "_"], "_"]], Erf: ["Multiply", ["Divide", "2", ["Sqrt", "Pi"]], ["Exp", ["Negate", ["Square", "_"]]]], Gamma: ["Multiply", ["Gamma", "_"], ["Digamma", "_"]], Digamma: ["Add", ["Multiply", ["Digamma", "_"], ["Gamma", "_"]], ["Multiply", ["Power", "_", -1], ["Gamma", "_"]]], Zeta: ["Multiply", ["Multiply", -1, ["Zeta", "_"]], ["Digamma", "_"]], PolyGamma: ["Add", ["Multiply", ["PolyGamma", "_"], ["Gamma", "_"]], ["Multiply", ["Power", "_", -1], ["Gamma", "_"]]], Beta: ["Multiply", ["Add", ["Multiply", ["Beta", "_"], ["Digamma", "_"]], ["Multiply", ["Power", "_", -1], ["Beta", "_"]]], ["Beta", "_"]], Erfc: ["Multiply", ["Negate", ["Erfc", "_"]], ["Exp", ["Negate", ["Power", "_", 2]]], ["Power", "_", -1]], LambertW: ["Multiply", ["Power", "_", -1], ["Multiply", ["Add", "_", ["LambertW", "_"]], ["Add", ["LambertW", "_"], 1]]], AiryAi: ["Multiply", ["AiryAi", "_"], ["AiryBi", "_"]], AiryBi: ["Multiply", ["AiryAi", "_"], ["AiryBi", "_"]], BesselJ: ["Multiply", ["BesselJ", "_"], ["BesselY", "_"]], BesselY: ["Multiply", ["BesselJ", "_"], ["BesselY", "_"]], BesselI: ["Multiply", ["BesselI", "_"], ["BesselK", "_"]], BesselK: ["Multiply", ["BesselI", "_"], ["BesselK", "_"]], FresnelS: ["Multiply", ["FresnelS", "_"], ["FresnelC", "_"]], FresnelC: ["Multiply", ["FresnelS", "_"], ["FresnelC", "_"]], Erfi: ["Multiply", ["Erfi", "_"], ["Erf", "_"]] };
        function sd(e, t) {
          var a;
          if (t === 0) return e;
          let i = e.engine, r = "_";
          e.symbol && e.operatorDefinition && (e = Pi(i.symbol(e.symbol), [i.symbol("_")])), e.operator === "Function" && (r = ((a = e.ops[1]) == null ? void 0 : a.symbol) ?? "_", e = e.ops[0]);
          let n = e;
          for (; t-- > 0 && n; ) n = Dt(n, r);
          return n;
        }
        function Dt(e, t) {
          let i = e.engine;
          if (e.string) return;
          if (e.isNumberLiteral) return e.engine.Zero;
          if (e.symbol === t) return e.engine.One;
          if (e.symbol) return e.engine.Zero;
          if (!e.operator) return;
          if (e.operator === "Negate") {
            let s = Dt(e.op1, t);
            return s ? s.neg() : i._fn("D", [e.op1, i.symbol(t)]).neg();
          }
          if (e.operator === "Add") {
            let s = e.ops.map((o) => Dt(o, t));
            return s.some((o) => o === void 0) ? void 0 : Ue(...s).evaluate();
          }
          if (e.operator === "Multiply") {
            let s = e.ops.map((o, l) => {
              let u = e.ops.slice();
              u.splice(l, 1);
              let f = bt(...u);
              return (Dt(o, t) ?? i._fn("D", [o, i.symbol(t)])).mul(f);
            });
            return s.some((o) => o === void 0) ? void 0 : Ue(...s).evaluate();
          }
          if (e.operator === "Power") {
            let [s, o] = e.ops;
            if (s.symbol === t) return o.mul(s.pow(o.add(i.NegativeOne))).evaluate();
            let l = s, u = o, f = Dt(l, t) ?? i._fn("D", [l, i.symbol(t)]), h = (Dt(u, t) ?? i._fn("D", [u, i.symbol(t)])).mul(l.ln()), m = u.mul(f).div(l);
            return e.mul(h.add(m)).evaluate();
          }
          if (e.operator === "Divide") {
            let [s, o] = e.ops, l = Dt(s, t) ?? i._fn("D", [s, i.symbol(t)]), u = Dt(o, t) ?? i._fn("D", [o, i.symbol(t)]);
            return l.mul(o).sub(u.mul(s)).div(o.pow(2)).evaluate();
          }
          let r = ad[e.operator];
          if (!r) {
            if (e.nops > 1) return;
            let s = i._fn("Derivative", [i.symbol(e.operator), i.One]);
            if (!s.isValid) return;
            let o = e.ops[0], l = Dt(o, t) ?? i._fn("D", [o, i.symbol(t)]);
            return l.isValid ? i._fn("Apply", [s, o]).mul(l) : void 0;
          }
          if (e.nops > 1) return i._fn("D", [e, i.symbol(t)]);
          let n = e.ops[0], a = Dt(n, t) ?? i._fn("D", [n, i.symbol(t)]);
          return Pi(i.box(r), [n]).mul(a);
        }
        var _u = { boolean: (e) => e.type.matches("boolean"), string: (e) => e.string !== null, number: (e) => e.isNumberLiteral, symbol: (e) => e.symbol !== null, expression: (e) => !0, numeric: (e) => {
          let [t, i] = e.toNumericValue();
          return i.is(1);
        }, integer: (e) => e.isInteger, rational: (e) => e.isRational, irrational: (e) => e.isRational === !1, real: (e) => e.isReal, notreal: (e) => !e.isReal, complex: (e) => e.type.matches("complex"), imaginary: (e) => e.type.matches("imaginary"), positive: (e) => e.isPositive, negative: (e) => e.isNegative, nonnegative: (e) => e.isNonNegative, nonpositive: (e) => e.isNonPositive, even: (e) => e.isEven, odd: (e) => e.isOdd, prime: (e) => Ns(e) === !0, composite: (e) => Ns(e) === !1, notzero: (e) => e.is(0) === !1, notone: (e) => e.is(1) === !1, finite: (e) => e.isFinite, infinite: (e) => e.isFinite === !1, constant: (e) => {
          var t;
          return ((t = e.valueDefinition) == null ? void 0 : t.isConstant) ?? !1;
        }, variable: (e) => {
          var t;
          return !(((t = e.valueDefinition) == null ? void 0 : t.isConstant) ?? !0);
        }, function: (e) => e.operatorDefinition !== void 0, relation: (e) => Di(e.operator), equation: (e) => e.operator === "Equal", inequality: (e) => Wi(e.operator), collection: (e) => e.isCollection, list: (e) => e.operator === "List", set: (e) => e.operator === "Set", tuple: (e) => e.operator === "Tuple" || e.operator === "Single" || e.operator === "Pair" || e.operator === "Triple", single: (e) => e.operator === "Single", pair: (e) => e.operator === "Pair", triple: (e) => e.operator === "Triple", scalar: (e) => e.rank === 0, tensor: (e) => e.rank > 0, vector: (e) => e.rank === 1, matrix: (e) => e.rank === 2, unit: (e) => e.operator === "Unit", dimension: (e) => e.operator === "Dimension", angle: (e) => e.operator === "Angle", polynomial: (e) => e.unknowns.length === 1 };
        function od(e, t) {
          for (let i of t) if (_u[i](e) !== !0) return !1;
          return !0;
        }
        function ld(e) {
          let t = /\\[a-zA-Z]+|[{}]|[\d]+|[+\-*/^_=()><,.;]|[a-zA-Z]/g, i = e.match(t);
          return i ? i.filter((r) => !/^[ \f\n\r\t\v\xA0\u2028\u2029]+$/.test(r)) : [];
        }
        function ud(e) {
          let t = e.peek, i = null;
          if (t === "\\mathrm") e.nextToken(), i = e.parseStringGroup();
          else if (/^[a-z]$/.test(t)) for (i = e.nextToken(); /^[a-z]$/.test(e.peek); ) i += e.nextToken();
          else {
            let r = { ">0": "positive", "\\gt0": "positive", "<0": "negative", "\\lt0": "negative", ">=0": "nonnegative", "\\geq0": "nonnegative", "<=0": "nonpositive", "\\leq0": "nonpositive", "!=0": "notzero", "\\neq0": "notzero", "\\neq1": "notone", "!=1": "notone", "\\in\\R": "real", "\\in\\mathbb{R}": "real", "\\in\\C": "complex", "\\in\\mathbb{C}": "complex", "\\in\\Q": "rational", "\\in\\mathbb{Q}": "rational", "\\in\\Z^+": "integer,positive", "\\in\\Z^-": "intger,negative", "\\in\\Z^*": "nonzero", "\\in\\R^+": "positive", "\\in\\R^-": "negative", "\\in\\R^*": "real,nonzero", "\\in\\Z": "integer", "\\in\\mathbb{Z}": "integer", "\\in\\N": "integer,nonnegative", "\\in\\mathbb{N}": "integer,nonnegative", "\\in\\N^*": "integer,positive", "\\in\\N_0": "integer,nonnegative", "\\in\\R\\backslash\\Q": "irrational" };
            for (let n in r) if (e.matchAll(ld(n))) {
              i = r[n];
              break;
            }
          }
          if (!i) return null;
          if (!Object.keys(_u).includes(i)) throw new Error(`Unexpected condition "${i}" in a rule`);
          return i;
        }
        function wu(e) {
          let t = [];
          do {
            let i = ud(e);
            if (!i) break;
            t.push(i);
          } while (e.match(","));
          return t.join(",");
        }
        function _s(e) {
          let t = null;
          if (e.match(":")) t = wu(e);
          else if (e.matchAll(["_", "<{>"]) && (t = wu(e), !e.match("<}>"))) return null;
          return t;
        }
        function ku(e, t, i) {
          if (!(t === void 0 || typeof t == "function")) {
            if (typeof t == "string") {
              let r = e.parse(t, { canonical: (i == null ? void 0 : i.canonical) ?? !1 });
              return r = r.map((n) => n.symbol && n.symbol.length === 1 ? e.symbol("_" + n.symbol) : n, { canonical: !1 }), r;
            }
            return e.box(t, { canonical: (i == null ? void 0 : i.canonical) ?? !1 });
          }
        }
        function cd(e, t, i) {
          let r = (x) => ({ kind: "symbol", latexTrigger: x, parse: (k, S) => {
            a[x] || (a[x] = `_${x}`);
            let I = _s(k);
            return I !== null && (s[x] ? s[x] += "," + I : s[x] = I), a[x];
          } }), n = e.latexDictionary, a = {}, s = {};
          e.latexDictionary = [...n, { kind: "prefix", precedence: 100, latexTrigger: "...", parse: (x, k) => {
            let S = x.nextToken();
            if (!"abcfghjklmnopqrstuvwxyz".includes(S)) return null;
            let I = "__";
            if (x.match("?") && (I = "___"), a[S] && a[S] !== `${I}${S}`) throw new Error(`Duplicate wildcard "${S}"`);
            a[S] || (a[S] = `${I}${S}`);
            let Z = _s(x);
            return Z === null ? null : (s[S] ? s[S] += "," + Z : s[S] = Z, `${I}${S}`);
          } }, ..."abcfghjklmnopqrstuvwxyz".split("").map(r), { kind: "infix", precedence: 100, latexTrigger: "->", parse: (x, k, S) => {
            let I = x.parseExpression({ ...S, minPrec: 20 });
            if (I === null) return null;
            let Z = null;
            if (x.match(";")) {
              let J = !1, R = x.index;
              do {
                x.skipSpace();
                let nt = x.nextToken();
                if (a[nt]) {
                  let Rt = _s(x);
                  if (Rt === null || !Rt) {
                    J = !0, x.index = R;
                    break;
                  }
                  s[nt] ? s[nt] += "," + Rt : s[nt] = Rt;
                }
              } while (!J && !x.atEnd);
              Z = x.parseExpression(S);
            }
            let X = [];
            for (let J in s) {
              let R = s[J].split(",");
              R.length !== 0 && (R.length === 1 ? X.push(["Condition", a[J], R[0]]) : X.push(["Condition", a[J], ["And", ...R]]));
            }
            let H;
            return Z && X.length > 0 ? H = ["And", Z, ...X] : Z ? H = Z : X.length === 1 ? H = X[0] : X.length > 1 && (H = ["And", ...X]), H ? ["Rule", k, I, H] : ["Rule", k, I];
          } }];
          let o = (i == null ? void 0 : i.canonical) ?? !1, l = e.parse(t);
          if (e.latexDictionary = n, !l.isValid || l.operator !== "Rule") throw new Error(`Invalid rule "${t}"
|   ${Jn(l).toString()}
|   A rule should be of the form:
|   <match> -> <replace>; <condition>`);
          let [u, f, h] = l.ops;
          if (o && (u = u.canonical, f = f.canonical), !Tu(f, u)) throw new Error(`Invalid rule "${t}"
|   The replace expression contains wildcards not present in the match expression`);
          if (u.isSame(f)) throw new Error(`Invalid rule "${t}"
|   The match and replace expressions are the same.
|   This may be because the rule is not necessary due to canonical simplification`);
          let m;
          if (h !== void 0) {
            if (!Tu(h, u)) throw new Error(`Invalid rule "${t}"
|   The condition expression contains wildcards not present in the match expression`);
            m = (x) => {
              var k;
              return ((k = h.subs(x).canonical.evaluate()) == null ? void 0 : k.symbol) === "True";
            };
          }
          return Su(e, { match: u, replace: f, condition: m, id: t }, i);
        }
        function Su(e, t, i) {
          if (t == null) throw new Error("Expected a rule, not " + t);
          if (pd(t)) return t;
          if (typeof t == "string") return cd(e, t, i);
          if (typeof t == "function") return { _tag: "boxed-rule", match: void 0, replace: t, condition: void 0, id: t.toString().replace(/\n/g, " ") };
          let { match: r, replace: n, condition: a, id: s, onMatch: o, onBeforeMatch: l } = t;
          if (n === void 0) throw new Error(`Invalid rule "${s ?? JSON.stringify(t, void 0, 4)}"
|   A rule must include at least a replace property`);
          let u;
          if (typeof a == "string") {
            let m = Tr(a);
            if (m) {
              let x = e.parse(m, { canonical: (i == null ? void 0 : i.canonical) ?? !1 });
              u = (k, S) => {
                var I;
                return ((I = x.subs(k).evaluate()) == null ? void 0 : I.symbol) === "True";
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
          let f = ku(e, r, i), h = ku(e, n, i);
          if (e.popScope(), s || (typeof r == "string" ? s = r : s = JSON.stringify(r, void 0, 4), n && (s += " -> ", typeof n == "string" ? s += n : typeof n == "function" ? s += n == null ? void 0 : n.toString().replace(/\n/g, " ") : s = JSON.stringify(n, void 0, 4)), typeof a == "string" ? s += `; ${a}` : typeof a == "function" && (s += `; ${a.toString().replace(/\n/g, " ")}`)), f && !f.isValid) throw new Error(`Invalid rule ${s}
|   the match expression is not valid: ${f.toString()}`);
          if (h && !h.isValid) throw new Error(`Invalid rule ${s ?? JSON.stringify(t, void 0, 4)}
|   The replace expression is not valid: ${h == null ? void 0 : h.toString()}`);
          if (!h && typeof n != "function") throw new Error(`Invalid rule ${s ?? JSON.stringify(t, void 0, 4)}
|   The replace expression could not be parsed`);
          return { _tag: "boxed-rule", match: f, replace: h ?? n, condition: u, useVariations: t.useVariations, id: s, onMatch: o, onBeforeMatch: l };
        }
        function Wn(e, t, i) {
          if (!t) return { rules: [] };
          if (typeof t == "object" && "rules" in t) return t;
          Array.isArray(t) || (t = [t]);
          let r = [];
          for (let n of t) try {
            r.push(Su(e, n, i));
          } catch (a) {
            throw new Error(`
${a.message}
|   Skipping rule ${JSON.stringify(n, void 0, 4)}

`);
          }
          return { rules: r };
        }
        function ws(e, t, i, r) {
          let n = (r == null ? void 0 : r.canonical) ?? (t.isCanonical || t.isStructural), a = !1;
          if (t.ops && (r != null && r.recursive)) {
            let I = t.ops.map((Z) => {
              let X = ws(e, Z, {}, r);
              return X ? (a = !0, X.value) : Z;
            });
            a && (t = t.engine.function(t.operator, I, { canonical: n }));
          }
          let { match: s, replace: o, condition: l, id: u, onMatch: f, onBeforeMatch: h } = e, m = u ?? "";
          if (n && s) {
            let I = Br(s), Z = s;
            s = s.canonical;
            let X = Br(s);
            if (!I.every((H) => X.includes(H))) throw new Error(`
|   Invalid rule "${e.id}"
|   The canonical form of ${Jn(Z).toString()} is "${Jn(s).toString()}" and it does not contain all the wildcards of the original match.
|   This could indicate that the match expression in canonical form is already simplified and this rule may not be necessary`);
          }
          let x = e.useVariations ?? (r == null ? void 0 : r.useVariations) ?? !1;
          h == null || h(e, t);
          let k = s ? t.match(s, { substitution: i, ...r, useVariations: x }) : {};
          if (k === null) return a ? { value: t, because: m } : null;
          if (typeof l == "function") {
            let I = { ...Object.fromEntries(Object.entries(k).map(([Z, X]) => [Z.slice(1), X])), ...k };
            try {
              if (!l(I, t.engine)) return a ? { value: t, because: m } : null;
            } catch (Z) {
              return console.error(`
|   Rule "${e.id}"
|   Error while checking condition
|    ${Z.message}`), null;
            }
          }
          let S = typeof o == "function" ? o(t, k) : o.subs(k, { canonical: n });
          return S ? (f == null || f(e, t, S), fd(S) ? n ? { ...S, value: S.value.canonical } : S : { value: n ? S.canonical : S, because: m }) : null;
        }
        function Or(e, t, i) {
          if (!t) throw new Error("replace(): Expected one or more rules");
          let r = (i == null ? void 0 : i.iterationLimit) ?? 1, n = 0, a = (i == null ? void 0 : i.once) ?? !1, s;
          typeof t == "object" && "rules" in t ? s = t.rules : s = e.engine.rules(Array.isArray(t) ? t : [t]).rules;
          let o = !1, l = [];
          for (; !o && n < r; ) {
            o = !0;
            for (let u of s) try {
              let f = ws(u, e, {}, i);
              if (f !== null && f.value !== e && !f.value.isSame(e)) {
                if (a) return [f];
                if (l.some((h) => h.value.isSame(f.value))) return l;
                l.push(f), o = !1, e = f.value;
              }
            } catch (f) {
              return console.error(`
${e.toString()}
${u.id}
${f.message}`), l;
            }
            n += 1;
          }
          return l;
        }
        function Vr(e, t, i, r) {
          let n = [];
          for (let a of t.rules) {
            let s = ws(a, e, i, r);
            s !== null && !n.some((o) => o.isSame(s.value)) && n.push(s.value);
          }
          return n;
        }
        function Jn(e) {
          let t = e.symbol;
          if (t && t.startsWith("_")) return e.engine.symbol(t.slice(1));
          if (e.ops) {
            let i = e.ops.map((r) => Jn(r));
            return e.engine.function(e.operator, i, { canonical: !1 });
          }
          return e;
        }
        function Br(e) {
          let t = [];
          return e.symbol && e.symbol.startsWith("_") && t.push(e.symbol), e.ops && e.ops.forEach((i) => t.push(...Br(i))), t;
        }
        function Tu(e, t) {
          let i = Br(e), r = Br(t);
          return i.every((n) => r.includes(n));
        }
        function fd(e) {
          return e && typeof e == "object" && "because" in e && "value" in e;
        }
        function pd(e) {
          return e && typeof e == "object" && e._tag === "boxed-rule";
        }
        function pe(e) {
          for (let [t, i] of Object.entries(e)) if (t !== "x" && t !== "_x" && i.has("_x")) return !1;
          return !0;
        }
        var hd = [{ match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], "_n"], replace: ["Divide", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Add", "_n", 1]], ["Multiply", "_a", ["Add", "_n", 1]]], condition: (e) => pe(e) && !e._n.is(-1) }, { match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 1 / 2], replace: ["Divide", ["Multiply", 2, ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 3]], ["Multiply", 3, "_a"]], condition: (e) => pe(e) && e._a.isNumberLiteral }, { match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 1 / 3], replace: ["Divide", ["Multiply", 3, ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 4]], ["Multiply", 4, "_a"]], condition: (e) => pe(e) && e._a.isNumberLiteral }, { match: ["Power", "__a", "_x"], replace: ["Divide", ["Power", "__a", "_x"], ["Ln", ["Abs", "__a"]]], condition: (e) => pe(e) && e._x.isNumberLiteral }, { match: ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], -1], replace: ["Divide", ["Ln", ["Abs", ["Add", ["Multiply", "_a", "_x"], "__b"]]], "_a"], condition: pe }, { match: ["Divide", 1, ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Add", ["Multiply", "_a", "_x"], "__b"]]], "_a"], condition: pe }, { match: ["Ln", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Subtract", ["Multiply", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Ln", "_x"]], ["Subtract", ["Multiply", "_a", "_x"], "__b"]], condition: pe }, { match: ["Exp", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Exp", ["Add", ["Multiply", "_a", "_x"], "__b"]], "_a"], condition: pe }, { match: ["Power", ["Sech", ["Add", ["Multiply", "_a", "_x"], "__b"]], 2], replace: ["Divide", ["Tanh", ["Add", ["Multiply", "_a", "_x"], "__b"]], "_a"], condition: pe }, { match: ["Power", ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]], 2], replace: ["Divide", ["Add", "_x", ["Divide", ["Sin", ["Multiply", 2, "_a", "_x"]], 2]], 2], condition: pe }, { match: ["Power", ["Cos", ["Add", ["Multiply", "_a", "_x"], "__b"]], 2], replace: ["Divide", ["Add", "_x", ["Divide", ["Sin", ["Multiply", 2, "_a", "_x"]], 2]], 2], condition: pe }, { match: ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Cos", ["Add", ["Multiply", "_a", "_x"], "__b"]]], "_a"], condition: pe }, { match: ["Cos", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]], "_a"], condition: pe }, { match: ["Tan", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: pe }, { match: ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Add", ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Tan", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: pe }, { match: ["Csc", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Add", ["Csc", ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Cot", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]]], "_a"], condition: pe }, { match: ["Cot", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Sin", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: pe }, { match: ["Sinh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Cosh", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: pe }, { match: ["Cosh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Sinh", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: pe }, { match: ["Tanh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Sech", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: pe }, { match: ["Sech", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Abs", ["Tanh", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: pe }, { match: ["Csch", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Coth", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: pe }, { match: ["Coth", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Abs", ["Csch", ["Add", ["Multiply", "_a", "_x"], "__b"]]]]], "_a"], condition: pe }, { match: ["Arcsinh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Add", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]], "_a"], condition: pe }, { match: ["Arccosh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]], "_a"], condition: pe }, { match: ["Arctanh", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Divide", ["Add", 1, ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Subtract", 1, ["Add", ["Multiply", "_a", "_x"], "__b"]]]], ["Multiply", 2, "_a"]], condition: pe }, { match: ["Arcsech", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: pe }, { match: ["Arccsch", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Add", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: pe }, { match: ["Arccoth", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Divide", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], 1], ["Subtract", ["Add", ["Multiply", "_a", "_x"], "__b"], 1]]], ["Multiply", 2, "_a"]], condition: pe }, { match: ["Arccsch", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Add", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: pe }, { match: ["Arccoth", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Negate", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]]], "_a"], condition: pe }, { match: ["Arctan", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Sec", ["Add", ["Multiply", "_a", "_x"], "__b"]], ["Tan", ["Add", ["Multiply", "_a", "_x"], "__b"]]]], "_a"], condition: pe }, { match: ["Arccos", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2], 1]]]], "_a"], condition: pe }, { match: ["Arcsin", ["Add", ["Multiply", "_a", "_x"], "__b"]], replace: ["Divide", ["Ln", ["Add", ["Add", ["Multiply", "_a", "_x"], "__b"], ["Sqrt", ["Subtract", 1, ["Power", ["Add", ["Multiply", "_a", "_x"], "__b"], 2]]]]], "_a"], condition: pe }];
        function ur(e, t) {
          if (e.operator === "Function" || e.operator === "Block" || e.operator === "Delimiter") return ur(e.op1, t);
          let i = e.engine;
          if (e.symbol === t) return i.box(["Divide", ["Power", e, 2], 2]);
          if (!e.has(t)) return i.box(["Multiply", e, i.symbol(t)]);
          if (e.operator === "Add") {
            let s = e.ops.map((o) => ur(o, t));
            return Ue(...s).evaluate();
          }
          if (e.operator === "Negate") return ur(e.op1, t).neg();
          if (e.operator === "Multiply") {
            let s = e.ops.map((o, l) => {
              let u = e.ops.slice();
              u.splice(l, 1);
              let f = bt(...u);
              return ur(o, t).mul(f);
            });
            return Ue(...s).evaluate();
          }
          if (e.operator === "Divide") {
            if (!e.op2.has(t)) {
              let s = ur(e.op1, t);
              return e.engine.box(["Divide", s, e.op2]);
            }
            return Au(e, t);
          }
          let r = i.rules(hd), n = (fs(e) ?? e).subs({ [t]: "_x" }, { canonical: !0 }), a = Vr(n, r, { _x: i.symbol("_x") }, { useVariations: !0, canonical: !0 });
          return a && a[0] ? a[0].subs({ _x: t }) : Au(e, t);
        }
        function Au(e, t) {
          let i = e.engine;
          return i.function("Integrate", [e, i.symbol(t, { canonical: !1 })]);
        }
        var md = [{ Derivative: { broadcastable: !1, lazy: !0, signature: "(function, order:number?) -> function", canonical: (e, { engine: t }) => {
          var n;
          let i = st(e[0].canonical);
          if (!i) return null;
          if (!e[1]) return t._fn("Derivative", [i]);
          let r = rt(t, (n = e[1]) == null ? void 0 : n.canonical, "number");
          return t._fn("Derivative", [i, r]);
        }, evaluate: (e) => {
          var r;
          let t = e[0].evaluate(), i = Math.floor((r = e[1]) == null ? void 0 : r.N().re);
          return sd(t, isNaN(i) ? 1 : i);
        } }, D: { broadcastable: !1, scoped: !0, lazy: !0, signature: "(expression, variable:symbol, variables:symbol+) -> expression", canonical: (e, { engine: t, scope: i }) => {
          let r = An(t, e);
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
            if (i && i.operator === "Function" && (i = i.op1), i = Dt(i, n.symbol), i === void 0) break;
          }
          return i = i == null ? void 0 : i.canonical, (i == null ? void 0 : i.operator) === "D" ? i : i == null ? void 0 : i.evaluate();
        } }, ND: { broadcastable: !1, lazy: !0, signature: "(function, at:number) -> number", canonical: (e, { engine: t }) => {
          var n;
          let i = st(e[0]);
          if (!i) return null;
          let r = rt(t, (n = e[1]) == null ? void 0 : n.canonical, "number");
          return t._fn("ND", [i, r]);
        }, evaluate: ([e, t], { engine: i }) => {
          let r = t.N().re;
          if (!isNaN(r)) return i.number(Ep(e.compile(), r));
        } }, Integrate: { wikidata: "Q80091", broadcastable: !1, lazy: !0, signature: "(function, limits+) -> number", canonical: (e, { engine: t }) => {
          if (!e[0]) return null;
          let i = st(e[0]);
          if (!i) return null;
          let r = pm(e.slice(1), { engine: t });
          return t._fn("Integrate", [i, ...r]);
        }, evaluate: (e, { engine: t, numericApproximation: i }) => {
          var s, o;
          if (i) {
            let l = e[0], u = e[1], [f, h] = [u.op2.N().re, u.op3.N().re];
            if (isNaN(f) || isNaN(h)) return;
            let m = l.compile(), x = qn(m, f, h, m.isCompiled ? 1e7 : 1e4);
            return t.box(["PlusMinus", t.number(x.estimate), t.number(x.error)]);
          }
          let r = e[0], n = ((o = (s = r.ops) == null ? void 0 : s.slice(1)) == null ? void 0 : o.map((l) => l.symbol)) ?? [], a = e.slice(1);
          if (a.length !== 0) {
            for (let l = a.length - 1; l >= 0; l--) {
              let [u, f, h] = a[l].ops, m = u.symbol;
              (!m || m === "Nothing") && l < n.length && (m = n[l]), m || (m = "x");
              let x = ur(r, m);
              if (x.operator !== "Integrate") {
                let k = x;
                if (f.symbol === "Nothing" && h.symbol === "Nothing") r = k;
                else {
                  let S = t.box(["Function", x, m]);
                  r = t.box(["EvaluateAt", S, f, h]);
                }
              } else if (f.symbol === "Nothing" && h.symbol === "Nothing") r = x;
              else {
                let k = t.box(["Function", x, m]);
                r = t.box(["EvaluateAt", k, f, h]);
              }
            }
            return r.operator !== "Integrate" ? r.evaluate({ numericApproximation: i }) : r;
          }
        } }, NIntegrate: { broadcastable: !1, lazy: !0, signature: "(function, limits:(tuple|symbol)?) -> number", canonical: (e, { engine: t }) => {
          let [i, r, n] = e, a = st(i);
          return !a || !r || !n ? null : t._fn("NIntegrate", [a, r.canonical, n.canonical]);
        }, evaluate: ([e, t, i], { engine: r }) => {
          let [n, a] = [t.N().re, i.N().re];
          if (isNaN(n) || isNaN(a)) return;
          let s = e.compile();
          return r.number(qn(s, n, a, s.isCompiled ? 1e7 : 1e4).estimate);
        } }, Limits: { description: "Limits of a function", complexity: 5e3, broadcastable: !1, lazy: !0, signature: "(index:symbol, lower:number, upper:number) -> tuple", canonical: (e, { engine: t }) => Fi(e, { engine: t }) ?? null } }, { Limit: { description: "Limit of a function", complexity: 5e3, broadcastable: !1, lazy: !0, signature: "(function, point:number, direction:number?) -> number", canonical: ([e, t, i], { engine: r }) => {
          let n = st(e);
          return !n || !t ? null : i === void 0 ? r._fn("Limit", [n, t.canonical]) : r._fn("Limit", [n, t.canonical, i.canonical]);
        }, evaluate: ([e, t, i], { engine: r, numericApproximation: n }) => {
          if (n) {
            let a = t.N().re;
            if (Number.isNaN(a)) return;
            let s = e.compile();
            return r.number(ji(s, a, i ? i.re : 1));
          }
        } }, NLimit: { description: "Numerical approximation of the limit of a function", complexity: 5e3, broadcastable: !1, lazy: !0, signature: "(function, point:number, direction:number?) -> number", canonical: ([e, t, i], { engine: r }) => {
          let n = st(e);
          return !n || !t ? null : i === void 0 ? r._fn("NLimit", [n, t.canonical]) : r._fn("NLimit", [n, t.canonical, i.canonical]);
        }, evaluate: ([e, t, i], { engine: r }) => {
          let n = t.N().re;
          if (Number.isNaN(n)) return;
          let a = e.compile();
          return r.number(ji(a, n, i ? i.re : 1));
        } } }], dd = [{ Block: { lazy: !0, scoped: !0, signature: "(unknown*) -> unknown", type: (e) => e.length === 0 ? "nothing" : e[e.length - 1].type, canonical: vd, evaluate: yd }, Condition: { lazy: !0, signature: "(value, symbol) -> boolean", evaluate: ([e, t], { engine: i }) => {
          let r = [];
          return t.symbol ? r = [t.symbol] : t.operator === "And" && (r = t.ops.map((n) => n.symbol ?? "")), od(e, r) ? i.True : i.False;
        } }, If: { lazy: !0, signature: "(expression, expression, expression) -> any", type: ([e, t, i]) => lt(t.type.type, i.type.type), canonical: ([e, t, i], { engine: r }) => r._fn("If", [e.canonical, t.canonical, i.canonical]), evaluate: ([e, t, i], { engine: r }) => {
          let n = e.evaluate().symbol;
          if (n === "True") return (t == null ? void 0 : t.evaluate()) ?? r.Nothing;
          if (n === "False") return (i == null ? void 0 : i.evaluate()) ?? r.Nothing;
          throw new Error(`Condition must evaluate to "True" or "False". ${Jt(e)}`);
        } }, Loop: { lazy: !0, signature: "(body:expression, collection:expression) -> any", type: ([e]) => e.type, evaluate: ([e, t], { engine: i }) => $n(Eu(e, t, i), i._timeRemaining), evaluateAsync: async ([e, t], { engine: i, signal: r }) => In(Eu(e, t, i), i._timeRemaining, r) }, Which: { lazy: !0, signature: "(expression+) -> unknown", type: (e) => e.length % 2 !== 0 ? "nothing" : lt(...e.filter((t, i) => i % 2 === 1).map((t) => t.type.type)), canonical: (e, t) => e.length % 2 !== 0 ? t.engine.Nothing : t.engine._fn("Which", e.map((i) => i.canonical)), evaluate: (e, t) => gd(e, t) }, FixedPoint: { lazy: !0, signature: "(any) -> unknown" } }];
        function gd(e, t) {
          let i = 0;
          for (; i < e.length - 1; ) {
            let r = e[i].evaluate().symbol;
            if (r === "True") return e[i + 1] ? e[i + 1].evaluate(t) : t.engine.symbol("Undefined");
            if (r !== "False") throw new Error(`Condition must evaluate to "True" or "False". ${Jt(e[i])}`);
            i += 2;
          }
          return t.engine.symbol("Undefined");
        }
        function yd(e, { engine: t }) {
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
        function vd(e, t) {
          let { engine: i, scope: r } = t;
          return e.length === 0 ? null : i._fn("Block", i._inScope(r, () => e.map((n) => n.canonical)), { scope: r });
        }
        function* Eu(e, t, i) {
          if (e ?? (e = i.Nothing), e.symbol === "Nothing") return e;
          if (t != null && t.isCollection) {
            let n, a = Le(e), s = 0;
            for (let o of t.each()) {
              if (n = a([o]) ?? i.Nothing, n.operator === "Break") return n.op1;
              if (n.operator === "Return") return n;
              if (s += 1, s % 1e3 === 0 && (yield n), s > i.iterationLimit) throw new Ni({ cause: "iteration-limit-exceeded" });
            }
            return n;
          }
          let r = 0;
          for (; ; ) {
            let n = e.evaluate();
            if (n.operator === "Break") return n.op1;
            if (n.operator === "Return") return n;
            if (r += 1, r % 1e3 === 0 && (yield n), r > i.iterationLimit) throw new Ni({ cause: "iteration-limit-exceeded" });
          }
        }
        var bd = [{ Choose: { complexity: 1200, signature: "(n:number, m:number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re, r = e[1].re;
          if (!(!Number.isFinite(i) || !Number.isFinite(r))) return i < 0 || r < 0 || r > i ? t.NaN : t.number(lu(i, r));
        } } }, { Fibonacci: { description: "Compute the nth Fibonacci number.", wikidata: "Q47577", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = je(e);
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
          let r = je(e), n = je(t);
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
        }, iterator: xd } }, PowerSet: { description: "Return the power set of a set (set of all subsets).", wikidata: "Q205170", signature: "(set) -> set", collection: { contains: (e, t) => {
          let i = e.ops[0];
          return t.isCollection ? t.ops.every((r) => i.xcontains(r) ?? !1) : !1;
        }, count: (e) => {
          let t = e.ops[0];
          return t.isEmptyCollection ? 1 : t.isFiniteCollection === !1 ? 1 / 0 : 2 ** t.xsize;
        }, iterator: Nd } }, Permutations: { description: "Return all permutations of length k (default full length) of a collection.", signature: "(collection, integer?) -> list<list>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()), n = t ? ue(t) : r.length;
          if (n === null || n < 0 || n > r.length) return;
          function* a(s, o) {
            if (s.length === n) {
              yield s;
              return;
            }
            for (let l = 0; l < o.length; l++) {
              let u = o.slice(), [f] = u.splice(l, 1);
              yield* a([...s, f], u);
            }
          }
          return i.function("List", [...a([], r)].map((s) => i.function("List", s)));
        } }, Combinations: { description: "Return all k-element combinations of a collection.", wikidata: "Q193606", signature: "(collection, integer) -> list<list>", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()), n = ue(t);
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
          let i = e.map(ue);
          if (i.some((a) => a === null || a < 0)) return;
          let r = i.reduce((a, s) => a + (s ?? 0), 0), n = 1;
          for (let a = 1; a <= r; a++) n *= a;
          for (let a of i) for (let s = 1; s <= a; s++) n /= s;
          return t.number(n);
        } }, Subfactorial: { description: "Compute the number of derangements (subfactorial) of n items.", wikidata: "Q2361661", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = ue(e);
          if (i === null || i < 0) return;
          let r = 1;
          for (let n = 1; n <= i; n++) r = Math.round(r * n * (1 - 1 / n));
          return t.number(r);
        } }, BellNumber: { description: "Compute the Bell number B(n), the number of partitions of a set of n elements.", wikidata: "Q816063", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = ue(e);
          if (i === null || i < 0) return;
          let r = [1];
          for (let n = 1; n <= i; n++) {
            let a = 0;
            for (let s = 0; s < n; s++) a += _d(n - 1, s) * r[s];
            r[n] = a;
          }
          return t.number(r[i]);
        } } }];
        function* xd(e) {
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
        function* Nd(e) {
          let t = [...e.ops[0].each()], i = t.length, r = e.engine, n = 1 << i;
          for (let a = 0; a < n; a++) {
            let s = [];
            for (let o = 0; o < i; o++) (a & 1 << o) !== 0 && s.push(t[o]);
            yield s.length === 0 ? r.symbol("EmptySet") : r._fn("Set", s);
          }
        }
        function _d(e, t) {
          if (t < 0 || t > e) return 0;
          if (t === 0 || t === e) return 1;
          let i = 1;
          for (let r = 1; r <= t; r++) i *= e - (t - r), i /= r;
          return i;
        }
        var wd = [{ Real: { broadcastable: !0, complexity: 1200, signature: "(number) -> real", sgn: ([e]) => {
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
            let u = (s + 2 * Math.PI * l) / r, f = Math.pow(o, 1 / r);
            n.push([f * Math.cos(u), f * Math.sin(u)]);
          }
          return t.function("List", n.map((l) => t.number(l[1] !== 0 ? t.complex(l[0], l[1]) : l[0])));
        } } }];
        function Mu(e, { engine: t }) {
          if (e.length === 0) return null;
          let i = e[0];
          if (e.length === 1) return i.canonical;
          if (e.length === 2) {
            let r = $u(i);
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
            if (!Number.isNaN(r) && ds(n)) return t.number(t.complex(0, r));
            if (i.symbol && n.operator === "Delimiter") {
              if (n.nops === 0) {
                let s = t.lookupDefinition(i.symbol);
                return s ? Oe(s) ? t.box([i.symbol]) : s.value.type.isUnknown ? (i.infer("function"), t.box([i.symbol])) : s.value.type.matches("function") ? t.box([i.symbol]) : t.typeError("function", s.value.type, i) : (t.declare(i.symbol, "function"), t.box([i.symbol]));
              }
              let a = n.op1.operator === "Sequence" ? n.op1.ops : [n.op1];
              if (a = Ze(a), !t.lookupDefinition(i.symbol)) return t.declare(i.symbol, "function"), t.function(i.symbol, a);
            }
            if (i.symbol && n.operator === "Delimiter" && (n.op2.string === "[,]" || n.op2.string === "[;]")) {
              let a = n.op1.operator === "Sequence" ? n.op1.ops : [n.op1];
              return t.function("At", [i, ...a]);
            }
          }
          return e = Iu(e), e = Ze(e), e.every((r) => r.isValid && (r.type.isUnknown || r.type.matches("number") || r.isIndexedCollection && !r.string)) ? t._fn("Multiply", e) : t._fn("Tuple", e);
        }
        function Iu(e) {
          let t = [];
          for (let i of e) i.operator === "InvisibleOperator" ? t.push(...Iu(i.ops)) : t.push(i);
          return t;
        }
        function $u(e) {
          if (e.isNumberLiteral) {
            let t = e.re;
            if (Number.isInteger(t)) return t;
          }
          if (e.operator === "Negate") {
            let t = $u(e.op1);
            if (!Number.isNaN(t)) return -t;
          }
          return Number.NaN;
        }
        function Zr(e, t, i) {
          if (t === !1) return e;
          if (t === !0) return e.engine._inScope(i, () => e.canonical);
          typeof t == "string" && (t = [t]), e = Pu(e);
          for (let r of t) switch (r) {
            case "InvisibleOperator":
              e = Ss(e);
              break;
            case "Number":
              e = Cu(e);
              break;
            case "Multiply":
              e = qu(e);
              break;
            case "Add":
              e = Du(e);
              break;
            case "Power":
              e = Hn(e);
              break;
            case "Divide":
              e = Lu(e);
              break;
            case "Flatten":
              e = ks(e);
              break;
            case "Order":
              e = $l(e, { recursive: !0 });
              break;
            default:
              throw Error("Invalid canonical form");
          }
          return e;
        }
        function ks(e) {
          if (!e.operator || !e.ops || e.nops === 0) return e;
          if (e.operator === "Delimiter") return ks(e.op1);
          let t = e.engine, i = e.operator === "Add" || e.operator === "Multiply";
          if (!i) {
            let r = t.lookupDefinition(e.operator);
            Oe(r) && r.operator.associative && (i = !0);
          }
          return i ? t.function(e.operator, Hi(e.ops.map(ks), e.operator)) : e;
        }
        function Ss(e) {
          return e.ops ? e.operator === "InvisibleOperator" ? Mu(e.ops.map(Ss), { engine: e.engine }) ?? e : e.engine._fn(e.operator, e.ops.map(Ss)) : e;
        }
        function Cu(e) {
          if (e.isNumberLiteral) return e.canonical;
          if (ds(e)) return e.engine.I;
          if (!e.isFunctionExpression) return e;
          let { engine: t } = e, i = e.ops.map(Cu), { operator: r } = e;
          if ((r === "Divide" || r === "Rational") && i.length === 2) {
            let n = Yi(i[0]);
            if (n !== null) {
              let a = Yi(i[1]);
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
            if (ds(n)) return t.number(t.complex(0, -1));
          }
          return i.every((n, a) => n === e.ops[a]) ? e : t._fn(r, i, { canonical: !1 });
        }
        function qu(e) {
          if (!e.ops) return e;
          let t = e.ops.map(qu);
          return e.operator === "Multiply" ? ft(e.engine, t.map((i) => i.canonical)) : e.operator === "Negate" ? ft(e.engine, [t[0], e.engine.NegativeOne]) : e;
        }
        function Du(e) {
          if (!e.ops) return e;
          let t = e.ops.map(Du);
          return e.operator === "Add" ? li(e.engine, t) : e.operator === "Subtract" ? li(e.engine, [t[0], t[1].neg()]) : e.engine._fn(e.operator, t);
        }
        function Hn(e) {
          if (!e.ops) return e;
          let t = e.ops.map((i) => Hn(i));
          return e.operator === "Power" ? Xi(t[0], t[1]) : e.engine._fn(e.operator, t, { canonical: !1 });
        }
        function Pu(e) {
          return e.symbol !== null ? e.canonical : e.isFunctionExpression ? e.engine._fn(e.operator, e.ops.map(Pu), { canonical: !1 }) : e;
        }
        function Lu(e) {
          return e.operator === "Divide" ? wi(Hn(e.op1), Hn(e.op2)) : e.ops ? e.engine._fn(e.operator, e.ops.map(Lu)) : e;
        }
        function Gr(e) {
          return e[Math.floor(Math.random() * e.length)];
        }
        function zu(e, t) {
          if (e === "Add" || e === "Multiply") {
            let i = [], r = 1 + Math.floor(Math.random() * 12);
            for (; r > 0; ) i.push(fi(t + 1)), r -= 1;
            return [e, ...i];
          }
          return e === "Divide" || e === "Power" ? [e, fi(t + 1), fi(t + 1)] : e === "Root" ? [e, fi(t + 1), fi(10)] : e === "trig" ? kd() : [e, fi(t + 1)];
        }
        function kd() {
          return [Gr(["Cos", "Sin", "Tan", "Sinh", "Arccos", "Arcsinh"]), Gr(["Pi", "-1", "0", "1", ["Divide", "Pi", -5], ["Multiply", -2, ["Divide", "Pi", 11]], ["Multiply", "Half", "Pi"], ["Multiply", 5, "Pi"], ["Multiply", 12, "Pi"], ["Divide", "Pi", 5], ["Divide", "Pi", 9], ["Multiply", 5, ["Divide", "Pi", 9]], ["Multiply", 2, ["Divide", "Pi", 11]], ["Multiply", 2, ["Divide", "Pi", 3]]])];
        }
        function fi(e) {
          if (e ?? (e = 1), e === 1) {
            let t = Gr([["Sqrt", ["Multiply", 6, ["Sum", ["Divide", 1, ["Power", "n", 2]], ["Triple", ["Hold", "n"], 1, "PositiveInfinity"]]]], "Add", "Add", "Add", "Add", "Add", "Multiply", "Multiply", "Multiply", "Multiply", "Divide", "Divide", "Divide", "Root", "Sqrt", "Subtract", "Negate", "trig"]);
            return typeof t == "string" ? zu(t, 1) : t;
          }
          if (e === 2) {
            let t = Math.random();
            if (t > 0.75) return fi(1);
            if (t > 0.5) return fi(3);
            let i = Gr(["Multiply", "Multiply", "Add", "Power", "trig", "Ln", "Exp"]);
            return zu(i, 2);
          }
          return Gr([-12345e-9, -2, -2, -2, -3, -5, -6, -12, -1654e-60, 0, 0, 12345e-8, 1654e-60, 1, 2, 2, 2, 2, 3, 3, 5, 5, 6, 6, 1234.5678, 5678.1234, 10, 15, 18, 30, 60, 1234e54, "123456789.12345678912345e200", "987654321.12345678912345", ["Rational", -6, 10], ["Rational", -12, 15], ["Rational", -15, 12], ["Rational", 3, 5], ["Rational", 12, 15], ["Rational", 15, 12], "ExponentialE", ["Sqrt", 3], ["Sqrt", 5], ["Sqrt", 15], ["Sqrt", 25], ["Complex", -1.1, 1.1], ["Complex", 4, 5], "x", "x", "x", "x", ["Add", "x", 1], ["Divide", "x", 3], ["Square", "x"], ["Power", "x", 3], ["Power", "x", 4], ["Subtract", "x", 1], ["Add", "x", 1], "Pi"]);
        }
        var Sd = [{ Nothing: { type: "nothing" } }, { InvisibleOperator: { complexity: 9e3, lazy: !0, signature: "function", canonical: (e, { engine: t }) => {
          let i = Mu(e, { engine: t });
          return i ? i.operator === "Multiply" ? ft(t, i.ops) : i : t.Nothing;
        } }, Sequence: { lazy: !0, signature: "function", type: (e) => e.length === 0 ? "nothing" : e.length === 1 ? e[0].type : "any", canonical: (e, { engine: t }) => {
          let i = Ze(e);
          return i.length === 0 ? t.Nothing : i.length === 1 ? i[0] : t._fn("Sequence", i);
        } }, Delimiter: { complexity: 9e3, lazy: !0, signature: "(any, string?) -> any", type: (e) => e.length === 0 ? "nothing" : e[0].type, canonical: (e, { engine: t }) => {
          var n;
          if (e.length === 0) return t._fn("Tuple", []);
          if (e.length > 2) return t._fn("Delimiter", ci(t, e, 2));
          let i = e[0];
          if (i.operator === "Sequence") return t._fn("Tuple", oi(t, i.ops));
          i = i.canonical;
          let r = (n = e[1]) == null ? void 0 : n.string;
          return !r || r.startsWith("(") && r.endsWith(")") ? i : ((r == null ? void 0 : r.length) ?? 0) > 3 ? t._fn("Delimiter", [i, t.error("invalid-delimiter", e[1].toString())]) : t._fn("Delimiter", [e[0], rt(t, e[1], "string")]);
        }, evaluate: (e, t) => {
          let i = t.engine;
          if (e.length === 0) return i.Nothing;
          let r = e[0];
          return (r.operator === "Sequence" || r.operator === "Delimiter") && (e = yl(e[0].ops)), e.length === 1 ? e[0].evaluate(t) : i._fn("Tuple", e.map((n) => n.evaluate(t)));
        } }, Error: { lazy: !0, complexity: 500, signature: "((string|expression<ErrorCode>), expression?) -> nothing", canonical: (e, { engine: t }) => t._fn("Error", e) }, ErrorCode: { complexity: 500, lazy: !0, signature: "(string, any*) -> error", canonical: (e, { engine: t }) => {
          let i = rt(t, e[0], "string").string;
          return i === "incompatible-type" ? t._fn("ErrorCode", [t.string(i), e[1], e[2]]) : t._fn("ErrorCode", e);
        } }, Unevaluated: { description: "Prevent an expression from being evaluated", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.type, canonical: (e, { engine: t, scope: i }) => t._fn("Unevaluated", oi(t, e, i)), evaluate: ([e], t) => e.evaluate(t) }, Hold: { description: "Hold an expression, preventing it from being canonicalized or evaluated until `ReleaseHold` is applied to it", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.symbol ? "symbol" : e.string ? "string" : e.isNumberLiteral ? e.type : e.ops ? gi(e.type.type) ?? "unknown" : "unknown", eq: (e, t) => (t.operator === "Hold" && (t = t.ops[0]), e.ops[0].isSame(t)), evaluate: ([e], { engine: t }) => t.hold(e) }, ReleaseHold: { description: "Release an expression held by `Hold`", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.operator === "Hold" ? e.op1.type : e.type, evaluate: ([e], t) => (e.operator === "Hold" && (e = e.op1), e.canonical.evaluate(t)) }, HorizontalSpacing: { signature: "(number) -> nothing", canonical: (e, { engine: t }) => e.length === 2 ? e[0].canonical : t.Nothing }, Annotated: { signature: "(expression, dictionary) -> expression", type: ([e]) => e.type, complexity: 9e3, lazy: !0, canonical: ([e, t], { engine: i }) => (e = e.canonical, t = t.canonical, !Xm(t) || t.keys.length === 0 ? e : i._fn("Annotated", [e, t])), evaluate: ([e, t], i) => e.evaluate(i) }, Text: { description: "A sequence of strings, annotated expressions and other Text expressions", signature: "(any*) -> expression" } }, { About: { description: "Return information about an expression", lazy: !0, signature: "(any) -> string", evaluate: ([e], { engine: t }) => {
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
          return i.operator ? t.box(i.operator) : t._fn("Head", oi(t, e));
        }, evaluate: (e, { engine: t }) => {
          var i;
          return t.symbol(((i = e[0]) == null ? void 0 : i.operator) ?? "Undefined");
        } }, Tail: { description: "Return the tail of an expression, the operands of the expression", lazy: !0, signature: "(any) -> collection", canonical: (e, { engine: t }) => {
          if (e.length !== 1) return null;
          let i = e[0];
          return i.ops ? t._fn("Sequence", i.ops) : t._fn("Tail", oi(t, e));
        }, evaluate: ([e], { engine: t }) => e != null && e.ops ? t._fn("Sequence", e.ops) : t.Nothing }, Identity: { description: "Return the argument unchanged", signature: "(any) -> unknown", type: ([e]) => e.type, evaluate: ([e]) => e } }, { Apply: { description: "Apply a function to a list of arguments", signature: "(name:symbol, arguments:expression*) -> unknown", type: ([e]) => gi(e.type.type) ?? "unknown", canonical: (e, { engine: t }) => e[0].symbol ? t.function(e[0].symbol, e.slice(1)) : t._fn("Apply", e), evaluate: (e) => Pi(e[0], e.slice(1)) }, Assign: { description: "Assign a value to a symbol", lazy: !0, pure: !1, signature: "(symbol, any) -> any", type: ([e, t]) => t.type, canonical: (e, { engine: t }) => {
          if (e.length !== 2) return null;
          let i = e[0];
          return i.symbol || (i = rt(t, e[0], "symbol")), t._fn("Assign", [i, e[1].canonical]);
        }, evaluate: ([e, t], { engine: i }) => {
          let r = e.evaluate();
          if (!r.symbol) return;
          let n = t.evaluate();
          return i.assign(r.symbol, n), n;
        } }, Assume: { description: "Assume a type for a symbol", lazy: !0, pure: !1, signature: "(any) -> symbol", evaluate: (e, { engine: t }) => t.symbol(t.assume(e[0])) }, Declare: { lazy: !0, pure: !1, signature: "(symbol, type: string | symbol) -> nothing", canonical: (e, { engine: t }) => {
          let i = e[0];
          return i.symbol || (i = rt(t, e[0], "symbol")), e.length === 1 ? t._fn("Declare", [i]) : e.length !== 2 ? null : t._fn("Declare", [i, e[1]]);
        }, evaluate: (e, { engine: t }) => {
          let i = e[0].evaluate().symbol;
          if (!i) return;
          if (!e[1]) return t.declare(i, { inferred: !0, type: "unknown" }), t.Nothing;
          let r = e[1].canonical.evaluate(), n = ce(r.string ?? r.symbol ?? void 0);
          if (cn(n)) return t.declare(i, n), t.Nothing;
        } }, Type: { lazy: !0, signature: "(any) -> string", evaluate: ([e], { engine: t }) => t.string(e.type.toString() ?? "unknown") }, Evaluate: { lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.type, canonical: (e, { engine: t }) => t._fn("Evaluate", ci(t, e, 1)), evaluate: ([e], t) => e.evaluate(t) }, EvaluateAt: { lazy: !0, signature: "(function, lower:number, upper:number) -> number", type: ([e]) => gi(e.type.type) ?? "number", canonical: (e, { engine: t }) => {
          if (e.length === 0) return null;
          let i = st(e[0]);
          return i ? t._fn("EvaluateAt", [i, ...e.slice(1).map((r) => rt(t, r, "value"))]) : null;
        }, evaluate: ([e, t, i], { engine: r }) => {
          if (i === void 0) {
            let s = Pi(e, [t]);
            return s && s.isNumberLiteral ? s : r._fn("EvaluateAt", [e, t]);
          }
          let n = Pi(e, [t]), a = Pi(e, [i]);
          return n && a && n.N().isNumberLiteral && a.N().isNumberLiteral ? a.sub(n) : r._fn("EvaluateAt", [e, t, i]);
        } }, BuiltinFunction: { complexity: 9876, lazy: !0, signature: "(symbol | string) -> symbol", canonical: ([e], { engine: t }) => t.symbol(e.symbol ?? e.string ?? "Undefined") }, Function: { description: "A function literal", complexity: 9876, lazy: !0, signature: "(expression, symbol*) -> function", type: ([e, ...t]) => `(${t.map((i) => i.type.type)}) -> ${e.type.type}`, canonical: (e, { engine: t }) => An(t, e) ?? null, evaluate: (e) => {
        } }, Rule: { lazy: !0, signature: "(match: expression, replace: expression, predicate: function?) -> expression", evaluate: ([e, t, i], { engine: r }) => {
        } }, Simplify: { lazy: !0, signature: "(any) -> expression", canonical: (e, { engine: t }) => t._fn("Simplify", ci(t, e, 1)), evaluate: ([e]) => e.simplify() ?? void 0 }, CanonicalForm: { description: ["Return the canonical form of an expression", "Can be used to sort arguments of an expression.", 'Sorting arguments of commutative functions is a weak form of canonicalization that can be useful in some cases, for example to accept "x+1" and "1+x" while rejecting "x+1" and "2x-x+1"'], complexity: 8200, lazy: !0, signature: "(any, symbol*) -> any", canonical: (e) => {
          if (e.length === 1) return e[0].canonical;
          let t = e.slice(1).map((i) => i.symbol ?? i.string).filter((i) => i != null);
          return Zr(e[0], t);
        } }, N: { description: "Numerically evaluate an expression", lazy: !0, signature: "(any) -> unknown", type: ([e]) => e.type, canonical: (e, { engine: t }) => {
          if (e.length !== 1) return t._fn("N", ci(t, e, 1));
          let i = e[0].operator;
          return i === "N" || i === "Evaluate" ? e[0].canonical : t._fn("N", e);
        }, evaluate: ([e]) => e.N() }, Random: { description: ["Random(): Return a random number between 0 and 1", "Random(n): Return a random integer between 0 and n-1", "Random(m, n): Return a random integer between m and n-1"], pure: !1, signature: "(lower:integer?, upper:integer?) -> finite_number", type: ([e, t]) => e === void 0 && t === void 0 ? "finite_number" : "finite_integer", sgn: () => "non-negative", evaluate: (e, { engine: t }) => {
          if (e.length === 0) return t.number(Math.random());
          let [i, r] = e, n, a;
          return r === void 0 ? (n = 0, a = Math.floor(i.re - 1), isNaN(a) && (a = 0)) : (n = Math.floor(i.re), a = Math.floor(r.re), isNaN(n) && (n = 0), isNaN(a) && (a = 0)), t.number(n + Math.floor(Math.random() * (a - n)));
        } }, Signature: { lazy: !0, signature: "(symbol) -> string | nothing", evaluate: ([e], { engine: t }) => e.operatorDefinition ? t.string(e.operatorDefinition.signature.toString()) : t.Nothing }, Subscript: { lazy: !0, signature: "(collection, any) -> any", type: ([e, t], { engine: i }) => e.string && ze(t) !== null ? "integer" : e.isIndexedCollection ? Yt(e.type.type) ?? "any" : e.symbol ? "symbol" : "expression", canonical: ([e, t], { engine: i }) => {
          var r;
          if (e = e.canonical, e.string) {
            let n = ze(t.canonical);
            if (n !== null && n > 1 && n <= 36) {
              let [a, s] = Mn(e.string, n);
              return s ? i.error(["unexpected-digit", s[0]], e.toString()) : i.number(a);
            }
            return i._fn("Baseform", [e, i.error(["invalid-base", t.toString()])]);
          }
          if (e.isIndexedCollection) return i._fn("At", [e, t.canonical]);
          if (e.symbol) {
            let n = t.string ?? t.symbol ?? ((r = ze(t)) == null ? void 0 : r.toString());
            if (n) return i.symbol(e.symbol + "_" + n);
          }
          return t.operator === "Sequence" && i._fn("Subscript", [e, i._fn("List", t.ops)]), i._fn("Subscript", [e, t]);
        } }, Symbol: { complexity: 500, description: "Construct a new symbol with a name formed by concatenating the arguments", broadcastable: !0, lazy: !0, signature: "function", type: (e) => e.length === 0 ? "nothing" : "symbol", canonical: (e, { engine: t }) => e.length === 0 ? t.Nothing : t._fn("Symbol", e.map((i) => i.symbol ? i : i.canonical)), evaluate: (e, { engine: t }) => {
          e.length > 0;
          let i = e.map((r) => {
            var n;
            return r.symbol ?? r.string ?? ((n = ze(r)) == null ? void 0 : n.toString()) ?? "";
          }).join("");
          return t.symbol(i);
        } }, Timing: { description: "`Timing(expr)` evaluates `expr` and return a `Pair` of the number of second elapsed for the evaluation, and the value of the evaluation", signature: "(value, repeat: integer?) -> tuple<result:value, time:number>", evaluate: (e, { engine: t }) => {
          if (e[1].symbol === "Nothing") {
            let l = globalThis.performance.now(), u = e[0].evaluate(), f = 1e3 * (globalThis.performance.now() - l);
            return t.tuple(t.number(f), u);
          }
          let i = Math.max(3, ue(e[1]) ?? 3), r = [], n;
          for (; i > 0; ) {
            let l = globalThis.performance.now();
            n = e[0].evaluate(), r.push(1e3 * (globalThis.performance.now() - l)), i -= 1;
          }
          let a = Math.max(...r), s = Math.min(...r);
          r = r.filter((l) => l > s && l < a);
          let o = r.reduce((l, u) => l + u, 0);
          return o === 0 ? t.tuple(t.number(a), n) : t.tuple(t.number(o / r.length), n);
        } } }, { Wildcard: { signature: "(symbol) -> symbol", canonical: (e, { engine: t }) => e.length !== 1 ? t.symbol("_") : t.symbol("_" + e[0].symbol) }, WildcardSequence: { signature: "(symbol) -> symbol", canonical: (e, { engine: t }) => e.length !== 1 ? t.symbol("__") : t.symbol("__" + e[0].symbol) }, WildcardOptionalSequence: { signature: "(symbol) -> symbol", canonical: (e, { engine: t }) => e.length !== 1 ? t.symbol("___") : t.symbol("___" + e[0].symbol) } }, { LatexString: { description: "Value preserving type conversion/tag indicating the string is a LaTeX string", signature: "(string) -> string", evaluate: ([e]) => e }, Latex: { description: "Serialize an expression to LaTeX", signature: "(any+) -> string", evaluate: (e, { engine: t }) => t.box(["LatexString", t.string(V(e.map((i) => i.latex)))]) }, Parse: { description: "Parse a LaTeX string and evaluate to a corresponding expression", signature: "(string) -> any", evaluate: ([e], { engine: t }) => t.parse(e.string) ?? t.Nothing } }, { String: { description: "A string created by joining its arguments. The arguments are converted to their default string representation.", broadcastable: !0, signature: "(any*) -> string", evaluate: (e, { engine: t }) => e.length === 0 ? t.string("") : t.string(e.map((i) => i.toString()).join("")) }, StringFrom: { description: "Create a string by converting its arguments to a string and joining them.", broadcastable: !0, signature: "(any, format:string?) -> string", evaluate: ([e, t], { engine: i }) => {
          if (e === void 0) return i.string("");
          let r = (t == null ? void 0 : t.string) ?? "default";
          return r === "default" ? i.string(e.toString()) : r === "utf-8" ? e.isIndexedCollection ? i.string(new TextDecoder("utf-8").decode(new Uint8Array([...e.each()].map((n) => ue(n) ?? 65533)))) : i.typeError(ce("indexed_collection<integer>"), e.type) : r === "utf-16" ? e.isIndexedCollection ? i.string(new TextDecoder("utf-16").decode(new Uint16Array([...e.each()].map((n) => ue(n) ?? 65533)))) : i.typeError(ce("indexed_collection<integer>"), e.type) : r === "unicode-scalars" ? e.isIndexedCollection ? i.string(String.fromCodePoint(...[...e.each()].map((n) => ue(n) ?? 65533))) : i.typeError(ce("indexed_collection<integer>"), e.type) : i.string(e.toString());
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
          let [s, o] = Mn(i, n.string ?? n.symbol ?? 10);
          return o ? r.error(["unexpected-digit", o[0]], o) : r.number(s);
        } }, IntegerString: { description: "`IntegerString(n, base=10)`       return a string representation of the integer `n` in base `base`.", broadcastable: !0, signature: "(integer, integer?) -> string", evaluate: (e, { engine: t }) => {
          let i = t, r = e[0];
          if (!r.isInteger) return i.typeError("integer", r.type, r);
          let n = r.re;
          if (!Number.isFinite(n)) return i.typeError("integer", r.type, r);
          let a = e[1] ?? i.Nothing;
          if (a.symbol === "Nothing") return r.bignumRe !== void 0 ? i.string(r.bignumRe.abs().toString()) : i.string(Math.abs(n).toString());
          let s = ze(a);
          return s === null ? i.typeError("integer", a.type, a) : s < 2 || s > 36 ? i.error(["out-of-range", "2", "36", s.toString()], a.toString()) : i.string(Math.abs(n).toString(s));
        } } }, { RandomExpression: { signature: "() -> expression", evaluate: (e, { engine: t }) => t.box(fi()) } }];
        function Fu(e, t) {
          switch (t) {
            case "float64":
            case "float32":
            case "int32":
            case "uint8":
              return new Ru(e);
            case "complex128":
            case "complex64":
              return new Ad(e);
            case "bool":
            case "expression":
              return new Td(e);
            case void 0:
              return new Ru(e);
          }
          throw new Error(`Unknown dtype ${t}`);
        }
        var Ru = class {
          constructor(e) {
            b(this, "one", 1);
            b(this, "zero", 0);
            b(this, "nan", NaN);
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
        }, Td = class {
          constructor(e) {
            b(this, "one");
            b(this, "zero");
            b(this, "nan");
            b(this, "ce");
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
            return Ue(...e);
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
            return bt(...e);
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
        }, Ad = class {
          constructor(e) {
            b(this, "one");
            b(this, "zero");
            b(this, "nan");
            b(this, "ce");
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
        function Ou(e, t) {
          return e === void 0 ? t : e === t ? e : e === "expression" || t === "expression" ? "expression" : e === "complex128" || t === "complex128" ? "complex128" : e === "complex64" || t === "complex64" ? "complex64" : e === "float64" || t === "float64" ? "float64" : e === "float32" || t === "float32" ? "float32" : e === "int32" || t === "int32" ? "int32" : e === "uint8" || t === "uint8" ? "uint8" : e === "bool" || t === "bool" ? "bool" : "expression";
        }
        function Ed(e) {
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
        var Kn = class Mi {
          constructor(t, i) {
            b(this, "field");
            b(this, "shape");
            b(this, "rank");
            b(this, "_strides");
            this.ce = t, this.shape = i.shape, this.rank = this.shape.length, this._strides = Md(this.shape), this.field = Fu(t, i.dtype);
          }
          static align(t, i) {
            if (t.dtype === i.dtype) return [t, i];
            let r = Ou(t.dtype, i.dtype);
            return t.dtype === r ? [t, i.upcast(r)] : [t.upcast(r), i];
          }
          static broadcast(t, i, r) {
            if (!(r instanceof Mi)) return i.map1(t, r);
            let [n, a] = Mi.align(i, r), s = n.data.map((o, l) => t(o, a.data[l]));
            return Pt(n.ce, { dtype: n.dtype, shape: n.shape, data: s });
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
            return Pt(this.ce, { dtype: this.dtype, shape: t, data: this.data });
          }
          slice(t) {
            if (t < 0 && (t = this.shape[0] + t + 1), this.rank === 0) return this;
            if (this.rank === 1) {
              let a = this.data[t - 1];
              return Pt(this.ce, { dtype: this.dtype, shape: [], data: [a] });
            }
            this.shape[1];
            let i = this._strides[0], r = t * i, n = r + i;
            return Pt(this.ce, { dtype: this.dtype, shape: this.shape.slice(1), data: this.data.slice(r, n) });
          }
          flatten() {
            return this.data;
          }
          upcast(t) {
            let i = this.field.cast(this.data, t);
            if (i === void 0) throw Error(`Cannot cast tensor to ${t}`);
            return Pt(this.ce, { dtype: t, shape: this.shape, data: i });
          }
          transpose(t, i, r) {
            if (this.rank !== 2) return;
            if (t ?? (t = 1), i ?? (i = 2), t === i) return this;
            if (t <= 0 || t > 2 || i <= 0 || i > 2) return;
            let [n, a] = this.shape, s = this.data;
            r && (s = s.map((f) => r(f)));
            let o = 0, l = new Array(n * a), u = a;
            for (let f = 0; f < a; f++) for (let h = 0; h < n; h++) l[o++] = s[h * u + f];
            return Pt(this.ce, { dtype: this.dtype, shape: [a, n], data: l });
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
              let [S, I, Z, X] = this.data;
              return r(n(S, X), a(n(I, Z)));
            }
            let s = this.field.addn.bind(this.field), o = this.field.muln.bind(this.field);
            if (t === 3) {
              let [S, I, Z, X, H, J, R, nt, Rt] = this.data;
              return s([o(S, H, Rt), o(I, J, R), o(Z, X, nt), a(o(Z, H, R)), a(o(I, X, Rt)), a(o(S, J, nt))]);
            }
            let l = this.shape[0], u = !1, f = this.field.div.bind(this.field), h = this.field.sub.bind(this.field), m = new Array(l).fill(0).map((S, I) => I), x = [...this.data];
            for (let S = 0; S < l; S++) {
              let I = m[S - 1];
              if (this.at(I, S) === 0) {
                let H;
                for (H = S + 1; H < l; H++) if (this.at(m[H], S) !== 0) {
                  I = m[H], m[H - 1] = m[S - 1], m[S - 1] = I, u = !u;
                  break;
                }
                if (H === l) return this.at(I, S);
              }
              let Z = this.at(I, S), X = S === 0 ? 1 : this.at(m[S - 2], S - 2);
              for (let H = S + 1; H < l; H++) {
                let J = m[H - 1];
                for (let R = S + 1; R < l; R++) x[J][R] = f(h(n(x[J][R], Z), n(x[J][S], x[I][R])), X);
              }
            }
            let k = x[m[l - 1]][l - 1];
            return u ? this.field.neg(k) : k;
          }
          inverse() {
            if (this.rank !== 2) return;
            let [t, i] = this.shape;
            if (t !== i) return;
            if (t === 2) {
              let [m, x, k, S] = this.data, I = this.determinant();
              if (I === void 0 || this.field.isZero(I)) return;
              let Z = this.field.div.bind(this.field), X = this.field.neg.bind(this.field), H = [Z(S, I), X(Z(x, I)), X(Z(k, I)), Z(m, I)];
              return Pt(this.ce, { dtype: this.dtype, shape: [i, i], data: H });
            }
            let r = this.shape[0], n = this.field.div.bind(this.field), a = this.field.sub.bind(this.field), s = this.field.mul.bind(this.field), o = this.array, l = new Array(r).fill(0).map((m, x) => {
              let k = new Array(r).fill(0);
              return k[x] = 1, k;
            }), u = o.map((m, x) => [...m, ...l[x]]), f = new Array(r).fill(0).map((m, x) => x);
            for (let m = 0; m < r; m++) {
              let x = f[m - 1];
              if (this.at(x, m) === 0) {
                let I;
                for (I = m + 1; I < r; I++) if (this.at(f[I], m) !== 0) {
                  x = f[I], f[I - 1] = f[m - 1], f[m - 1] = x;
                  break;
                }
                if (I === r) return;
              }
              let k = this.at(x, m), S = m === 0 ? 1 : this.at(f[m - 2], m - 2);
              for (let I = m + 1; I < r; I++) {
                let Z = f[I - 1];
                for (let X = m + 1; X < r * 2; X++) u[Z][X] = a(u[Z][X], s(n(s(u[Z][m], u[x][X]), k), S));
              }
            }
            for (let m = r - 1; m >= 0; m--) {
              let x = u[f[m], m];
              for (let k = 0; k < m; k++) {
                let S = f[k];
                for (let I = r; I < r * 2; I++) u[S][I] = a(u[S][I], s(n(s(u[S][m], u[m][I]), x), x));
              }
              for (let k = r; k < r * 2; k++) u[m][k] = n(u[m][k], x);
            }
            let h = u.map((m) => m.slice(r));
            return Pt(this.ce, { dtype: this.dtype, shape: [i, i], data: h });
          }
          pseudoInverse() {
          }
          adjugateMatrix() {
          }
          minor(t, i) {
          }
          map1(t, i) {
            return Pt(this.ce, { dtype: this.dtype, shape: this.shape, data: this.data.map((r) => t(r, i)) });
          }
          map2(t, i) {
            let r = i.data;
            return Pt(this.ce, { dtype: this.dtype, shape: this.shape, data: this.data.map((n, a) => t(n, r[a])) });
          }
          add(t) {
            return Mi.broadcast(this.field.add.bind(this.field), this, t);
          }
          subtract(t) {
            return Mi.broadcast(this.field.sub.bind(this.field), this, t);
          }
          multiply(t) {
            return Mi.broadcast(this.field.mul.bind(this.field), this, t);
          }
          divide(t) {
            return Mi.broadcast(this.field.div.bind(this.field), this, t);
          }
          power(t) {
            return Mi.broadcast(this.field.pow.bind(this.field), this, t);
          }
          equals(t) {
            if (this.rank !== t.rank || !this.shape.every((a, s) => a === t.shape[s])) return !1;
            let i = this.field.equals.bind(this.field), r = this.field.cast.bind(this.field), n = this.dtype;
            return this.dtype !== t.dtype ? !!this.data.every((a, s) => i(a, r(t.data[s], n))) : this.data.every((a, s) => i(a, t.data[s]));
          }
        };
        function Md(e) {
          let t = new Array(e.length);
          for (let i = e.length - 1, r = 1; i >= 0; i--) t[i] = r, r *= e[i];
          return t;
        }
        var Id = class extends Kn {
          constructor(t, i) {
            super(t, i);
            b(this, "dtype", "float64");
            b(this, "data");
            this.data = i.data;
          }
          get isZero() {
            return this.data.every((t) => t === 0);
          }
        }, $d = class extends Kn {
          constructor(t, i) {
            super(t, i);
            b(this, "dtype", "complex128");
            b(this, "data");
            this.data = i.data;
          }
        }, Cd = class extends Kn {
          constructor(t, i) {
            super(t, i);
            b(this, "dtype", "bool");
            b(this, "data");
            this.data = i.data;
          }
        }, qd = class extends Kn {
          constructor(t, i) {
            super(t, i);
            b(this, "dtype", "expression");
            b(this, "data");
            this.data = i.data;
          }
        };
        function Pt(e, t) {
          let i = t.dtype;
          return i === "float64" || i === "float32" || i === "uint8" || i === "int32" ? new Id(e, t) : i === "bool" ? new Cd(e, t) : i === "complex64" || i === "complex128" ? new $d(e, t) : new qd(e, t);
        }
        function cr(e) {
          var t;
          return ((t = e.symbol) == null ? void 0 : t.startsWith("_")) ?? (e.operator === "Wildcard" || e.operator === "WildcardSequence" || e.operator === "WildcardOptionalSequence");
        }
        function fr(e) {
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
        var Vu = class ca extends We {
          constructor(i, r, n) {
            super(i, n == null ? void 0 : n.metadata);
            b(this, "_tensor");
            b(this, "_expression");
            this.input = r, this.options = n;
            let a = Pd(i, "List", r.ops, r.shape, r.dtype);
            if (!a) throw new Error("Invalid tensor");
            this._tensor = Pt(i, a);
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
            return or("BoxedTensor");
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
            return new Y(this.isValid ? ce("list<number>") : "error");
          }
          get json() {
            return this.structural.json;
          }
          isEqual(i) {
            return this === i ? !0 : i instanceof ca ? this.tensor.equals(i.tensor) : this.structural.isEqual(i);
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
                yield new ca(a.engine, { ops: o.expression.ops, shape: o.shape, dtype: o.dtype });
              }
            })(this);
          }
          at(i) {
            let r = this.tensor.slice(i);
            if (r.rank === 0) return this.engine.box(r.data[0]);
            if (r.rank === 1) return this.engine.box(r.data[0]);
            if (r.rank > 1) return new ca(this.engine, { ops: r.expression.ops, shape: r.shape, dtype: r.dtype });
          }
          match(i, r) {
            return sr(i) || (i = this.engine.box(i, { canonical: !1 })), cr(i) ? { [fr(i)]: this } : this.structural.match(i, r);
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
        function Lt(e) {
          return e instanceof Vu;
        }
        function Dd(e, t) {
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
            for (let h of s) h.operator === e && u++;
            let f = l - u;
            if (u > 0 && f > 0) {
              n = !1;
              return;
            }
            if (u === l) {
              for (let h of s) if (a(h.ops, o + 1), !n) return;
            } else for (let h of s) i = Ou(i, Ed(h));
          };
          return a(t), n ? { shape: r, dtype: i } : void 0;
        }
        function Pd(e, t, i, r, n) {
          let a = !0, s = [], o = Fu(e, "expression"), l = o.cast.bind(o), u = (f, h = 0) => {
            if (f.length !== 0) {
              if (r[h] === void 0) r[h] = f.length;
              else if (r[h] !== f.length) {
                a = !1;
                return;
              }
              for (let m of f) {
                if (!a) return;
                if (m.operator === t) u(m.ops, h + 1);
                else {
                  let x = l(m, n);
                  if (x === void 0) {
                    a = !1;
                    return;
                  }
                  s.push(x);
                }
              }
            }
          };
          if (u(i), !!a) return { shape: r, rank: r.length, data: s, dtype: n };
        }
        var Ld = [{ Matrix: { complexity: 9e3, lazy: !0, signature: "(matrix, string?, string?) -> matrix", type: ([e]) => e.type, canonical: zd, evaluate: (e, t) => e[0].evaluate(t) }, Vector: { complexity: 9e3, lazy: !0, signature: "(number+) -> vector", type: (e) => ce(`vector<${e.length}>`, e[0].engine._typeResolver), canonical: (e, { engine: t }) => t._fn("Matrix", [t.function("List", e.map((i) => t.function("List", [i])))]) } }, { Shape: { complexity: 8200, signature: "(value) -> tuple", evaluate: ([e], { engine: t }) => t.tuple(...e.shape) }, Rank: { description: "The length of the shape of the expression. Note this is not the matrix rank (the number of linearly independent rows or columns in the matrix)", complexity: 8200, signature: "(value) -> number", sgn: () => "positive", evaluate: ([e], { engine: t }) => t.number(e.rank) }, Reshape: { complexity: 8200, signature: "(list<number>, tuple) -> value", type: ([e, t]) => {
          if (!e.type.matches("list")) return "nothing";
          let i = e.type.type;
          return F(i.elements, "number") ? ce(`list<number^${t.ops.map((r) => r.toString()).join("x")}>`) : "nothing";
        }, evaluate: (e, { engine: t }) => {
          var n;
          let i = e[0], r = ((n = e[1].ops) == null ? void 0 : n.map((a) => a.re)) ?? [];
          if (!Lt(i) && at(i) && (i = t.function("List", [...i.each()])), Lt(i)) return r.join("x") === i.shape.join("x") ? i : i.tensor.reshape(...r).expression;
        } }, Flatten: { complexity: 8200, signature: "(value) -> list", evaluate: (e, { engine: t }) => {
          let i = e[0];
          if (Lt(i)) return t.box(["List", ...i.tensor.flatten().map((r) => t.box(r))]);
          if (at(i)) return t.function("List", [...i.each()]);
        } }, Transpose: { complexity: 8200, signature: "(matrix|vector, axis1: integer?, axis2: integer?) -> matrix", evaluate: (e, { engine: t }) => {
          var a, s;
          let i = e[0], r = 1, n = 2;
          if (e.length === 3 && (r = e[1].re, n = e[2].re, r > 0 && n > 0), r !== n && (!Lt(i) && at(i) && (i = t.function("List", [...i.each()])), Lt(i))) return r === 1 && n === 2 ? (a = i.tensor.transpose()) == null ? void 0 : a.expression : (s = i.tensor.transpose(r, n)) == null ? void 0 : s.expression;
        } }, ConjugateTranspose: { complexity: 8200, signature: "(tensor, axis1: integer?, axis2: integer?) -> matrix", evaluate: (e) => {
          var n;
          let t = e[0], i = 1, r = 2;
          if (e.length === 3 && (i = e[1].re, r = e[2].re, i > 0 && r > 0), i !== r && Lt(t)) return (n = t.tensor.conjugateTranspose(i, r)) == null ? void 0 : n.expression;
        } }, Determinant: { complexity: 8200, signature: "(matrix) -> number", evaluate: (e) => {
          let t = e[0];
          if (Lt(t)) return t.tensor.determinant();
        } }, Inverse: { complexity: 8200, signature: "(matrix) -> matrix", type: ([e]) => e.type, evaluate: ([e]) => {
          var t;
          if (Lt(e)) return (t = e.tensor.inverse()) == null ? void 0 : t.expression;
        } }, PseudoInverse: { complexity: 8200, signature: "(matrix) -> matrix", evaluate: ([e]) => {
          var t;
          if (Lt(e)) return (t = e.tensor.pseudoInverse()) == null ? void 0 : t.expression;
        } }, AdjugateMatrix: { complexity: 8200, signature: "(matrix) -> matrix", evaluate: (e) => {
          var i;
          let t = e[0];
          if (Lt(t)) return (i = t.tensor.adjugateMatrix()) == null ? void 0 : i.expression;
        } }, Trace: { complexity: 8200, signature: "(matrix) -> number", evaluate: (e) => {
          let t = e[0];
          if (Lt(t)) return t.tensor.trace();
        } } }];
        function zd(e, { engine: t }) {
          var s, o;
          let i = "Matrix";
          if (e.length === 0) return t._fn(i, []);
          let r = e[0].operator === "Vector" ? e[0].canonical.ops[0] : e[0].canonical, n = (s = e[1]) == null ? void 0 : s.canonical, a = (o = e[2]) == null ? void 0 : o.canonical;
          return e.length > 3 ? t._fn(i, ci(t, e, 3)) : a ? t._fn(i, [r, n, a]) : n ? t._fn(i, [r, n]) : t._fn(i, [r]);
        }
        var Fd = { True: { wikidata: "Q16751793", type: "boolean", isConstant: !0 }, False: { wikidata: "Q5432619", type: "boolean", isConstant: !0 }, And: { wikidata: "Q191081", broadcastable: !0, associative: !0, commutative: !0, idempotent: !0, complexity: 1e4, signature: "(boolean+) -> boolean", evaluate: Bu }, Or: { wikidata: "Q1651704", broadcastable: !0, associative: !0, commutative: !0, idempotent: !0, complexity: 1e4, signature: "(boolean+) -> boolean", evaluate: Zu }, Not: { wikidata: "Q190558", broadcastable: !0, involution: !0, complexity: 10100, signature: "(boolean) -> boolean", evaluate: Gu }, Equivalent: { wikidata: "Q220433", broadcastable: !0, complexity: 10200, signature: "(boolean, boolean) -> boolean", canonical: (e, { engine: t }) => {
          let i = e[0].symbol, r = e[1].symbol;
          return i === "True" && r === "True" || i === "False" && r === "False" ? t.True : i === "True" && r === "False" || i === "False" && r === "True" ? t.False : t._fn("Equivalent", e);
        }, evaluate: ju }, Implies: { wikidata: "Q7881229", broadcastable: !0, complexity: 10200, signature: "(boolean, boolean) -> boolean", evaluate: Uu }, Exists: { signature: "function", lazy: !0 }, NotExists: { signature: "function", lazy: !0 }, ExistsUnique: { signature: "function", lazy: !0 }, ForAll: { signature: "function", lazy: !0 }, NotForAll: { signature: "function", lazy: !0 }, KroneckerDelta: { description: "Return 1 if the arguments are equal, 0 otherwise", signature: "(value+) -> integer", evaluate: (e, { engine: t }) => {
          if (e.length === 1) return e[0].symbol === "True" ? t.One : t.Zero;
          if (e.length === 2) return e[0].isEqual(e[1]) ? t.One : t.Zero;
          for (let i = 1; i < e.length; i++) if (!e[i].isEqual(e[0])) return t.Zero;
          return t.One;
        } }, Boole: { description: "Return 1 if the argument is true, 0 otherwise. Also known as the Iverson bracket", signature: "(boolean) -> integer", evaluate: (e, { engine: t }) => e[0].symbol === "True" ? t.One : t.Zero } };
        function Bu(e, { engine: t }) {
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
        function Zu(e, { engine: t }) {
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
        function Gu(e, { engine: t }) {
          var r;
          let i = (r = e[0]) == null ? void 0 : r.symbol;
          if (i === "True") return t.False;
          if (i === "False") return t.True;
        }
        function ju(e, { engine: t }) {
          let i = e[0].symbol, r = e[1].symbol;
          if (i === "True" && r === "True" || i === "False" && r === "False") return t.True;
          if (i === "True" && r === "False" || i === "False" && r === "True") return t.False;
        }
        function Uu(e, { engine: t }) {
          let i = e[0].symbol, r = e[1].symbol;
          if (i === "True" && r === "True" || i === "False" && r === "False" || i === "False" && r === "True") return t.True;
          if (i === "True" && r === "False") return t.False;
        }
        function Rd(e) {
          var i, r;
          let t = (r = (i = { And: Bu, Or: Zu, Not: Gu, Equivalent: ju, Implies: Uu })[e.operator]) == null ? void 0 : r.call(i, e.engine, e.ops);
          if (t) return { value: t, because: "logic" };
        }
        var Od = [{ Totient: { wikidata: "Q190026", description: "Euler’s totient function φ(n): count of positive integers ≤ n that are coprime to n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1) return;
          let r = 1n;
          for (let n = 2n; n < i; n++) Ir(n, i) === 1n && r++;
          return t.number(r);
        } }, Sigma0: { description: "Number of positive divisors of n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1) return;
          let r = 0;
          for (let n = 1n; n <= i; n++) i % n === 0n && r++;
          return t.number(r);
        } }, Sigma1: { description: "Sum of positive divisors of n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1) return;
          let r = t.bignum(0);
          for (let n = 1n; n <= i; n++) i % n === 0n && (r = r.add(t.bignum(n)));
          return t.number(r);
        } }, SigmaMinus1: { description: "Sum of reciprocals of positive divisors of n.", signature: "(integer) -> number", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1) return;
          let r = t.bignum(0);
          for (let n = 1n; n <= i; n++) i % n === 0n && (r = r.add(t.bignum(1).div(t.bignum(n))));
          return t.number(r);
        } }, IsPerfect: { wikidata: "Q170043", description: 'Returns "True" if n is a perfect number, a positive integer which equals the sum of all its divisors.', signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1) return;
          let r = 0n;
          for (let n = 1n; n < i; n++) i % n === 0n && (r += n);
          return t.symbol(r === i ? "True" : "False");
        } }, Eulerian: { description: "Eulerian number A(n, m): number of permutations of {1..n} with exactly m ascents.", signature: "(integer, integer) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = je(e), n = je(t);
          if (r === null || n === null || r < 0n || n < 0n || n >= r) return;
          let a = (s, o) => o === 0n ? 1n : o >= s ? 0n : (o + 1n) * a(s - 1n, o) + (s - o) * a(s - 1n, o - 1n);
          return i.number(a(r, n));
        } }, Stirling: { description: "Stirling number of the second kind S(n, m): ways to partition n elements into m non-empty subsets.", signature: "(integer, integer) -> integer", evaluate: ([e, t], { engine: i }) => {
          let r = je(e), n = je(t);
          if (r === null || n === null || r < 0n || n < 0n || n > r) return;
          let a = (s, o) => s === 0n && o === 0n ? 1n : s === 0n || o === 0n ? 0n : a(s - 1n, o - 1n) + o * a(s - 1n, o);
          return i.number(a(r, n));
        } }, NPartition: { description: "Number of integer partitions of n.", signature: "(integer) -> integer", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 0n) return;
          let r = /* @__PURE__ */ new Map(), n = (a) => {
            if (a === 0n) return 1n;
            if (a < 0n) return 0n;
            if (r.has(a)) return r.get(a);
            let s = 0n;
            for (let o = 1n; ; o++) {
              let l = o * (3n * o - 1n) / 2n, u = o * (3n * o + 1n) / 2n;
              if (l > a && u > a) break;
              let f = o % 2n === 0n ? -1n : 1n;
              s += f * (n(a - l) + n(a - u));
            }
            return r.set(a, s), s;
          };
          return t.number(n(i));
        } }, IsTriangular: { description: "True if n is a triangular number.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1n) return t.False;
          let r = 8n * i + 1n, n = BigInt(rn.sqrt(t.bignum(r)).toFixed(0));
          return t.symbol(n * n === r && (n - 1n) % 2n === 0n ? "True" : "False");
        } }, IsSquare: { description: "True if n is a perfect square.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 0n) return t.False;
          let r = BigInt(rn.sqrt(t.bignum(i)).toFixed(0));
          return t.symbol(r * r === i ? "True" : "False");
        } }, IsOctahedral: { description: "True if n is an octahedral number.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1n) return t.False;
          let r = 3n * i + 1n, n = BigInt(rn.sqrt(t.bignum(r)).toFixed(0));
          return t.symbol(n * n === r ? "True" : "False");
        } }, IsCenteredSquare: { description: "True if n is a centered square number.", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1n || (i - 1n) % 4n !== 0n) return t.False;
          let r = (i - 1n) / 4n, n = BigInt(rn.sqrt(t.bignum(r)).toFixed(0));
          return t.symbol(n * n * 4n + 1n === i ? "True" : "False");
        } }, IsHappy: { wikidata: "Q44535", description: "True if n is a happy number, a number which eventually reaches 1 when the number is replaced by the sum of the square of each digit", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = /* @__PURE__ */ new Set(), r = je(e);
          if (r === null) return t.False;
          for (; !i.has(r); ) {
            if (r === 1n) return t.True;
            i.add(r), r = Vd(r);
          }
          return t.False;
        } }, IsAbundant: { description: "True if n is an abundant number (sum of divisors > 2n).", signature: "(integer) -> boolean", evaluate: ([e], { engine: t }) => {
          let i = je(e);
          if (i === null || i < 1n) return t.False;
          let r = 1n;
          for (let n = 2n; n * n <= i; n++) if (i % n === 0n) {
            r += n;
            let a = i / n;
            a !== n && (r += a);
          }
          return t.symbol(r > i ? "True" : "False");
        } } }];
        function Vd(e) {
          return e.toString().split("").map((t) => BigInt(t)).reduce((t, i) => t + i * i, 0n);
        }
        function Qn(e) {
          let t = e.engine, i = e.operator;
          if (Di(i)) return t.function(i, e.ops.map(Qn));
          if (i === "Divide") return e.ops[0].div(e.ops[1]);
          if (i === "Negate") return Qn(e.ops[0]).neg();
          if (i === "Add") {
            let [r, n] = e.ops.reduce((a, s) => (s.operator === "Divide" ? (a[0].push(s.ops[0]), a[1].push(s.ops[1])) : a[0].push(s), a), [[], []]);
            return Ue(...r).div(Ue(...n));
          }
          return e;
        }
        function jr(e) {
          let t = e.operator;
          if (Di(t)) {
            let i = ui.from(e.op1), r = ui.from(e.op2), [n, a] = Hm(i, r), s = n.sgn() === -1;
            return n.isOne || (i.div(n), r.div(n)), a.is(1) || (a.isPositive ? (i.div(a), r.div(a)) : a.isNegative && (i.div(a.neg()), r.div(a.neg()), s = !s)), s && ([i, r] = [r, i]), e.engine.function(t, [i.asExpression(), r.asExpression()]);
          }
          if (t === "Negate") return jr(e.ops[0]).neg();
          if (t === "Add") {
            let i = e.engine, r, n = [];
            for (let s of e.ops) {
              let [o, l] = s.toNumericValue();
              r = r ? r.gcd(o) : o, o.isZero || n.push({ coeff: o, term: l });
            }
            if (!r || r.isOne) return e;
            let a = n.map(({ coeff: s, term: o }) => bt(o, i.box(s.div(r))));
            return bt(i.number(r), Ue(...a));
          }
          return ui.from(Qn(e)).asExpression();
        }
        function Ts(e, t, i, r) {
          let n = e.engine;
          return e.operator === i ? n.box([r, ...e.ops.map((a) => Ts(a, t, i, r))]) : t.operator === i ? n.box([r, ...t.ops.map((a) => Ts(e, a, i, r))]) : n.box([r, e, t]);
        }
        function Bd(e, t = "Add", i = "Multiply") {
          if (e.operator !== i) return e;
          let r = e.ops;
          return !r || r.length < 2 ? e : e.engine.box([t, r.slice(1).reduce((n, a) => Ts(n, a, t, i), r[0])]);
        }
        var Zd = [{ Expand: { description: "Expand out products and positive integer powers", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => Wt(e.canonical) ?? e.canonical }, ExpandAll: { description: "Recursively expand out products and positive integer powers", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => fs(e.canonical) ?? e.canonical }, Factor: { description: "Factors an algebraic expression into a product of irreducible factors", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => jr(e.canonical) ?? e.canonical }, Together: { description: "Combine rational expressions into a single fraction", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => Qn(e.canonical) }, Distribute: { description: "Distribute multiplication over addition", lazy: !0, signature: "(value)-> value", evaluate: ([e]) => e && Bd(e.canonical) } }], Gd = { Congruent: { description: "Indicate that two expressions are congruent modulo a number", complexity: 11e3, signature: "(number, number, modulo: integer) -> boolean", evaluate: (e, { engine: t }) => {
          if (e.length < 3) return;
          let [i, r, n] = e, a = i.value, s = r.value, o = n.value;
          if (typeof a == "number" && typeof s == "number" && typeof o == "number") return a % o === s % o ? t.True : t.False;
        } }, IsSame: { description: "Compare two expressions for structural equality", lazy: !0, signature: "(any, any) -> boolean", evaluate: (e, { engine: t }) => {
          if (e.length !== 2) return;
          let [i, r] = e;
          return i.isSame(r) ? t.True : t.False;
        } }, Equal: { complexity: 11e3, signature: "(any, any) -> boolean", lazy: !0, canonical: (e, { engine: t }) => Ae(t, "Equal", e), eq: (e, t) => e.operator !== t.operator ? !1 : e.op1.sub(e.op2).N().isEqual(t.op1.sub(t.op2).N()), evaluate: (e, { engine: t }) => {
          if (e.length < 2) return t.True;
          let i;
          for (let r of e) if (!i) i = r;
          else if (vl(i, r) !== !0) return t.False;
          return t.True;
        } }, NotEqual: { wikidata: "Q28113351", complexity: 11e3, signature: "(any, any) -> boolean", canonical: (e, { engine: t }) => Ae(t, "NotEqual", e), eq: (e, t) => e.operator !== t.operator ? !1 : !!(e.op1.isEqual(t.op1) && e.op2.isEqual(t.op2) || e.op1.isEqual(t.op2) && e.op2.isEqual(t.op1)), evaluate: (e, { engine: t }) => {
          if (e.length < 2) return t.False;
          let i;
          for (let r of e) if (!i) i = r;
          else if (i.isEqual(r) === !0) return t.False;
          return t.True;
        } }, Less: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "Less", e), eq: (e, t) => Wu(e, t, "Greater"), evaluate: (e, { engine: t }) => {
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
        } }, NotLess: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "Less", e)]) }, Greater: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "Less", [...e].reverse()) }, NotGreater: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [t._fn("Greater", e)]) }, LessEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "LessEqual", e), eq: (e, t) => Wu(e, t, "LessGreater"), evaluate: (e, { engine: t }) => {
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
        } }, NotLessNotEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "LessEqual", e)]) }, GreaterEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "LessEqual", [...e].reverse()) }, NotGreaterNotEqual: { complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "GreaterEqual", e)]) }, TildeFullEqual: { description: "Indicate isomorphism, congruence and homotopic equivalence", signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "TildeFullEqual", e) }, NotTildeFullEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "TildeFullEqual", e)]) }, TildeEqual: { description: "Approximately or asymptotically equal", complexity: 11e3, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "TildeEqual", e) }, NotTildeEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "TildeEqual", e)]) }, Approx: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "Approx", e) }, NotApprox: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "Approx", e)]) }, ApproxEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "ApproxEqual", e) }, NotApproxEqual: { complexity: 11100, canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "ApproxEqual", e)]) }, ApproxNotEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "ApproxNotEqual", e) }, NotApproxNotEqual: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "ApproxNotEqual", e)]) }, Precedes: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "Precedes", e) }, NotPrecedes: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "Precedes", e)]) }, Succeeds: { signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => Ae(t, "Succeeds", e) }, NotSucceeds: { complexity: 11100, signature: "(any, any+) -> boolean", canonical: (e, { engine: t }) => t._fn("Not", [Ae(t, "Succeeds", e)]) } };
        function Ae(e, t, i) {
          i = Ze(i, t);
          let r = [], n = [];
          for (let a of i) Di(a.operator) ? (r.push(a), n.push(a.ops[a.ops.length - 1])) : n.push(a);
          return r.length === 0 ? e._fn(t, n) : e._fn("And", [e._fn(t, n), ...r]);
        }
        function Wu(e, t, i) {
          return e.operator === t.operator ? e.nops !== t.nops ? !1 : e.ops.every((r, n) => r.isEqual(t.ops[n])) : t.operator === i ? e.nops !== t.nops ? !1 : e.ops.every((r, n) => r.isEqual(t.ops[t.nops - 1 - n])) : !1;
        }
        var jd = { EmptySet: { type: "set", isConstant: !0, wikidata: "Q226183", description: "The empty set, a set containing no elements.", eq: (e) => e.type.matches("set") && e.xsize === 0, collection: { iterator: () => ({ next: () => ({ value: void 0, done: !0 }) }), count: () => 0, isEmpty: () => !0, isFinite: () => !0, contains: () => !1, subsetOf: () => !0, eltsgn: () => {
        }, elttype: () => "never" } }, Numbers: { type: "set<number>", isConstant: !0, description: "The set of all numbers.", collection: { iterator: As, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("number"), subsetOf: (e, t, i) => t.operator === "Range" || t.operator === "Linspace" ? !0 : t.type.matches(Y.setNumber) && (!i || t.symbol !== "Numbers"), eltsgn: () => "unsigned", elttype: () => "number" } }, ComplexNumbers: { type: "set<finite_complex>", isConstant: !0, description: "The set of all finite complex numbers.", collection: { iterator: As, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("finite_complex"), subsetOf: (e, t, i) => t.operator === "Range" || t.operator === "Linspace" ? !0 : t.type.matches(Y.setComplex) && (!i || t.symbol !== "ComplexNumbers"), eltsgn: () => "unsigned", elttype: () => "finite_complex" } }, ExtendedComplexNumbers: { type: "set<complex>", isConstant: !0, description: "The set of all complex numbers, including infinities.", collection: { iterator: As, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("complex"), subsetOf: (e, t, i) => t.operator === "Range" || t.operator === "Linspace" ? !0 : t.type.matches(Y.setComplex) && (!i || t.symbol !== "ComplexNumbers"), eltsgn: () => "unsigned", elttype: () => "complex" } }, ImaginaryNumbers: { type: "set<imaginary>", isConstant: !0, description: "The set of all imaginary numbers.", collection: { iterator: Hd, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches(Y.setImaginary), subsetOf: (e, t, i) => t.type.matches(Y.setImaginary) && (!i || t.symbol !== "ImaginaryNumbers"), eltsgn: () => "unsigned", elttype: () => "imaginary" } }, RealNumbers: { type: "set<finite_real>", isConstant: !0, description: "The set of all finite real numbers.", collection: { iterator: (e) => Si(e), contains: (e, t) => t.type.matches("finite_real"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.type.matches(Y.setReal) && (!i || t.symbol !== "RealNumbers"), eltsgn: () => {
        }, elttype: () => "finite_real" } }, ExtendedRealNumbers: { type: "set<real>", isConstant: !0, description: "The set of all real numbers, including infinities.", collection: { iterator: (e) => Si(e), contains: (e, t) => t.type.matches("real"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.type.matches(Y.setReal) && (!i || t.symbol !== "ExtendedRealNumbers"), eltsgn: () => {
        }, elttype: () => "real" } }, Integers: { type: "set<finite_integer>", isConstant: !0, description: "The set of all finite integers.", collection: { iterator: Ju, contains: (e, t) => t.type.matches("finite_integer"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.operator === "Range" ? !0 : t.type.matches(Y.setFiniteInteger) && (!i || t.symbol !== "Integers"), eltsgn: () => {
        }, elttype: () => "finite_integer" } }, ExtendedIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all integers, including infinities.", collection: { iterator: Ju, contains: (e, t) => t.type.matches("integer"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.operator === "Range" ? !0 : t.type.matches(Y.setInteger) && (!i || t.symbol !== "ExtendedIntegers"), eltsgn: () => {
        }, elttype: () => "integer" } }, RationalNumbers: { type: "set<finite_rational>", isConstant: !0, description: "The set of all finite rational numbers.", collection: { iterator: (e) => Si(e), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, contains: (e, t) => t.type.matches("finite_rational"), subsetOf: (e, t, i) => t.type.matches(Y.setRational) && (!i || t.symbol !== "RationalNumbers"), eltsgn: () => {
        }, elttype: () => "finite_rational" } }, ExtendedRationalNumbers: { type: "set<rational>", isConstant: !0, description: "The set of all rational numbers, including infinities.", collection: { iterator: (e) => Si(e), contains: (e, t) => t.type.matches("rational"), count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => t.type.matches(Y.setRational) && (!i || t.symbol !== "ExtendedRationalNumbers"), eltsgn: () => {
        }, elttype: () => "rational" } }, NegativeNumbers: { type: "set<real>", isConstant: !0, description: "The set of all negative real numbers.", collection: { iterator: (e) => Si(e, { sign: "-", includeZero: !1 }), count: () => 1 / 0, contains: (e, t) => t.type.matches("real") && t.isNegative === !0, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s < 0 && o < 0;
          }
          return t.type.matches(Y.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "negative" && (!i || t.symbol !== "NegativeNumbers");
        }, eltsgn: () => "negative", elttype: () => "real" } }, NonPositiveNumbers: { type: "set<real>", isConstant: !0, description: "The set of all non-positive real numbers.", collection: { iterator: (e) => Si(e, { sign: "-", includeZero: !0 }), contains: (e, t) => t.type.matches("real") && t.isNonPositive === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s >= 0 && o >= 0;
          }
          return t.type.matches(Y.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-positive" && (!i || t.symbol !== "NonPositiveNumbers");
        }, eltsgn: () => "non-positive", elttype: () => "real" } }, NonNegativeNumbers: { type: "set<real>", isConstant: !0, description: "The set of all non-negative real numbers.", collection: { iterator: (e) => Si(e, { sign: "+", includeZero: !0 }), contains: (e, t) => t.type.matches("real") && t.isNonNegative === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s <= 0 && o <= 0;
          }
          return t.type.matches(Y.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-negative" && (!i || t.symbol !== "NonNegativeNumbers");
        }, eltsgn: () => "non-negative", elttype: () => "real" } }, PositiveNumbers: { type: "set<real>", isConstant: !0, description: "The set of all positive real numbers.", collection: { iterator: (e) => Si(e, { sign: "+", includeZero: !1 }), contains: (e, t) => t.type.matches("real") && t.isPositive === !0, count: () => 1 / 0, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range" || t.operator === "Linspace") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s > 0 && o > 0;
          }
          return t.type.matches(Y.setReal) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "positive" && (!i || t.symbol !== "PositiveNumbers");
        }, eltsgn: () => "positive", elttype: () => "real" } }, NegativeIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all negative integers.", collection: { iterator: (e) => Yn(e.engine, -1, -1), contains: (e, t) => t.type.matches("integer") && t.isNegative === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s < 0 && o < 0;
          }
          return t.type.matches(Y.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "negative" && (!i || t.symbol !== "NegativeIntegers");
        }, eltsgn: () => "negative", elttype: () => "integer" } }, NonPositiveIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all non-positive integers.", collection: { iterator: (e) => Yn(e.engine, 0, -1), contains: (e, t) => t.type.matches("integer") && t.isNonPositive === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s <= 0 && o <= 0;
          }
          return t.type.matches(Y.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-positive" && (!i || t.symbol !== "NonPositiveIntegers");
        }, eltsgn: () => "non-positive", elttype: () => "integer" } }, NonNegativeIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all non-negative integers.", collection: { iterator: (e) => Yn(e.engine, 0, 1), contains: (e, t) => t.type.matches("integer") && t.isNonNegative === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s > 0 && o > 0;
          }
          return t.type.matches(Y.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "non-negative" && (!i || t.symbol !== "NonNegativeIntegers");
        }, eltsgn: () => "non-negative", elttype: () => "integer" } }, PositiveIntegers: { type: "set<integer>", isConstant: !0, description: "The set of all positive integers.", collection: { iterator: (e) => Yn(e.engine, 1, 1), contains: (e, t) => t.type.matches("integer") && t.isPositive === !0, count: () => 1 / 0, isEmpty: () => !1, isFinite: () => !1, subsetOf: (e, t, i) => {
          var r, n, a;
          if (t.operator === "Range") {
            let s = t.ops[0].re, o = t.ops[1].re;
            return s > 0 && o > 0;
          }
          return t.type.matches(Y.setInteger) && ((a = (n = (r = t.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.eltsgn) == null ? void 0 : a.call(n, t)) === "positive" && (!i || t.symbol !== "PositiveIntegers");
        }, eltsgn: () => "positive", elttype: () => "integer" } }, Element: { complexity: 11200, signature: "(value, collection) -> boolean", description: "Test whether a value is an element of a collection.", evaluate: ([e, t], { engine: i }) => {
          let r = t.xcontains(e);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, NotElement: { complexity: 11200, signature: "(value, collection) -> boolean", description: "Test whether a value is not an element of a collection.", evaluate: ([e, t], { engine: i }) => {
          let r = t.xcontains(e);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, Subset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a strict subset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(e, t);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, SubsetEqual: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a subset (possibly equal) of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(e, t, !1);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, NotSubset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is not a strict subset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(e, t);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, Superset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a strict superset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(t, e);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, SupersetEqual: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is a superset (possibly equal) of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(t, e, !0);
          if (r === !0) return i.True;
          if (r === !1) return i.False;
        } }, NotSuperset: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is not a strict superset of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(t, e);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, NotSupersetEqual: { complexity: 11200, signature: "(lhs:collection, rhs: collection) -> boolean", description: "Test whether the first collection is not a superset (possibly equal) of the second.", evaluate: ([e, t], { engine: i }) => {
          let r = Oi(t, e, !0);
          if (r === !0) return i.False;
          if (r === !1) return i.True;
        } }, Complement: { wikidata: "Q242767", signature: "(set+) -> set", description: "Return the elements of the first set that are not in any of the subsequent sets.", collection: { contains: (e, t) => {
          let [i, ...r] = e.ops;
          return (i.xcontains(t) ?? !1) && r.every((n) => !n.xcontains(t));
        }, count: (e) => Xn(e, (t) => e.ops.slice(1).every((i) => !i.xcontains(t))), iterator: Yd } }, Intersection: { wikidata: "Q185837", signature: "(set+) -> set", description: "Return the intersection of two or more sets.", canonical: (e, { engine: t }) => e.length === 0 || e.length === 1 ? t.symbol("EmptySet") : (e = jn(t, Ze(e, "Intersection"), ce("(set+) -> set")) ?? e, t._fn("Intersection", e)), evaluate: Wd, collection: { contains: ig, count: (e) => Xn(e, (t) => e.ops.slice(1).every((i) => i.xcontains(t))), iterator: Xd } }, Union: { wikidata: "Q185359", signature: "(collection+) -> set", description: "Return the union of two or more collections as a set.", canonical: (e, { engine: t }) => e.length === 0 ? t.symbol("EmptySet") : (e = jn(t, Ze(e, "Union"), ce("(collection+) -> set")) ?? e, t._fn("Union", e)), evaluate: Ud, collection: { contains: (e, t) => e.ops.some((i) => i.xcontains(t)), count: (e) => tg(e, (t, i) => i.every((r) => !r.xcontains(t))), isEmpty: (e) => e.ops.every((t) => t.isEmptyCollection), isFinite: (e) => e.ops.every((t) => t.isFiniteCollection), iterator: Kd } }, SetMinus: { wikidata: "Q18192442", signature: "(set, value*) -> set", description: "Return the set difference between the first set and subsequent values.", evaluate: Jd, collection: { contains: (e, t) => {
          let [i, ...r] = e.ops;
          return (i.xcontains(t) ?? !1) && !r.some((n) => n.isSame(t));
        }, count: (e) => Xn(e, (t) => {
          let [i, ...r] = e.ops;
          return !r.some((n) => n.isSame(t));
        }), iterator: Qd } }, SymmetricDifference: { wikidata: "Q1147242", signature: "(set, set) -> set", description: "Return the symmetric difference of two sets (elements in either set but not both).", collection: { contains: (e, t) => {
          let [i, r] = e.ops, n = i.xcontains(t) ?? !1, a = r.xcontains(t) ?? !1;
          return n && !a || !n && a;
        }, count: (e) => Xn(e, (t) => {
          let [i, r] = e.ops, n = i.xcontains(t) ?? !1, a = r.xcontains(t) ?? !1;
          return n && !a || !n && a;
        }), iterator: eg } } };
        function Oi(e, t, i = !0) {
          var r, n, a;
          return !e.isCollection || !t.isCollection ? !1 : !!((a = (n = (r = e.baseDefinition) == null ? void 0 : r.collection) == null ? void 0 : n.subsetOf) != null && a.call(n, e, t, i));
        }
        function Ud(e, { engine: t }) {
          let i = e.map((n) => n.isCollection ? n : t.function("Set", [n]));
          if (i.reduce((n, a) => n + (a.xsize ?? 0), 0) > zh) return t._fn("Union", i);
          let r = [];
          for (let n of i) for (let a of n.each()) r.every((s) => !s.isSame(a)) && r.push(a);
          return r.length === 0 ? t.symbol("EmptySet") : t._fn("Set", r);
        }
        function Wd(e, { engine: t }) {
          let i = [...e[0].ops ?? []];
          for (let r of e.slice(1)) at(r) ? i = i.filter((n) => [...r.each()].some((a) => n.isSame(a))) : i = i.filter((n) => n.isSame(r));
          return i.length === 0 ? t.symbol("EmptySet") : t._fn("Set", i);
        }
        function Jd(e, { engine: t }) {
          return t.symbol("EmptySet");
        }
        function Hd(e) {
          let t = Po();
          return { next: () => {
            let { value: i, done: r } = t.next();
            if (r) return { value: void 0, done: !0 };
            let [n, a] = i;
            return { value: e.engine.number({ re: 0, im: n / a }), done: !1 };
          } };
        }
        function As(e) {
          let t = Ip();
          return { next: () => {
            let { value: i, done: r } = t.next();
            if (r) return { value: void 0, done: !0 };
            let [n, a] = i;
            return { value: e.engine.number({ re: n, im: a }), done: !1 };
          } };
        }
        function* Si(e, t) {
          let i = (t == null ? void 0 : t.sign) ?? "+-", r = (t == null ? void 0 : t.includeZero) ?? !0, n = i === "+-" ? Po() : Mp();
          r || n.next();
          for (let a of n) if (i === "+-") yield e.engine.number(a);
          else {
            let s = i === "-" ? -1 : 1, [o, l] = a;
            yield e.engine.number([s * o, l]);
          }
        }
        function* Ju(e) {
          for (let t of $p()) yield e.engine.number(t);
        }
        function* Yn(e, t, i) {
          let r = t;
          for (; ; ) yield e.number(r), r += i;
        }
        function* Kd(e) {
          let t = [];
          for (let i of e.ops) {
            for (let r of i.each()) t.every((n) => !n.xcontains(r)) && (yield r);
            t.push(i);
          }
        }
        function* Qd(e) {
          let [t, ...i] = e.ops;
          for (let r of t.each()) i.some((n) => n.isSame(r)) || (yield r);
        }
        function* Yd(e) {
          let [t, ...i] = e.ops;
          for (let r of t.each()) i.every((n) => !n.xcontains(r)) && (yield r);
        }
        function* Xd(e) {
          for (let t of e.ops[0].each()) e.ops.slice(1).every((i) => i.xcontains(t)) && (yield t);
        }
        function* eg(e) {
          let [t, i] = e.ops;
          for (let r of t.each()) (i.xcontains(r) ?? !1) || (yield r);
          for (let r of i.each()) (t.xcontains(r) ?? !1) || (yield r);
        }
        function Xn(e, t) {
          if (e.ops.some((r) => r.xsize === 1 / 0)) return 1 / 0;
          let i = 0;
          for (let r of e.ops[0].each()) t(r) && (i += 1);
          return i;
        }
        function tg(e, t) {
          if (e.ops.some((n) => n.xsize === 1 / 0)) return 1 / 0;
          let i = [], r = 0;
          for (let n of e.ops) {
            for (let a of n.each()) t(a, i) && (r += 1);
            i.push(n);
          }
          return r;
        }
        function ig(e, t) {
          return e.ops.every((i) => i.xcontains(t) ?? !1);
        }
        var rg = [{ Erf: { complexity: 7500, signature: "(number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (Number.isFinite(i)) return t.number(Ol(i));
        } }, Erfc: { complexity: 7500, signature: "(number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (Number.isFinite(i)) return t.number(1 - Ol(i));
        } }, ErfInv: { complexity: 7500, signature: "(number) -> number", evaluate: (e, { engine: t }) => {
          let i = e[0].re;
          if (Number.isFinite(i)) return t.number(dm(i));
        } } }, { Mean: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", description: "The most frequently occurring value in the collection.", evaluate: (e, { engine: t }) => t.number(Ke(t) ? gm(t.bignum.bind(t), Ft(e)) : Ha(zt(e))) }, Median: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", description: "The most frequently occurring value in the collection.", examples: ["Mode([1, 2, 2, 3])  // Returns 2"], evaluate: (e, { engine: t }) => t.number(Ke(t) ? ir(Ft(e)) : _i(zt(e))) }, Variance: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? Zl(t.bignum.bind(t), Ft(e)) : Pr(zt(e))) }, PopulationVariance: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? Gl(t.bignum.bind(t), Ft(e)) : Lr(zt(e))) }, StandardDeviation: { complexity: 1200, broadcastable: !1, description: "Sample Standard Deviation of a collection of numbers.", signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? Zl(t.bignum.bind(t), Ft(e)).sqrt() : Math.sqrt(Pr(zt(e)))) }, PopulationStandardDeviation: { complexity: 1200, broadcastable: !1, description: "Population Standard Deviation of a collection of numbers.", signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? Gl(t.bignum.bind(t), Ft(e)).sqrt() : Math.sqrt(Lr(zt(e)))) }, Kurtosis: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? ym(t.bignum.bind(t), Ft(e)) : Ka(zt(e))) }, Skewness: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? vm(t.bignum.bind(t), Ft(e)) : Qa(zt(e))) }, Mode: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? bm(t.bignum.bind(t), Ft(e)) : Ya(zt(e))) }, Quartiles: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> tuple<mid:number, lower:number, upper:number>", examples: ["Quartiles([1, 2, 3, 4, 5])  // Returns (3, 2, 4)"], evaluate: (e, { engine: t }) => {
          let [i, r, n] = (Ke(t) ? xm(Ft(e)) : Xa(zt(e))).map((a) => t.number(a));
          return t.tuple(i, r, n);
        } }, InterquartileRange: { complexity: 1200, broadcastable: !1, signature: "((collection|number)+) -> number", evaluate: (e, { engine: t }) => t.number(Ke(t) ? Nm(Ft(e)) : es(zt(e))) }, Histogram: { description: "Compute a histogram of the values in a collection. Returns a list of (bin start, count) tuples.", complexity: 8200, signature: "(collection, integer | list<number>) -> list<tuple<number, integer>>", examples: ["Histogram([1, 2, 2, 3], 3)  // Returns [(1,1), (1.6667,2), (2.3333,1)]"], evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = Array.from(e.each()).map((l) => l.re).filter(Number.isFinite);
          if (r.length === 0) return;
          let n = Math.min(...r), a = Math.max(...r), s;
          if ((t == null ? void 0 : t.operator) === "List") s = t.ops.map((l) => l.re);
          else {
            let l = ue(t);
            if (l === null || l <= 0) return;
            let u = (a - n) / l;
            s = Array.from({ length: l + 1 }, (f, h) => n + h * u);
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
            let l = ue(t);
            if (l === null || l <= 0) return;
            let u = (a - n) / l;
            s = Array.from({ length: l + 1 }, (f, h) => n + h * u);
          }
          let o = Array(s.length - 1).fill(0);
          for (let l of r) for (let u = 0; u < s.length - 1; u++) if (l >= s[u] && l < s[u + 1]) {
            o[u]++;
            break;
          }
          return i.function("List", o.map((l) => i.number(l)));
        } }, SlidingWindow: { description: "Return overlapping sliding windows of fixed size over the collection.", complexity: 8200, signature: "(collection, integer, integer?) -> list<list>", examples: ["SlidingWindow([1, 2, 3, 4], 2)  // Returns [[1,2], [2,3], [3,4]]"], evaluate: ([e, t, i], { engine: r }) => {
          if (!e.isFiniteCollection) return;
          let n = ue(t), a = i ? ue(i) : 1;
          if (n === null || n <= 0 || a === null || a <= 0) return;
          let s = Array.from(e.each()), o = [];
          for (let l = 0; l <= s.length - n; l += a) o.push(r.function("List", s.slice(l, l + n)));
          return r.function("List", o);
        } } }, { Sample: { description: "Return a random sample of k elements from the collection, without replacement.", complexity: 8200, signature: "(collection, integer) -> list", evaluate: ([e, t], { engine: i }) => {
          if (!e.isFiniteCollection) return;
          let r = ue(t);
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
        function* Hu(e) {
          for (let t of e) t.isFiniteCollection ? yield* t.each() : yield t;
        }
        function* zt(e) {
          for (let t of Hu(e)) yield t.re;
        }
        function* Ft(e) {
          for (let t of Hu(e)) yield t.bignumRe ?? t.engine.bignum(t.re);
        }
        var ng = { Sin: [[1, "Sin"], [1, "Cos"], [-1, "Sin"], [-1, "Cos"]], Cos: [[1, "Cos"], [-1, "Sin"], [-1, "Cos"], [1, "Sin"]], Sec: [[1, "Sec"], [-1, "Csc"], [-1, "Sec"], [1, "Csc"]], Csc: [[1, "Csc"], [1, "Sec"], [-1, "Csc"], [-1, "Sec"]], Tan: [[1, "Tan"], [-1, "Cot"], [1, "Tan"], [-1, "Cot"]], Cot: [[1, "Cot"], [-1, "Tan"], [1, "Cot"], [-1, "Tan"]] }, Ti = ["Sqrt", 2], pr = ["Sqrt", 3], hr = ["Sqrt", 5], ea = ["Sqrt", 6], ag = [[[0, 1], { Sin: 0, Cos: 1, Tan: 0, Cot: "ComplexInfinity", Sec: 1, Csc: "ComplexInfinity" }], [[1, 12], { Sin: ["Divide", ["Subtract", ea, Ti], 4], Cos: ["Divide", ["Add", ea, Ti], 4], Tan: ["Subtract", 2, pr], Cot: ["Add", 2, pr], Sec: ["Subtract", ea, Ti], Csc: ["Add", ea, Ti] }], [[1, 10], { Sin: ["Divide", ["Subtract", hr, 1], 4], Cos: ["Divide", ["Sqrt", ["Add", 10, ["Multiply", 2, hr]]], 4], Tan: ["Divide", ["Sqrt", ["Subtract", 25, ["Multiply", 10, hr]]], 5], Cot: ["Sqrt", ["Add", 5, ["Multiply", 2, hr]]], Sec: ["Divide", ["Sqrt", ["Subtract", 50, ["Multiply", 10, hr]]], 5], Csc: ["Add", 1, hr] }], [[1, 8], { Sin: "$\\frac{\\sqrt{2-\\sqrt2}}{2}$", Cos: "$\\frac{\\sqrt {2+{\\sqrt {2}}}}{2}$", Tan: "$\\sqrt{2} - 1$", Cot: "$\\sqrt{2} + 1$", Sec: "$\\sqrt{ 4 - 2\\sqrt{2}}$", Csc: "$\\sqrt{ 4 + 2\\sqrt{2}}$" }], [[1, 6], { Sin: "$\\frac{1}{2}$", Cos: "$\\frac{\\sqrt{3}}{2}$", Tan: "$\\frac{\\sqrt{3}}{3}$", Cot: "$\\sqrt{3}$", Sec: "$\\frac{2\\sqrt{3}}{3}$", Csc: 2 }], [[1, 5], { Sin: "$\\frac{\\sqrt{10- 2\\sqrt{5}}} {4}$", Cos: "$\\frac{1+ \\sqrt{5}} {4}$", Tan: "$\\sqrt{5-2\\sqrt5}$", Cot: "$\\frac{\\sqrt{25+10\\sqrt5}} {5}$", Sec: "$\\sqrt{5} - 1$", Csc: "$\\frac{\\sqrt{50+10\\sqrt{5}}} {5}$" }], [[1, 4], { Sin: ["Divide", Ti, 2], Cos: ["Divide", Ti, 2], Tan: 1, Cot: 1, Sec: Ti, Csc: Ti }], [[3, 10], { Sin: "$\\frac{1+ \\sqrt5} {4}$", Cos: "$\\frac{\\sqrt{10- 2\\sqrt5}} {4}$", Tan: "$\\frac{\\sqrt{25+10\\sqrt5}} {5}$", Cot: "$\\sqrt{5-2\\sqrt5}$", Sec: "$\\frac{\\sqrt{50+10\\sqrt5}} {5}$", Csc: "$\\sqrt5-1$" }], [[1, 3], { Sin: ["Divide", pr, 2], Cos: "Half", Tan: pr, Cot: ["Divide", pr, 3], Sec: 2, Csc: ["Divide", ["Multiply", 2, pr], 3] }], [[3, 8], { Sin: "$\\frac{ \\sqrt{2 + \\sqrt{2}} } {2}$", Cos: "$\\frac{ \\sqrt{2 - \\sqrt{2}} } {2}$", Tan: "$\\sqrt{2} + 1$", Cot: "$\\sqrt{2} - 1$", Sec: "$\\sqrt{ 4 + 2 \\sqrt{2} }$", Csc: "$\\sqrt{ 4 - 2 \\sqrt{2} }$" }], [[2, 5], { Sin: "$\\frac{\\sqrt{10+ 2\\sqrt{5}}} {4}$", Cos: "$\\frac{\\sqrt{5}-1} {4}$", Tan: "$\\sqrt{5+2\\sqrt{5}}$", Cot: "$\\frac{\\sqrt{25-10\\sqrt{5}}} {5}$", Sec: "$1 + \\sqrt{5}$", Csc: "$\\frac{\\sqrt{50-10\\sqrt{5}}} {5}$" }], [[5, 12], { Sin: "$\\frac{\\sqrt{6} + \\sqrt{2}} {4}$", Cos: "$\\frac{ \\sqrt{6} - \\sqrt{2}} {4}$", Tan: "$2+\\sqrt{3}$", Cot: "$2-\\sqrt{3}$", Sec: "$\\sqrt{6}+\\sqrt{2}$", Csc: "$\\sqrt{6} - \\sqrt{2}$" }], [[1, 2], { Sin: 1, Cos: 0, Tan: "ComplexInfinity", Cot: 0, Sec: "ComplexInfinity", Csc: 1 }]];
        function St(e, t, i, r) {
          var a;
          let n = (a = vu(e)) == null ? void 0 : a.N();
          if (n !== void 0) return Te(n, t, i, r);
        }
        function Tt(e) {
          if (!e) return e;
          let t = e.engine, i = t.angularUnit;
          if (i === "rad") return e;
          let r = e.N().re;
          return Number.isNaN(r) ? e : i === "deg" ? t.number(r * (180 / Math.PI)) : i === "grad" ? t.number(r * (200 / Math.PI)) : i === "turn" ? t.number(r / (2 * Math.PI)) : e;
        }
        function ta(e, t) {
          if (!t) return;
          let i = t.engine;
          switch (e) {
            case "Arccos":
              return Tt(Te(t, Math.acos, (r) => r.acos(), (r) => r.acos()));
            case "Arccot":
              return Tt(Te(t, (r) => Math.atan2(1, r), (r) => he.atan2(i._BIGNUM_ONE, r), (r) => r.inverse().atan()));
            case "Arccsc":
              return Tt(Te(t, (r) => Math.asin(1 / r), (r) => i._BIGNUM_ONE.div(r).asin(), (r) => r.inverse().asin()));
            case "Arccosh":
              return Tt(Te(t, Math.acosh, (r) => r.acosh(), (r) => r.acosh()));
            case "Arccoth":
              return Tt(Te(t, (r) => Math.log((1 + r) / (r - 1)) / 2, (r) => i._BIGNUM_ONE.add(r).div(r.sub(i._BIGNUM_ONE)).log().div(2), (r) => i.complex(1).add(r).div(r.sub(1)).log().div(2)));
            case "Arccsch":
              return Tt(Te(t, (r) => Math.log(1 / r + Math.sqrt(1 / (r * r) + 1)), (r) => i._BIGNUM_ONE.div(r.mul(r)).add(i._BIGNUM_ONE).sqrt().add(i._BIGNUM_ONE.div(r)).log(), (r) => r.mul(r).inverse().add(1).sqrt().add(r.inverse()).log()));
            case "Arcsec":
              return Tt(Te(t, (r) => Math.acos(1 / r), (r) => i._BIGNUM_ONE.div(r).acos(), (r) => r.inverse().acos()));
            case "Arcsin":
              return Tt(Te(t, Math.asin, (r) => r.asin(), (r) => r.asin()));
            case "Arcsech":
              return Tt(Te(t, (r) => Math.log((1 + Math.sqrt(1 - r * r)) / r), (r) => i._BIGNUM_ONE.sub(r.mul(r).add(i._BIGNUM_ONE).div(r)).log(), (r) => i.complex(1).sub(r.mul(r)).add(1).div(r).log()));
            case "Arcsinh":
              return Tt(Te(t, Math.asinh, (r) => r.asinh(), (r) => r.asinh()));
            case "Arctan":
              return Tt(Te(t, Math.atan, (r) => r.atan(), (r) => r.atan()));
            case "Arctanh":
              return Tt(Te(t, Math.atanh, (r) => r.atanh(), (r) => r.atanh()));
            case "Cos":
              return St(t, Math.cos, (r) => i.chop(r.cos()), (r) => r.cos());
            case "Cosh":
              return St(t, Math.cosh, (r) => r.cosh(), (r) => r.cosh());
            case "Cot":
              return St(t, (r) => 1 / Math.tan(r), (r) => i._BIGNUM_ONE.div(r.tan()), (r) => r.tan().inverse());
            case "Coth":
              return St(t, (r) => 1 / Math.tanh(r), (r) => i._BIGNUM_ONE.div(r.tanh()), (r) => r.tanh().inverse());
            case "Csc":
              return St(t, (r) => 1 / Math.sin(r), (r) => i._BIGNUM_ONE.div(r.sin()), (r) => r.sin().inverse());
            case "Csch":
              return St(t, (r) => 1 / Math.sinh(r), (r) => i._BIGNUM_ONE.div(r.sinh()), (r) => r.sinh().inverse());
            case "Sec":
              return St(t, (r) => 1 / Math.cos(r), (r) => i._BIGNUM_ONE.div(r.cos()), (r) => r.cos().inverse());
            case "Sech":
              return St(t, (r) => 1 / Math.cosh(r), (r) => i._BIGNUM_ONE.div(r.cosh()), (r) => r.cosh().inverse());
            case "Sin":
              return St(t, Math.sin, (r) => i.chop(r.sin()), (r) => r.sin());
            case "Sinh":
              return St(t, Math.sinh, (r) => r.sinh(), (r) => r.sinh());
            case "Tan":
              return St(t, (r) => {
                let n = Math.tan(r);
                return n > 1e6 || n < -1e6 ? i.ComplexInfinity : n;
              }, (r) => {
                let n = r.tan();
                return n.greaterThan(1e6) || n.lessThan(-1e6) ? i.ComplexInfinity : n;
              }, (r) => r.tan());
            case "Tanh":
              return St(t, Math.tanh, (r) => r.tanh(), (r) => r.tanh());
          }
        }
        function sg(e) {
          return !!(e.startsWith("Ar") && Es(e));
        }
        function Es(e) {
          return { Sin: "Arcsin", Cos: "Arccos", Tan: "Arctan", Sec: "Arcsec", Csc: " Arccsc", Sinh: "Arcsinh", Cosh: "Arccosh", Tanh: "Arctanh", Sech: "Arcsech", Csch: "Arccsch", Arccosh: "Cosh", Arccos: "Cos", Arccsc: "Csc", Arccsch: "Csch", Arcsec: "Sec", Arcsin: "Sin", Arcsinh: "Sinh", Arctan: "Tan", Arctanh: "Tanh" }[e];
        }
        function Ms(e, t) {
          if (t.length !== 1 || !t[0].isValid) return;
          let i = t[0];
          if (i.operator === "InverseFunction") return i.op1.canonical;
          let r = i.symbol;
          if (typeof r != "string") return;
          let n = Es(r);
          return n ? e.symbol(n) : void 0;
        }
        function Ku(e) {
          return e !== "Cos" && e !== "Sec" ? -1 : 1;
        }
        function og(e, t, i, r) {
          if (!i) return;
          let n = i.N().re;
          if (Number.isNaN(n)) return;
          let a = Es(t), s = e._cache("constructible-inverse-trigonometric-values-" + t, () => {
            let l = [];
            for (let [[u, f], h] of r) {
              let m = h[a];
              if (m === void 0) continue;
              let x = m.N().re;
              Number.isNaN(x) || l.push([[m, x], [u, f]]);
            }
            return l;
          }, (l) => {
            for (let [[u, f], [h, m]] of l) u.reset();
            return l;
          }), o = 0;
          n < 0 && (o = Ku(a) == -1 ? -1 : 1, n = -n, i = i.neg());
          for (let [[l, u], [f, h]] of s) if (e.chop(n - u) === 0) {
            let m = e.Pi.mul(f).div(h);
            return o == -1 ? m = m.neg() : o == 1 && (m = e.Pi.sub(m)), m.evaluate();
          }
        }
        function Qu(e, t) {
          var n;
          let [i, r] = lg(t);
          if (i !== void 0) return r !== void 0 && ((e === "Sin" || e === "Tan") && (r === 0 || r === 2) || (e === "Cos" || e === "Cot") && (r === 1 || r === 3)) ? "zero" : (n = { Sin: ["positive", "positive", "negative", "negative"], Cos: ["positive", "negative", "negative", "positive"], Sec: ["positive", "negative", "negative", "positive"], Csc: ["positive", "positive", "negative", "negative"], Tan: ["positive", "negative", "positive", "negative"], Cot: ["positive", "negative", "positive", "negative"] }[e]) == null ? void 0 : n[i];
        }
        function Yu(e) {
          return ["Sin", "Cos", "Tan", "Csc", "Sec", "Cot"].includes(typeof e == "string" ? e : e.operator);
        }
        function Is(e, t) {
          var u;
          if (!t || !Yu(e)) return;
          let i = t.engine;
          if (t = t.N(), t.im !== 0) return;
          let r = t.re;
          if (Number.isNaN(r)) return;
          let n = i._cache("constructible-trigonometric-values", () => ag.map(([f, h]) => [f, Object.fromEntries(Object.entries(h).map(([m, x]) => [m, (i.parse(Tr(x)) ?? i.box(x)).simplify()]))]), (f) => {
            for (let [h, m] of f) for (let x of Object.values(m)) x.reset();
            return f;
          });
          if (sg(e)) return og(i, e, t, n);
          let a = i.angularUnit;
          a !== "rad" && (a === "deg" && (r *= Math.PI / 180), a === "grad" && (r *= Math.PI / 200), a === "turn" && (r *= 2 * Math.PI));
          let s = Ku(e) == -1 ? Math.sign(r) : 1;
          r = Math.abs(r % (2 * Math.PI));
          let o = Math.floor(r * 2 / Math.PI);
          r = r % (Math.PI / 2);
          let l;
          [l, e] = ((u = ng[e]) == null ? void 0 : u[o]) ?? [1, e];
          for (let [[f, h], m] of n) {
            let x = m[e];
            if (x && Math.abs(r - Math.PI * f / h) <= 1e-12) return x.symbol === "ComplexInfinity" ? x : s * l < 0 ? x.neg() : x;
          }
        }
        function lg(e) {
          if (!e.isValid || !e.isNumberLiteral) return [void 0, void 0];
          if (e.im !== 0) return [void 0, void 0];
          let t = e.re;
          if (isNaN(t)) return [void 0, void 0];
          let i = (t % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
          return Math.abs(i) < 1e-12 ? [1, 0] : Math.abs(i - Math.PI / 2) < 1e-12 ? [2, 1] : Math.abs(i - Math.PI) < 1e-12 ? [3, 2] : Math.abs(i - 3 * Math.PI / 2) < 1e-12 ? [4, 3] : [Math.floor(i / (Math.PI / 2)) + 1, void 0];
        }
        var ug = [{ Pi: { type: "finite_real", isConstant: !0, holdUntil: "N", wikidata: "Q167", value: (e) => e.number(Ke(e) ? e._BIGNUM_PI : Math.PI) } }, { Degrees: { signature: "(real) -> real", canonical: (e, { engine: t }) => {
          let i = t;
          if (i.angularUnit === "deg") return e[0];
          if (e.length !== 1) return i._fn("Degrees", e);
          let r = e[0];
          if (r.numericValue === null || !r.isValid) return i._fn("Degrees", e);
          let n = r.re;
          if (Number.isNaN(n)) return r.mul(i.Pi).div(180);
          if (n = n % 360, n < 0 && (n += 360), Number.isInteger(n)) {
            let a = Oa([n, 180]);
            return a[0] === 0 ? i.Zero : a[0] === 1 && a[1] === 1 ? i.Pi : a[0] === 1 ? i.Pi.div(a[1]) : i.number(a).mul(i.Pi);
          }
          return i.number(n).div(180).mul(i.Pi);
        }, evaluate: (e, t) => t.engine.angularUnit === "deg" ? e[0] : e[0].mul(t.engine.Pi.div(180)).evaluate(t) }, Hypot: { broadcastable: !0, signature: "(real, real) -> real", sgn: () => "non-negative", evaluate: ([e, t], { engine: i }) => i.box(["Sqrt", ["Add", ["Square", e], ["Square", t]]]) }, Sin: Ee("Sin", 5e3) }, { Arctan: { wikidata: "Q2257242", complexity: 5200, broadcastable: !0, signature: "(number) -> finite_real", sgn: ([e]) => Qu("Arctan", e), evaluate: ([e], { numericApproximation: t }) => t ? ta("Arctan", e) : Is("Arctan", e) ?? ta("Arctan", e) }, Arctan2: { wikidata: "Q776598", complexity: 5200, broadcastable: !0, signature: "(y:number, x: number) -> real", evaluate: ([e, t], { engine: i, numericApproximation: r }) => r ? Li(e, t, Math.atan2, (n, a) => he.atan2(n, a)) : e.isFinite === !1 && t.isFinite === !1 ? i.NaN : e.is(0) && t.is(0) ? i.Zero : t.isFinite === !1 ? t.isPositive ? i.Zero : i.Pi : e.isFinite === !1 ? e.isPositive ? i.Pi.div(2) : i.Pi.div(-2) : e.is(0) ? t.isPositive ? i.Zero : i.Pi : i.function("Arctan", [e.div(t)]).evaluate() }, Cos: Ee("Cos", 5050), Tan: Ee("Tan", 5100) }, { Arccosh: Ee("Arccosh", 6200), Arcsin: Ee("Arcsin", 5500), Arcsinh: Ee("Arcsinh", 6100), Arctanh: Ee("Arctanh", 6300), Cosh: Ee("Cosh", 6050), Cot: Ee("Cot", 5600), Csc: Ee("Csc", 5600, "Cosecant"), Sec: Ee("Sec", 5600, "Secant, inverse of cosine"), Sinh: Ee("Sinh", 6e3), Haversine: { wikidata: "Q2528380", broadcastable: !0, signature: "(real) -> number", evaluate: ([e], { engine: t }) => t.box(["Divide", ["Subtract", 1, ["Cos", e]], 2]) }, InverseHaversine: { broadcastable: !0, signature: "(real) -> real", evaluate: ([e], { engine: t }) => t.box(["Multiply", 2, ["Arcsin", ["Sqrt", e]]]) } }, { Csch: Ee("Csch", 6200, "Hyperbolic cosecant"), Sech: Ee("Sech", 6200, "Hyperbolic secant"), Tanh: Ee("Tanh", 6200, "Hyperbolic tangent") }, { Arccos: Ee("Arccos", 5550), Arccot: Ee("Arccot", 5650), Arccoth: Ee("Arccoth", 6350), Arccsch: Ee("Arccsch", 6250), Arcsec: Ee("Arcsec", 5650), Arcsech: Ee("Arcsech", 6250), Arccsc: Ee("Arccsc", 5650), Coth: Ee("Coth", 6300), InverseFunction: { lazy: !0, signature: "(function) -> function", canonical: (e, { engine: t }) => (e = ci(t, e, 1), Ms(t, e) ?? t._fn("InverseFunction", e)), evaluate: (e, { engine: t }) => Ms(t, e) } }];
        function Ee(e, t, i) {
          return { complexity: t, description: i, broadcastable: !0, signature: "(number) -> number", sgn: ([r]) => Qu(e, r), evaluate: ([r], { numericApproximation: n }) => n ? ta(e, r) : Is(e, r) ?? ta(e, r) };
        }
        function Xu(e) {
          if (e === "all") return Xu(["core", "control-structures", "logic", "collections", "relop", "numeric", "arithmetic", "trigonometry", "algebra", "calculus", "polynomials", "combinatorics", "number-theory", "linear-algebra", "statistics", "dimensions", "units", "physics", "other"]);
          typeof e == "string" && (e = [e]);
          let t = [];
          for (let i of e) {
            let r = cg[i];
            if (!r) throw Error(`Unknown library category ${i}`);
            Array.isArray(r) ? t.push(...r) : t.push(r);
          }
          return Object.freeze(t);
        }
        var cg = { algebra: [], arithmetic: [...rd, ...wd], calculus: md, collections: [jd, im], combinatorics: bd, "control-structures": dd, core: Sd, dimensions: [], domains: [], "linear-algebra": Ld, logic: Fd, "number-theory": Od, numeric: [], other: [], relop: Gd, polynomials: Zd, physics: { Mu0: { description: "Vaccum permeability", isConstant: !0, wikidata: "Q1515261", type: "real", value: 125663706212e-17 } }, statistics: rg, trigonometry: ug, units: [] };
        function fg(e) {
          if (e = e.normalize(), yt(e)) return e;
          throw new Error(`Invalid definition name "${e}": ${$i(e)}`);
        }
        function ec(e, t) {
          let i = e.context.lexicalScope.bindings;
          e.strict;
          for (let [r, n] of Object.entries(t)) try {
            if (r = fg(r), gs(n)) try {
              if (i.has(r)) throw new Error(`Duplicate operator definition: "${r}"
${JSON.stringify(i.get(r), void 0, 4)}
`);
              i.set(r, { operator: new ja(e, r, n) });
            } catch (a) {
              console.error([`
Error in operator definition`, JSON.stringify(n, void 0, 4), "", a.message].join(`
|   `) + `
`);
            }
            else if (ys(n)) try {
              if (i.has(r)) throw new Error(`The symbol "${r}" is already defined`);
              i.set(r, { value: new ar(e, r, n) });
            } catch (a) {
              console.error([`
Error in value definition of "${r}"`, "", JSON.stringify(n, void 0, 4), "", a.message].join(`
|   `));
            }
            else {
              let a = new ar(e, r, { value: e.box(n) });
              i.set(r, { value: a });
            }
          } catch (a) {
            console.error([`
Error in definition of "${r}"`, "", JSON.stringify(n, void 0, 4), "", a.message].join(`
|   `) + `
`);
          }
        }
        function ia(e) {
          return typeof e == "number" ? e === 0 ? 1 : Number.isInteger(e) ? Math.floor(Math.log2(Math.abs(e)) / Math.log2(10)) + (e > 0 ? 1 : 2) : 2 : e.isZero ? 1 : e.im !== 0 ? ia(e.re) + ia(e.im) + 1 : ia(e.re);
        }
        function $s(e) {
          var r;
          if (e.symbol) return 1;
          if (e.isNumberLiteral) return ia(e.numericValue);
          let t = e.operator, i = 2;
          if (["Add"].includes(t)) i = 3;
          else if (["Subtract", "Negate"].includes(t)) i = 4;
          else if (["Square", "Sqrt"].includes(t)) i = 5;
          else {
            if (["Power", "Root"].includes(t)) return $s(e.ops[1]);
            ["Multiply"].includes(t) ? i = 7 : ["Divide"].includes(t) ? i = 8 : ["Ln", "Exp", "Log", "Lb"].includes(t) ? i = 9 : ["Cos", "Sin", "Tan"].includes(t) ? i = 10 : i = 11;
          }
          return i + (((r = e.ops) == null ? void 0 : r.reduce((n, a) => n + $s(a), 0)) ?? 0);
        }
        var tc = $s;
        function Qe(e) {
          for (let [t, i] of Object.entries(e)) if (t !== "x" && t !== "_x" && i.has("_x")) return !1;
          return !0;
        }
        var pg = [{ match: ["Multiply", "_x", "__a"], replace: 0, id: "ax", condition: Qe }, { match: ["Add", ["Divide", "_a", "_x"], "__b"], replace: 1 / 0, useVariations: !0, condition: Qe }, { match: ["Add", ["Multiply", "_x", "__a"], "__b"], replace: ["Divide", ["Negate", "__b"], "__a"], useVariations: !0, condition: Qe }, { match: ["Add", ["Multiply", "_a", ["Power", "_x", "_n"]], "__b"], replace: ["Power", ["Divide", ["Negate", "__b"], "_a"], ["Divide", 1, "_n"]], useVariations: !0, condition: (e) => Qe(e) && !e._n.is(0) }, { match: ["Add", ["Multiply", "_a", ["Power", "_x", "_n"]], "__b"], replace: ["Negate", ["Power", ["Divide", ["Negate", "__b"], "_a"], ["Divide", 1, "_n"]]], useVariations: !0, condition: (e) => Qe(e) && !e._n.is(0) && (e._n.isEven ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Power", "_x", 2]], ["Multiply", "__b", "_x"], "__c"], replace: ["Divide", ["Add", ["Negate", "__b"], ["Sqrt", ["Subtract", ["Square", "__b"], ["Multiply", 4, "__a", "__c"]]]], ["Multiply", 2, "__a"]], useVariations: !0, condition: Qe }, { match: ["Add", ["Multiply", "__a", ["Power", "_x", 2]], ["Multiply", "__b", "_x"], "__c"], replace: ["Divide", ["Subtract", ["Negate", "__b"], ["Sqrt", ["Subtract", ["Square", "__b"], ["Multiply", 4, "__a", "__c"]]]], ["Multiply", 2, "__a"]], useVariations: !0, condition: Qe }, { id: "a^x + b = 0", match: ["Add", ["Power", "_a", "_x"], "__b"], replace: ["Ln", ["Negate", "__b"], "_a"], useVariations: !0, onBeforeMatch: () => {
        }, condition: (e) => Qe(e) && (e._a.isPositive ?? !1) && (e.__b.isNegative ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Exp", ["Multiply", "__b", "_x"]]], "__c"], replace: ["Divide", ["Ln", ["Negate", ["Divide", "__c", "__a"]]], "__b"], useVariations: !0, condition: (e) => Qe(e) && ((!e.__a.is(0) && e.__c.div(e.__a).isNegative) ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Exp", "_x"]], "__c"], replace: ["Ln", ["Negate", ["Divide", "__c", "__a"]]], useVariations: !0, condition: (e) => Qe(e) && ((!e.__a.is(0) && e.__c.div(e.__a).isNegative) ?? !1) && !e.__a.has("_x") && !e.__c.has("_x") }, { match: ["Add", ["Exp", "_x"], "__c"], replace: ["Ln", ["Negate", "__c"]], useVariations: !0, condition: (e) => Qe(e) && (e.__c.isNegative ?? !1) }, { match: ["Add", ["Exp", ["Multiply", "__b", "_x"]], "__c"], replace: ["Divide", ["Ln", ["Negate", "__c"]], "__b"], useVariations: !0, condition: (e) => Qe(e) && (e.__c.isNegative ?? !1) }, { match: ["Add", ["Multiply", "__a", ["Log", "_x", "__b"]], "__c"], replace: ["Power", "__b", ["Negate", ["Divide", "__c", "__a"]]], useVariations: !0, condition: (e) => (Qe(e) && !e.__a.is(0) && e.__b.isPositive) ?? !1 }, { match: ["Multiply", "__a", ["Log", "_x", "__b"]], replace: ["Power", "__b", ["Negate", ["Divide", "__c", "__a"]]], useVariations: !0, condition: (e) => (Qe(e) && !e.__a.is(0) && e.__b.isPositive) ?? !1 }, { match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Divide", ["Subtract", "__b", "__c"], "__a"], condition: Qe }, { match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Divide", ["Negate", ["Add", "__b", "__c"], "__a"]], condition: Qe }, { match: "ax + \\mathrm{__b} \\sqrt{cx + \\mathrm{__d}} + \\mathrm{__g}", replace: "\\frac{-(2 a g - \\mathrm{__b}^2 c) + \\sqrt{(2 a \\mathrm{__g} - \\mathrm{__b}^2 c)^2 - 4 a^2(g^2 - b^2 \\mathrm{__d})}}{2 a^2}", useVariations: !0, condition: Qe }, { match: "ax + \\mathrm{__b} \\sqrt{cx + \\mathrm{__d}} + \\mathrm{__g}", replace: "\\frac{-(2 a g - \\mathrm{__b}^2 c) - \\sqrt{(2 a \\mathrm{__g} - \\mathrm{__b}^2 c)^2 - 4 a^2(g^2 - b^2 \\mathrm{__d})}}{2 a^2}", useVariations: !0, condition: Qe }];
        function ic(e, t) {
          let i = e.engine;
          e.operator === "Equal" ? e = e.op1.expand().sub(e.op2.expand()).simplify() : e = e.expand().simplify();
          let r = i.getRuleSet("solve-univariate"), n = [e.subs({ [t]: "_x" }, { canonical: !1 })];
          i.pushScope(), i.declare("_x", "number");
          let a = n.flatMap((s) => Vr(s, r, { _x: i.symbol("_x") }, { useVariations: !0, canonical: !0 }));
          return a.length === 0 && (n = n.flatMap((s) => rc(s)), a = n.flatMap((s) => Vr(s, r, { _x: i.symbol(t) }, { useVariations: !0, canonical: !0 }))), a.length === 0 && (n = n.flatMap((s) => Wt(s.canonical)).filter((s) => s !== null), n = n.flatMap((s) => rc(s)), a = n.flatMap((s) => Vr(s, r, { _x: i.symbol(t) }, { useVariations: !0, canonical: !0 }))), i.popScope(), mg(e, t, a.map((s) => s.evaluate().simplify()));
        }
        var hg = [{ match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Add", ["Multiply", "__a", "_x"], "__b", "__c"] }, { match: ["Add", ["Abs", ["Add", ["Multiply", "__a", "_x"], "__b"]], "__c"], replace: ["Add", ["Negate", ["Multiply", "__a", "_x"]], ["Negate", "__b"], "__c"] }, { match: ["Multiply", "__a", ["Power", "_b", "_n"]], replace: "_b", condition: ({ __a: e, _b: t, _n: i }) => !e.has("_x") && t.has("_x") && !i.is(0) && !i.has("_x") }, { match: ["Multiply", "__a", ["Sqrt", "_b"]], replace: ["Multiply", ["Square", "_a"], "__b"], condition: ({ _b: e }) => e.has("_x") }, { match: ["Divide", "_a", "_b"], replace: "_a", condition: ({ _a: e, _b: t }) => e.has("_x") && !t.is(0) }, { match: ["Multiply", "__a", "_b"], replace: "_b", condition: ({ __a: e, _b: t }) => !e.has("_x") && t.has("_x") }, { match: ["Add", ["Ln", "_a"], ["Ln", "_b"], "__c"], replace: ["Add", ["Ln", ["Multiply", "_a", "_b"]], "__c"] }, { match: ["Multiply", ["Exp", "__a"], ["Exp", "__b"], "__c"], replace: ["Multiply", ["Exp", ["Add", "_a", "_b"]], "__c"] }, { match: ["Ln", "_a"], replace: ["Subtract", "_a", 1], condition: ({ _a: e }) => e.has("_x") }, { match: ["Sin", "_a"], replace: "_a", condition: ({ _a: e }) => e.has("_x") }, { match: ["Cos", "_a"], replace: ["Subtract", "_a", ["Divide", "Pi", 2]], condition: ({ _a: e }) => e.has("_x") }, { match: ["Tan", "_a"], replace: "_a", condition: ({ _a: e }) => e.has("_x") }, { match: ["Add", ["Sin", "_a"], ["Cos", "_a"]], replace: 1, condition: ({ _a: e }) => e.has("_x") }, { match: ["Subtract", ["Square", ["Sin", "_a"]], ["Square", ["Cos", "_a"]]], replace: ["PlusMinus", ["Sin", "_a"], ["Divide", ["Sqrt", 2], 2]], condition: ({ _a: e }) => e.has("_x") }];
        function rc(e) {
          let t = e.engine, i = t.getRuleSet("harmonization");
          return Vr(e, i, { _x: t.symbol("_x") });
        }
        function mg(e, t, i) {
          return i.filter((r) => {
            let n = e.subs({ [t]: r }).canonical.evaluate();
            return n === null || !n.isValid || n.isNaN || n.has(t) ? !1 : n.isEqual(0);
          });
        }
        function nc(e, t) {
          if (!e.ops) return [];
          let i = e.ops, r = e.operatorDefinition;
          if (!r || i.length === 0) return i;
          let n = r != null && r.associative ? e.operator : "";
          if (i = Hi(i, n), r.lazy) return i;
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
          return Hi(a, n);
        }
        async function dg(e, t) {
          if (!e.ops) return [];
          let i = e.ops, r = e.operatorDefinition;
          if (!r || i.length === 0) return i;
          let n = r != null && r.associative ? e.operator : "";
          if (i = Hi(i, n), r.lazy) return i;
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
          return Hi(a, n);
        }
        function Ur(e, t, i) {
          if (((a) => i && i.some((s) => s.value.isSame(a)))(e) || (i || (i = [{ value: e, because: "initial" }]), !e.isValid)) return i;
          if (!(e.isCanonical || e.isStructural)) {
            let a = e.canonical;
            return a.isCanonical || a.isStructural ? Ur(a, t, i) : i;
          }
          let r = e.engine, n = t != null && t.rules ? r.rules(t.rules, { canonical: !0 }) : r.getRuleSet("standard-simplification");
          t = { ...t, rules: n };
          do {
            let a = yg(e, n, t, i);
            if (a.length <= i.length) break;
            e = a.at(-1).value, i = a;
          } while (!i.slice(0, -1).some((a) => a.value.isSame(e)));
          return i;
        }
        function gg(e, t, i) {
          if (t == null || e === t || e.isSame(t)) return !1;
          let r = e.engine;
          return i ?? (i = (n) => r.costFunction(n)), i(t) <= 1.2 * i(e);
        }
        function ac(e, t) {
          return e.ops ? e.engine.function(e.operator, nc(e, (i) => Ur(i, t).at(-1).value)) : e;
        }
        function yg(e, t, i, r) {
          if (e.isNumberLiteral || e.string) return r;
          if (e.symbol) {
            let s = Or(e, t, { recursive: !1, canonical: !0, useVariations: !1 });
            return s.length > 0 ? [...r, ...s] : r;
          }
          let n = ac(e, i);
          n.isSame(e) || (r = [...r, { value: n, because: "simplified operands" }], e = n);
          let a = vg(e, t, i, r);
          return a.length > r.length ? a : r;
        }
        function vg(e, t, i, r) {
          let n = Or(e, t, { recursive: !1, canonical: !0, useVariations: i.useVariations ?? !1 });
          if (n.length === 0) return r;
          let a = n.at(-1).value;
          return a.isSame(e) || (a = ac(a), !gg(e, a, i == null ? void 0 : i.costFunction)) ? r : (n.at(-1).value = a, [...r, ...n]);
        }
        function Cs(e) {
          return typeof e == "string" ? e.startsWith("_") : cr(e) ? !0 : e.ops ? Cs(e.operator) || e.ops.some(Cs) : !1;
        }
        function ra(e, t, i) {
          return e.startsWith("_"), e === "_" || e === "__" || e === "___" ? i : e in i ? t.isSame(i[e]) ? i : null : Cs(t) ? null : { ...i, [e]: t };
        }
        function Vi(e, t, i, r) {
          if (cr(t)) return ra(fr(t), e, i);
          let n = r.acceptVariants ?? !0;
          if (r = { ...r, acceptVariants: !0 }, t.numericValue !== null) return e.numericValue === null ? null : t.isEqual(e) ? i : n ? qs(e, t, i, r) : null;
          let a = t.string;
          if (a !== null) return e.string === a ? i : null;
          let s = t.symbol;
          if (s !== null) return s === e.symbol ? i : n ? qs(e, t, i, r) : null;
          if (t.ops) {
            let o = r.useVariations ?? !1, l = e.engine, u = null, f = t.operator;
            if (f.startsWith("_") ? (u = ra(f, l.box(e.operator), i), u !== null && (u = Ds(e, t.ops, u, r))) : f === e.operator && (u = t.operatorDefinition.commutative ? xg(e, t, i, r) : Ds(e, t.ops, i, r)), u === null && o) {
              if (!n) return null;
              u = qs(e, t, i, r);
            }
            return u !== null && (i = u), r.recursive && e.ops && (u = bg(e, t, i, { ...r, acceptVariants: n }) ?? u), u;
          }
          return null;
        }
        function bg(e, t, i, r) {
          e.ops;
          let n = null;
          for (let a of e.ops) {
            let s = Vi(a, t, i, r);
            s !== null && (n = s, i = s);
          }
          return n;
        }
        function qs(e, t, i, r) {
          if (!r.useVariations) return null;
          let n = e.engine, a = { ...r, acceptVariants: !1 }, s = (l, u) => Vi(n.function(l, u, { canonical: !1 }), t, i, a), o = t.operator;
          if (o === "Negate" && e.is(0)) return Vi(n.Zero, t.op1, i, a);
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
        function xg(e, t, i, r) {
          e.operator, t.operator;
          let n = gp(t.ops);
          for (let a of n) {
            let s = Ds(e, a, i, r);
            if (s !== null) return s;
          }
          return null;
        }
        function Ds(e, t, i, r) {
          if (t.length === 0) return e.ops && e.ops.length === 0 ? i : null;
          let n = t[0].engine, a = { ...i }, s = [...e.ops], o = 0;
          for (; o < t.length; ) {
            let l = t[o], u = fr(l);
            if (u !== null) if (u.startsWith("__")) {
              let f = 0;
              if (t[o + 1] === void 0) f = s.length + 1;
              else {
                let m = !1;
                for (; !m && f < s.length; ) m = Vi(s[f], t[o + 1], a, r) !== null, f += 1;
                if (!m && u.startsWith("___")) return null;
              }
              if (!u.startsWith("___") && f <= 1) return null;
              let h;
              if (f <= 1) e.operator === "Add" ? h = n.Zero : e.operator === "Multiply" ? h = n.One : h = n.Nothing;
              else if (f === 2) {
                if (s.length === 0) return null;
                h = s.shift();
              } else {
                let m = n.lookupDefinition(e.operator), x = s.splice(0, f - 1);
                m && Oe(m) && m.operator.associative ? h = n.function(e.operator, x, { canonical: !1 }) : h = n.function("Sequence", x, { canonical: !1 });
              }
              a = ra(u, h, a);
            } else if (u.startsWith("_")) {
              if (s.length === 0) return null;
              a = ra(u, s.shift(), a);
            } else a = Vi(s.shift(), l, a, r);
            else {
              let f = s.shift();
              if (!f) return null;
              a = Vi(f, l, a, r);
            }
            if (a === null) return null;
            o += 1;
          }
          return s.length > 0 ? null : a;
        }
        function Ps(e, t, i) {
          t = t.structural;
          let r = (i == null ? void 0 : i.useVariations) ?? !1, n = { recursive: (i == null ? void 0 : i.recursive) ?? !1, useVariations: r, acceptVariants: r }, a = (i == null ? void 0 : i.substitution) ?? {};
          return Vi(e.structural, t.structural, a, n);
        }
        function Ng(e) {
          let t = e.engine;
          if (e.operator === "Hold") return;
          let i;
          if (e.ops) {
            let r = e.operatorDefinition;
            return r != null && r.sgn && (i = r.sgn(e.ops, { engine: t })), i;
          }
          return e.symbol || e.isNumberLiteral ? e.sgn : "unsigned";
        }
        function Ls(e) {
          if (e !== void 0) {
            if (e === "positive") return !0;
            if (["non-positive", "zero", "negative"].includes(e)) return !1;
          }
        }
        function zs(e) {
          if (e !== void 0) {
            if (["positive", "positive-infinity", "non-negative", "zero"].includes(e)) return !0;
            if (e === "negative") return !1;
          }
        }
        function Fs(e) {
          if (e !== void 0) {
            if (e === "negative") return !0;
            if (["non-negative", "zero", "positive"].includes(e)) return !1;
          }
        }
        function Rs(e) {
          if (e !== void 0) {
            if (["negative", "non-positive", "zero"].includes(e)) return !0;
            if (["positive", "positive-infinity"].includes(e)) return !1;
          }
        }
        function sc(e, t, i) {
          return e.generation = t, e.value = i(), e.value;
        }
        var _g = [5, 5], Ye = class extends We {
          constructor(t, i, r, n) {
            super(t, n == null ? void 0 : n.metadata);
            b(this, "_operator");
            b(this, "_ops");
            b(this, "_def");
            b(this, "_capturedContext");
            b(this, "_localScope");
            b(this, "_isPure");
            b(this, "_isStructural");
            b(this, "_hash");
            b(this, "_value", { value: null, generation: -1 });
            b(this, "_valueN", { value: null, generation: -1 });
            b(this, "_sgn", { value: null, generation: -1 });
            b(this, "_type", { value: null, generation: -1 });
            this._operator = i, this._ops = r, this._localScope = n == null ? void 0 : n.scope, this._isStructural = (n == null ? void 0 : n.structural) ?? !1, (n != null && n.canonical || this._isStructural) && this.bind();
          }
          get hash() {
            if (this._hash !== void 0) return this._hash;
            let t = 0;
            for (let i of this._ops) t = t << 1 ^ i.hash | 0;
            return t = t ^ or(this._operator) | 0, this._hash = t, t;
          }
          infer(t, i) {
            let r = this.operatorDefinition;
            return !r || !r.inferredSignature ? !1 : (r.signature.is("function") ? r.signature = new Y({ kind: "signature", result: t }, this.engine._typeResolver) : To(r.signature.type) && (r.signature = new Y({ kind: "signature", result: i === "narrow" ? un(r.signature.type.result, t) : lt(r.signature.type.result, t) }, this.engine._typeResolver)), this.engine._generation += 1, !0);
          }
          bind() {
            this._def = xl(this._operator, this._localScope ?? this.engine.context.lexicalScope);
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
              return this.engine.function(this._operator, this.isValid ? Za(this._operator, r) : r, { canonical: !1, structural: !0 });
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
            if (i.operator === "Add" && (i = jr(this), i.numericValue !== null)) {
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
              return r.length === 0 ? [n, t.One] : r.length === 1 ? [n, r[0]] : [n, ft(this.engine, r)];
            }
            if (i.operator === "Divide") {
              let [r, n] = i.op1.toNumericValue(), [a, s] = i.op2.toNumericValue(), o = r.div(a);
              return s.is(1) ? [o, n] : [o, t.function("Divide", [n, s])];
            }
            if (i.operator === "Power") {
              if (i.op2.numericValue === null) return [t._numericValue(1), this];
              let [r, n] = i.op1.toNumericValue();
              if (r.isOne) return [r, this];
              let a = ze(i.op2);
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
            return ((r = Or(this, t, i).at(-1)) == null ? void 0 : r.value) ?? null;
          }
          match(t, i) {
            return Ps(this, t, i);
          }
          has(t) {
            if (typeof t == "string") {
              if (this._operator === t) return !0;
            } else if (t.includes(this._operator)) return !0;
            return this._ops.some((i) => i.has(t));
          }
          get sgn() {
            let t = this.isPure && this._ops.every((i) => i.isConstant) ? void 0 : this.engine._generation;
            return sc(this._sgn, t, () => {
              if (!(!this.isValid || this.isNumber !== !0)) return Ng(this);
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
            return Ls(this.sgn);
          }
          get isNonNegative() {
            return zs(this.sgn);
          }
          get isNegative() {
            return Fs(this.sgn);
          }
          get isNonPositive() {
            return Rs(this.sgn);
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
            return t === "Multiply" ? new ui(this.engine, this.ops).asNumeratorDenominator() : [this, this.engine.One];
          }
          neg() {
            if (!this.isCanonical) throw new Error("Not canonical");
            return Rr(this);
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
            return Ue(this, this.engine.box(t));
          }
          mul(t) {
            if (!this.isCanonical) throw new Error("Not canonical");
            if (t === 0) return this.engine.Zero;
            if (t === 1) return this;
            if (t === -1) return this.neg();
            if (t instanceof Ge) {
              if (t.isZero) return this.engine.Zero;
              if (t.isOne) return this;
              if (t.isNegativeOne) return this.neg();
            }
            return bt(this, this.engine.box(t));
          }
          div(t) {
            if (!this.isCanonical) throw new Error("Not canonical");
            return ps(this, t);
          }
          pow(t) {
            return ut(this, t, { numericApproximation: !1 });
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
              return bt(...r);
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
            if (this.isCanonical) return ((t = this.operatorDefinition) == null ? void 0 : t.complexity) ?? er;
          }
          get baseDefinition() {
            if (this._def) return Oe(this._def) ? this._def.operator : this._def.value;
          }
          get operatorDefinition() {
            if (this._def) return Oe(this._def) ? this._def.operator : void 0;
          }
          get valueDefinition() {
            if (this._def) return Re(this._def) ? this._def.value : void 0;
          }
          get isNumber() {
            if (!this.type.isUnknown) return F(this.type.type, "number");
          }
          get isInteger() {
            if (!this.type.isUnknown) return F(this.type.type, "integer");
          }
          get isRational() {
            if (!this.type.isUnknown) return F(this.type.type, "rational");
          }
          get isReal() {
            if (!this.type.isUnknown) return F(this.type.type, "real");
          }
          get isFunctionExpression() {
            return !0;
          }
          get type() {
            let t = this.isPure && this._ops.every((i) => i.isConstant) ? void 0 : this.engine._generation;
            return sc(this._type, t, () => new Y(wg(this), this.engine._typeResolver)) ?? Y.unknown;
          }
          simplify(t) {
            var i;
            return ((i = Ur(this, t).at(-1)) == null ? void 0 : i.value) ?? this;
          }
          evaluate(t) {
            return kg(this.engine, this._computeValue(t))();
          }
          evaluateAsync(t) {
            return Sg(this.engine, this._computeValueAsync(t))();
          }
          N() {
            return this.evaluate({ numericApproximation: !0 });
          }
          solve(t) {
            let i = hs(t ?? this.unknowns);
            return i.length !== 1 ? null : ic(this, i[0]);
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
              if (Re(this._def)) return oc(this, this._def.value, t);
              let n = this._def.operator;
              if (n.broadcastable && this.ops.some((f) => at(f))) {
                let f = ml(this._ops);
                if (!f) return this.engine.Nothing;
                let h = [];
                for (; ; ) {
                  let { done: m, value: x } = f.next();
                  if (m) break;
                  h.push(this.engine._fn(this.operator, x).evaluate(t));
                }
                return h.length === 0 ? this.engine.Nothing : h.length === 1 ? h[0] : this.engine._fn("List", h);
              }
              if (r !== !1 && !n.evaluate && this.isLazyCollection) return Tg(this, n, t);
              let a = nc(this, (f) => f.evaluate(t)), s = this._localScope !== void 0 || (t == null ? void 0 : t.withArguments);
              if (s && (this.engine._pushEvalContext(this._localScope ?? { parent: (l = this.engine.context) == null ? void 0 : l.lexicalScope, bindings: /* @__PURE__ */ new Map() }), t == null ? void 0 : t.withArguments)) for (let [f, h] of Object.entries(t.withArguments)) this.engine.context.values[f] = h;
              let o = (u = n.evaluate) == null ? void 0 : u.call(n, a, { numericApproximation: i, engine: this.engine, materialization: r });
              return s && this.engine._popEvalContext(), o ?? this.engine.function(this._operator, a);
            };
          }
          _computeValueAsync(t) {
            return async () => {
              var u, f, h;
              if (!this.isValid || !this._def) return this;
              let i = (t == null ? void 0 : t.numericApproximation) ?? !1;
              if (Re(this._def)) return oc(this, this._def.value, t);
              let r = this._def.operator;
              if (r != null && r.broadcastable && this.ops.some((m) => at(m))) {
                let m = ml(this._ops);
                if (!m) return this.engine.Nothing;
                let x = [];
                for (; ; ) {
                  let { done: k, value: S } = m.next();
                  if (k) break;
                  x.push(this.engine._fn(this.operator, S).evaluateAsync(t));
                }
                return x.length === 0 ? this.engine.Nothing : x.length === 1 ? x[0] : Promise.all(x).then((k) => this.engine._fn("List", k));
              }
              let n = await dg(this, async (m) => await m.evaluateAsync(t)), a = this._localScope !== void 0 || (t == null ? void 0 : t.withArguments);
              if (a && (this.engine._pushEvalContext(this._localScope ?? { parent: (u = this.engine.context) == null ? void 0 : u.lexicalScope, bindings: /* @__PURE__ */ new Map() }), t == null ? void 0 : t.withArguments)) for (let [m, x] of Object.entries(t.withArguments)) this.engine.context.values[m] = x;
              let s = this.engine, o = { numericApproximation: i, engine: s, signal: t == null ? void 0 : t.signal, eager: t == null ? void 0 : t.materialization }, l = ((f = r.evaluateAsync) == null ? void 0 : f.call(r, n, o)) ?? ((h = r.evaluate) == null ? void 0 : h.call(r, n, o));
              return a && this.engine._popEvalContext(), Promise.resolve(l).then((m) => m ?? s.function(this._operator, n));
            };
          }
        };
        function wg(e) {
          if (!e.isValid) return "error";
          if (e.operator === "Function") {
            let i = e.ops[0].type, r = e.ops.slice(1);
            return ce(`(${r.map((n) => "unknown").join(", ")}) -> ${i}`, e.engine._typeResolver);
          }
          let t = e.operatorDefinition;
          if (t) {
            let i = t.signature instanceof Y ? t.signature.type : typeof t.signature == "string" ? ce(t.signature, e.engine._typeResolver) : t.signature, r = gi(i) ?? "unknown";
            if (typeof t.type == "function") {
              let n = t.type(e.ops, { engine: e.engine });
              n && (n instanceof Y ? r = n.type : r = ce(n, e.engine._typeResolver) ?? r);
            }
            return r;
          }
          return e.valueDefinition ? gi(e.valueDefinition.type.type) ?? "unknown" : "unknown";
        }
        function kg(e, t) {
          return () => {
            if (e._deadline === void 0) {
              e._deadline = Date.now() + e.timeLimit;
              let i = t();
              return e._deadline = void 0, i;
            }
            return t();
          };
        }
        function Sg(e, t) {
          return async () => {
            if (e._deadline === void 0) {
              e._deadline = Date.now() + e.timeLimit;
              let i = await t();
              return e._deadline = void 0, i;
            }
            return t();
          };
        }
        function oc(e, t, i) {
          let r = t.isConstant ? t.value : e.engine._getSymbolValue(e.operator);
          if (r && !r.type.matches("function")) return r.isValid ? e.engine.typeError("function", r.type, r.toString()) : e;
          let n = e.ops.map((a) => a.evaluate(i));
          return !r || r.type.isUnknown ? e.engine.function(e.operator, n) : Pi(r, n);
        }
        function Tg(e, t, i) {
          var l, u;
          if (!e.isValid || (i == null ? void 0 : i.materialization) === !1) return e;
          let r = (i == null ? void 0 : i.materialization) ?? !1;
          typeof r == "boolean" && (r = _g);
          let n = e.isIndexedCollection, a = e.isFiniteCollection, s = [];
          if (!e.isEmptyCollection) if (!n || !a) {
            let f = typeof r == "number" ? r : r[0], h = e.each();
            for (let m of h) {
              if (s.length === f) {
                h.next().done || s.push(e.engine.symbol("ContinuationPlaceholder"));
                break;
              }
              s.push(m.evaluate(i));
            }
          } else {
            let [f, h] = typeof r == "number" ? [Math.ceil(r / 2), r - Math.ceil(r / 2)] : r, m = 1, x = e.each();
            for (let S of x) if (s.push(S.evaluate(i)), m += 1, m > f) break;
            let k = e.xsize;
            if (k === void 0 || k <= f) (k === void 0 || s.length < k) && s.push(e.engine.symbol("ContinuationPlaceholder"));
            else {
              let S = Math.max(f + 1, k - h + 1);
              for (k > f + h && s.push(e.engine.symbol("ContinuationPlaceholder")), m = S; m <= k; ) {
                let I = e.at(m);
                if (!I) break;
                s.push(I.evaluate(i)), m += 1;
              }
            }
          }
          let o = (u = (l = t.collection) == null ? void 0 : l.elttype) == null ? void 0 : u.call(l, e);
          return o && F(o, "tuple<string, any>") ? e.engine.function("Dictionary", s) : n ? e.engine._fn("List", s) : e.engine.function("Set", [...s]);
        }
        var na = class Fc extends (vc = We, yc = Symbol.toStringTag, vc) {
          constructor(i, r, n) {
            super(i, n);
            b(this, yc, "[BoxedString]");
            b(this, "_string");
            b(this, "_utf8Buffer");
            b(this, "_unicodeScalarValues");
            this._string = r.normalize();
          }
          get json() {
            return Xt(this._string) && !yi(this._string) ? this._string : `'${this._string}'`;
          }
          get hash() {
            return or("String" + this._string);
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
            return Y.string;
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
            return this._unicodeScalarValues === void 0 && (this._unicodeScalarValues = Ag(this._string)), this._unicodeScalarValues;
          }
          match(i, r) {
            return sr(i) || (i = this.engine.box(i, { canonical: !1 })), cr(i) ? { [fr(i)]: this } : i instanceof Fc && this._string === i._string ? {} : null;
          }
        };
        function Ag(e) {
          let t = [];
          for (let i = 0; i < e.length; i++) {
            let r = e.codePointAt(i);
            t.push(r), r > 65535 && i++;
          }
          return t;
        }
        var lc = class Hs extends (xc = We, bc = Symbol.toStringTag, xc) {
          constructor(i, r, n) {
            super(i, n == null ? void 0 : n.metadata);
            b(this, bc, "[BoxedDictionary]");
            b(this, "_keyValues", {});
            b(this, "_type");
            r instanceof We ? this._initFromExpression(r, n) : this._initFromRecord(r, n);
          }
          _initFromRecord(i, r) {
            for (let n in i) {
              if (typeof n != "string") throw new Error(`Dictionary keys must be strings, but got ${typeof n}`);
              if (n.length === 0) throw new Error("Dictionary keys must not be empty strings");
              i[n] instanceof We ? this._keyValues[n] = i[n] : this._keyValues[n] = this.engine.box(i[n], r);
            }
          }
          _initFromExpression(i, r) {
            if (i instanceof Hs) {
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
            return or("Dictionary" + JSON.stringify(this._keyValues));
          }
          get operator() {
            return "Dictionary";
          }
          get type() {
            if (this._type) return this._type;
            let i = lt(...Object.values(this._keyValues).map((r) => r.type.type));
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
            if (cr(i)) return { [fr(i)]: this };
            if (!(i instanceof Hs)) return null;
            let n = null, a = Object.keys(i._keyValues);
            for (let s of a) {
              if (!this._keyValues.hasOwnProperty(s)) return null;
              let o = this._keyValues[s], l = i._keyValues[s];
              if (!o.match(l)) return null;
              if (cr(i._keyValues[s])) {
                let u = fr(i._keyValues[s]);
                u && (n = { ...n ?? {}, [u]: o });
              }
            }
            return n;
          }
        };
        function Os(e, t, i) {
          if (t instanceof We) return t;
          if (t = ge(t), typeof t == "string") return Ht(e, t, i);
          if (Array.isArray(t)) {
            let [r, ...n] = t;
            return new Ye(e, r, n.map((a) => Os(e, a, i)), { canonical: !1 });
          }
          if (typeof t == "object") {
            if ("fn" in t) return Os(e, t.fn, i);
            if ("str" in t) return new na(e, t.str);
            if ("sym" in t) return Ht(e, t.sym, i);
            if ("num" in t) return Ht(e, t.num, i);
          }
          return Ht(e, t, i);
        }
        function Vs(e, t, i, r) {
          if (r = r ? { ...r } : {}, "canonical" in r || (r.canonical = !0), !yt(t)) throw new Error(`Unexpected operator: "${t}" is not a valid symbol: ${$i(t)}`);
          let n = r.structural ?? !1;
          if (t === "Hold") return new Ye(e, "Hold", [Os(e, i[0], r)], { ...r, canonical: !0, structural: n });
          if (t === "Error" || t === "ErrorCode") return new Ye(e, t, i.map((a) => e.box(a, { canonical: !1 })), { metadata: r == null ? void 0 : r.metadata, canonical: !0 });
          if (t === "Number" && i.length === 1) return Ht(e, i[0], r);
          if (n === !1 && r.canonical === !0) {
            if ((t === "Divide" || t === "Rational") && i.length === 2) {
              let a = Yi(i[0]);
              if (a !== null) {
                let s = Yi(i[1]);
                if (s !== null) return e.number([a, s], r);
              }
              t = "Divide";
            }
            if (t === "Complex") {
              if (i.length === 1) {
                let a = i[0];
                if (a instanceof We && a.isNumberLiteral) return e.number(e.complex(0, a.re), r);
                let s = le(i[0]);
                return s !== null && s !== 0 ? e.number(e.complex(0, s), r) : e.box(a).mul(e.I);
              }
              if (i.length === 2) {
                let a = i[0] instanceof We ? i[0].re : le(i[0]), s = i[1] instanceof We ? i[1].re : le(i[1]);
                return s !== null && a !== null && !isNaN(s) && !isNaN(a) ? s === 0 && a === 0 ? e.Zero : s !== 0 ? e.number(e._numericValue({ re: a, im: s }), r) : Ht(e, i[0], r) : Ht(e, i[0], r).add(Ht(e, i[1], r).mul(e.I));
              }
              throw new Error("Expected one or two arguments with Complex expression");
            }
            if (t === "Negate" && i.length === 1) {
              let a = i[0];
              if (typeof a == "number") return e.number(-a, r);
              if (a instanceof he) return e.number(a.neg(), r);
              let s = e.box(a, r), o = s.numericValue;
              if (o !== null) return e.number(typeof o == "number" ? -o : o.neg(), r);
              i = [s];
            }
          }
          return r.canonical === !0 ? Eg(e, t, i, r.metadata, r.scope) : Zr(new Ye(e, t, i.map((a) => Ht(e, a, { canonical: r.canonical, structural: n, scope: r.scope })), { metadata: r.metadata, canonical: !1, structural: n, scope: r.scope }), r.canonical ?? !1, r.scope);
        }
        function Ht(e, t, i) {
          if (t == null) return e.error("missing");
          if (t instanceof Ge) return Ig(e, t);
          if (t instanceof We) return Zr(t, (i == null ? void 0 : i.canonical) ?? !0, i == null ? void 0 : i.scope);
          i = i ? { ...i } : {}, "canonical" in i || (i.canonical = !0);
          let r = i.canonical === !0, n = i.structural ?? !1;
          if (Array.isArray(t)) {
            if (typeof t[0] != "string") throw new Error(`The first element of an array should be a string (the function name): ${JSON.stringify(t, void 0, 4)}`);
            return Zr(Vs(e, t[0], t.slice(1), { canonical: r, structural: n, scope: i == null ? void 0 : i.scope }), (i == null ? void 0 : i.canonical) ?? !0, i == null ? void 0 : i.scope);
          }
          if (typeof t == "number" || t instanceof he || t instanceof j) return e.number(t);
          if (typeof t == "string") {
            if (Xt(t)) {
              let a = ee(t);
              if (!a || !yt(a)) return e.error("invalid-symbol", t);
              let s = r || i.canonical !== !1;
              return e.symbol(a, { canonical: s });
            }
            return yi(t) ? e.number(t) : (Bo(t), new na(e, ye(t)));
          }
          if (typeof t == "object") {
            if ("fn" in t) {
              let [a, ...s] = t.fn;
              return Zr(Vs(e, a, s, { canonical: r, structural: n }), i.canonical, i.scope);
            }
            if ("str" in t) return new na(e, t.str);
            if ("sym" in t) return e.symbol(t.sym, { canonical: r });
            if ("num" in t) return e.number(t, { canonical: r });
            if ("dict" in t) return new lc(e, t.dict, { canonical: r });
            throw new Error(`Unexpected MathJSON object: ${JSON.stringify(t, void 0, 4)}`);
          }
          return e.symbol("Undefined");
        }
        function Eg(e, t, i, r, n) {
          let a = Mg(e, t, i, r, n);
          if (a) return a;
          if (t === "List") {
            let h = i.map((x) => e.box(x, { canonical: !1 })), m = Dd("List", h);
            return m && m.dtype ? new Vu(e, { ops: oi(e, h, n), shape: m.shape, dtype: m.dtype }, { metadata: r }) : new Ye(e, "List", oi(e, h, n), { canonical: !0 });
          }
          if (t === "Dictionary") {
            let h = i.map((m) => e.box(m, { canonical: !1 }));
            return new lc(e, e._fn("Dictionary", h), { canonical: !0 });
          }
          let s = e.lookupDefinition(t);
          if (!s) return e.declare(t, { type: "function", inferred: !0 }), new Ye(e, t, Ze(Bi(e, i)), { metadata: r, canonical: !0 });
          if (Re(s)) return new Ye(e, t, Ze(Bi(e, i)), { metadata: r, canonical: !0 });
          let o = s.operator;
          if (n ?? (n = o.scoped ? { parent: e.context.lexicalScope, bindings: /* @__PURE__ */ new Map() } : void 0), o.lazy) {
            let h = i.map((m) => e.box(m, { canonical: !1 }));
            if (o.canonical) {
              try {
                if (a = o.canonical(h, { engine: e, scope: n }), a) return a;
              } catch (m) {
                console.error(m.message);
              }
              return a = new Ye(e, t, h, { metadata: r, canonical: !1 }), a;
            }
            return a = new Ye(e, t, jn(e, h, o.signature.type, o.lazy, o.broadcastable) ?? h, { metadata: r, canonical: !0, scope: n }), a;
          }
          let l = i.map((h) => e.box(h));
          if (o.canonical) {
            try {
              let h = o.canonical(l, { engine: e, scope: n });
              if (h) return h;
            } catch (h) {
              console.error(h.message);
            }
            return new Ye(e, t, l, { metadata: r, canonical: !1 });
          }
          let u = Ze(l, o.associative ? t : void 0), f = jn(e, u, o.signature.type, o.lazy, o.broadcastable);
          if (f) return new Ye(e, t, f, { metadata: r, canonical: !0, scope: n });
          if (u.length === 1 && u[0].operator === t) {
            if (o.involution) return u[0].op1;
            if (o.idempotent) return new Ye(e, t, l[0].ops, { metadata: r, canonical: !0, scope: n });
          }
          return new Ye(e, t, Za(t, u), { metadata: r, canonical: !0, scope: n });
        }
        function Mg(e, t, i, r, n) {
          let a = [];
          if (t === "Add" || t === "Multiply") a = kt(e, Bi(e, i, n), { flatten: t });
          else if (t === "Negate" || t === "Square" || t === "Sqrt" || t === "Exp") a = kt(e, Bi(e, i, n), 1);
          else if (t === "Ln" || t === "Log") a = kt(e, Bi(e, i, n)), a.length === 0 && (a = [e.error("missing")]);
          else if (t === "Power" || t === "Root") a = kt(e, Bi(e, i, n), 2);
          else if (t === "Divide") a = kt(e, Bi(e, i, n)), a.length === 0 && (a = [e.error("missing"), e.error("missing")]), a.length === 1 && (a = [a[0], e.error("missing")]);
          else return null;
          if (!a.every((s) => s.isValid)) return new Ye(e, t, a, { metadata: r, canonical: !0 });
          if (t === "Add") return li(e, a);
          if (t === "Negate") return Um(a[0]);
          if (t === "Multiply") return ft(e, a);
          if (t === "Divide") return a.length === 2 ? wi(...a) : a.slice(1).reduce((s, o) => wi(s, o), a[0]);
          if (t === "Exp") return Xi(e.E, a[0]);
          if (t === "Square") return Xi(a[0], e.number(2));
          if (t === "Power") return Xi(a[0], a[1]);
          if (t === "Root") return qr(a[0], a[1]);
          if (t === "Sqrt") return qr(a[0], 2);
          if (t === "Ln" || t === "Log") {
            if (a.length > 0) {
              if (a[0].is(1)) return e.Zero;
              if (a.length === 1) return new Ye(e, t, a, { metadata: r, canonical: !0 });
            }
            return new Ye(e, "Log", a, { metadata: r, canonical: !0 });
          }
          return null;
        }
        function Ig(e, t) {
          if (t.isZero) return e.Zero;
          if (t.isOne) return e.One;
          if (t.isNegativeOne) return e.NegativeOne;
          if (t.isNaN) return e.NaN;
          if (t.isNegativeInfinity) return e.NegativeInfinity;
          if (t.isPositiveInfinity) return e.PositiveInfinity;
          if (t = t.asExact ?? t, !t.isExact) {
            let a = t.im;
            return a === 0 ? e.number(t.bignumRe ?? t.re) : t.re === 0 ? e.number(e.complex(0, a)) : t.bignumRe !== void 0 && !Rn(t.bignumRe) ? li(e, [e.number(t.bignumRe), e.number(e.complex(0, a))]) : e.number(e.complex(t.re, t.im));
          }
          let i = [], r = t;
          if (r.sign !== 0) if (r.radical === 1) i.push(e.number(r.rational));
          else {
            let a = r.rational, s = e.function("Sqrt", [e.number(r.radical)]);
            if (_t(a)) i.push(s);
            else {
              let [o, l] = a;
              l === 1 ? o === 1 ? i.push(s) : i.push(e.function("Multiply", [e.number(o), s])) : o === 1 ? i.push(e.function("Divide", [s, e.number(l)])) : i.push(e.function("Divide", [e.function("Multiply", [e.number(o), s]), e.number(l)]));
            }
          }
          let n;
          return t.im === 0 ? i.length === 0 ? e.Zero : (n = i.length === 1 ? i[0] : ft(e, i), n) : i.length === 0 ? e.number(e.complex(0, t.im)) : (n = i.length === 1 ? i[0] : ft(e, i), li(e, [n, e.number(e.complex(0, t.im))]));
        }
        function Bi(e, t, i) {
          return t.every((r) => r instanceof We && r.isCanonical) ? t : t.map((r) => e.box(r, { scope: i }));
        }
        var uc = class Rc {
          constructor(t) {
            b(this, "_items");
            t ? t instanceof Rc ? this._items = new Map(t._items) : this._items = new Map(t) : this._items = /* @__PURE__ */ new Map();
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
        }, At = class extends We {
          constructor(t, i, r) {
            super(t, r == null ? void 0 : r.metadata);
            b(this, "_value");
            b(this, "_hash");
            i instanceof Ge || typeof i == "number" ? this._value = i : this._value = t._numericValue(i);
          }
          get hash() {
            return this._hash ?? (this._hash = or(this._value.toString())), this._hash;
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
            return this.is(0) ? i.box(t) : typeof t == "number" ? t === 0 ? this : typeof this._value == "number" ? i.number(this._value + t) : i.number(this._value.add(t)) : t.numericValue !== null ? typeof this._value == "number" ? typeof t.numericValue == "number" ? i.number(this._value + t.numericValue) : i.number(t.numericValue.add(this._value)) : i.number(this._value.add(t.numericValue)) : Ue(this, t.canonical);
          }
          mul(t) {
            if (this.is(1)) return this.engine.box(t);
            if (this.is(-1)) return this.engine.box(t).neg();
            let i = this.engine;
            return typeof t == "number" ? t === 1 ? this : t === 0 || this.is(0) ? this.engine.Zero : t === -1 ? this.neg() : i.number(typeof this._value == "number" ? this._value * t : this._value.mul(t)) : typeof this._value == "number" && typeof t == "number" ? i.number(this._value * t) : t instanceof Ge ? this.is(1) ? i.number(t) : this.is(-1) ? i.number(t.neg()) : i.number(t.mul(this._value)) : t.numericValue !== null ? i.number(i._numericValue(this._value).mul(t.numericValue)) : bt(this, t);
          }
          div(t) {
            return ps(this, t);
          }
          pow(t) {
            return ut(this, t, { numericApproximation: !1 });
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
              if (F(r.type, "integer")) return this.engine.number(r);
            }
            return this.engine._fn("Root", [this, this.engine.box(t)]);
          }
          sqrt() {
            return typeof this._value == "number" ? this._value === 0 || this._value === 1 ? this : this._value === -1 ? this.engine.I : this._value > 0 && Number.isInteger(this._value) && this._value < de ? this.engine.number(this.engine._numericValue({ radical: this._value })) : this.engine.number(this.engine._numericValue(this._value).sqrt()) : this.is(0) || this.is(1) ? this : this.engine.number(this._value.sqrt());
          }
          ln(t) {
            let i = t ? this.engine.box(t) : void 0;
            if (this.is(0)) return this.engine.NegativeInfinity;
            if (i && this.isSame(i)) return this.engine.One;
            if ((!i || i.symbol === "ExponentialE") && this.symbol === "ExponentialE") return this.engine.One;
            let r = this.re;
            if (Number.isInteger(r) && r > 0) {
              let n = this.engine, [a, s] = _a(r, 3);
              if (a !== 1) return n.number(a).ln(i).mul(3).add(n.number(s).ln(i));
              if ([a, s] = _a(r, 2), a !== 1) return n.number(a).ln(i).mul(2).add(n.number(s).ln(i));
            }
            return i && i.isInteger ? typeof this._value == "number" ? this.engine.number(Math.log(this._value) / Math.log(i.re)) : this.engine.number(this._value.ln(i.re)) : i === void 0 ? typeof this._value == "number" ? this.engine.number(Math.log(this._value)) : this.engine.number(this._value.ln()) : this.engine._fn("Ln", [this]);
          }
          get value() {
            return this;
          }
          get type() {
            return typeof this._value == "number" ? Number.isNaN(this._value) ? Y.number : Number.isFinite(this._value) ? Number.isInteger(this._value) ? Y.finite_integer : Y.finite_real : Y.non_finite_number : new Y(this._value.type, this.engine._typeResolver);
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
            return ((r = Or(this.structural, t, i).at(-1)) == null ? void 0 : r.value) ?? null;
          }
          match(t, i) {
            return Ps(this.structural, t, i);
          }
          get isPositive() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value > 0 : Ls(this.sgn);
          }
          get isNonNegative() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value >= 0 : zs(this.sgn);
          }
          get isNegative() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value < 0 : Fs(this.sgn);
          }
          get isNonPositive() {
            return typeof this._value == "number" ? !Number.isNaN(this._value) && this._value <= 0 : Rs(this.sgn);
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
            return typeof this._value == "number" ? Number.isInteger(this._value) : F(this._value.type, "integer");
          }
          get isRational() {
            return typeof this._value == "number" ? Number.isInteger(this._value) : F(this._value.type, "rational");
          }
          get isReal() {
            return typeof this._value == "number" ? !0 : F(this._value.type, "real");
          }
          is(t) {
            return typeof t == "number" ? typeof this._value == "number" ? Object.is(this._value, t) : this._value.isNaN ? Object.is(t, NaN) : this._value.eq(t) : typeof t == "bigint" ? typeof this._value == "number" ? Je(this._value) === t : this._value.eq(this.engine._numericValue(t)) : typeof t == "boolean" ? !1 : this.isSame(t);
          }
          get canonical() {
            return this;
          }
          get isStructural() {
            return typeof this._value == "number" || this.type.matches("rational") ? !0 : !(this._value instanceof tt);
          }
          get structural() {
            return this.isStructural ? this : this.engine.box(this.json, { canonical: !1, structural: !0 });
          }
          toNumericValue() {
            let t = this._value;
            return typeof t == "number" ? [this.engine._numericValue(t), this.engine.One] : [t, this.engine.One];
          }
          simplify(t) {
            return Ur(this.structural, t).at(-1).value ?? this;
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
        function Bs(e, t) {
          if (t == null) return NaN;
          if (t instanceof Ge) return t;
          if (typeof t == "number") return Number.isInteger(t) && t >= -de && t <= de || !Number.isFinite(t) ? t : e._numericValue(t);
          if (t instanceof he) {
            let i = t.toNumber();
            return t.isInteger() && Math.abs(i) <= de ? i : t.isNaN() ? NaN : t.isFinite() ? e._numericValue(t) : i > 0 ? 1 / 0 : -1 / 0;
          }
          if (typeof t == "bigint") return t >= -de && t <= de ? Number(t) : e._numericValue(t);
          if (t instanceof j) return t.im === 0 ? Bs(e, t.re) : t.isNaN() ? NaN : !t.isFinite() && t.im === 0 ? t.re > 0 ? 1 / 0 : -1 / 0 : e._numericValue({ re: t.re, im: t.im });
          if (typeof t == "object" && "num" in t) {
            if (typeof t.num == "number") return Bs(e, t.num);
            if (typeof t.num != "string") throw new Error("MathJSON `num` property should be a string of digits");
            return cc(e, t.num);
          }
          if (typeof t == "string") return cc(e, t);
          if (t[1] == 0) return NaN;
          if (typeof t[1] == "number" && !Number.isFinite(t[1])) return Number.isFinite(t[0]) ? 0 : NaN;
          if (typeof t[0] == "number" && !Number.isFinite(t[0])) {
            let i = t[0] > 0 ? 1 : -1;
            return t[0] > 0 ? i > 0 ? 1 / 0 : -1 / 0 : t[0] < 0 ? i > 0 ? -1 / 0 : 1 / 0 : NaN;
          }
          return e._numericValue(t);
        }
        function cc(e, t) {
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
          let i = Je(t);
          return i !== null ? i >= -de && i <= de ? Number(i) : e._numericValue(i) : e._numericValue(e.bignum(t));
        }
        var aa = class extends We {
          constructor(t, i, r) {
            super(t, r == null ? void 0 : r.metadata);
            b(this, "_hash");
            b(this, "_id");
            b(this, "_def");
            yt(i), `${i}${$i(i)}`, this._id = i, this._def = r == null ? void 0 : r.def;
          }
          get json() {
            return Xt(this._id) ? this._id : { sym: this._id };
          }
          get hash() {
            return this._hash ?? (this._hash = or(this._id)), this._hash;
          }
          get isPure() {
            return !0;
          }
          get isConstant() {
            let t = this._def;
            return (Re(t) && (t == null ? void 0 : t.value.isConstant)) ?? !1;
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
            return t === !0 ? this.symbol === "True" || ((i = this.value) == null ? void 0 : i.symbol) === "True" : t === !1 ? this.symbol === "False" || ((r = this.value) == null ? void 0 : r.symbol) === "False" : t instanceof We && t.symbol ? this.symbol === t.symbol : ((n = this.value) == null ? void 0 : n.is(t instanceof We ? t.value : t)) ?? !1;
          }
          toNumericValue() {
            this.isCanonical;
            let t = this.engine;
            return this.symbol === "ImaginaryUnit" ? [t._numericValue({ re: 0, im: 1 }), t.One] : this.symbol === "PositiveInfinity" || this.isInfinity && this.isPositive ? [t._numericValue(1 / 0), t.One] : this.symbol === "NegativeInfinity" || this.isInfinity && this.isNegative ? [t._numericValue(-1 / 0), t.One] : this.symbol === "NaN" ? [t._numericValue(NaN), t.One] : [t._numericValue(1), this];
          }
          neg() {
            return Rr(this);
          }
          inv() {
            return this.engine._fn("Divide", [this.engine.One, this]);
          }
          abs() {
            return this.isNonNegative ? this : this.isNonPositive ? this.neg() : this.engine._fn("Abs", [this]);
          }
          add(t) {
            return t === 0 ? this : Ue(this, this.engine.box(t));
          }
          mul(t) {
            if (t === 1) return this;
            if (t === -1) return this.neg();
            if (t === 0 && !this.isNaN) return this.engine.Zero;
            if (t instanceof Ge) {
              if (t.isOne) return this;
              if (t.isNegativeOne) return this.neg();
              if (t.isZero && !this.isNaN) return this.engine.Zero;
            }
            return bt(this, this.engine.box(t));
          }
          div(t) {
            return ps(this, t);
          }
          pow(t) {
            return ut(this, t, { numericApproximation: !1 });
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
            let i = hs(t);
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
            if (Re(this._def)) return this._def.value;
          }
          get operatorDefinition() {
            if (Oe(this._def)) return this._def.operator;
          }
          infer(t, i = "narrow") {
            if (!this._def) return !1;
            let r = this._def;
            if (Re(r)) return r.value.inferredType || r.value.type.isUnknown ? (r.value.isConstant, r.value.type = this.engine.type(i === "widen" ? lt(r.value.type.type, t) : un(r.value.type.type, t)), !0) : !1;
            if (Oe(r)) {
              let n = this.engine.type(i === "widen" ? lt(r.operator.signature.type, t) : un(r.operator.signature.type, t));
              return n.matches("function") ? (r.operator.signature = n, !0) : (delete r.operator, r.value = { value: { type: n } }, !0);
            }
            return !1;
          }
          get _value() {
            if (!(!this._def || Oe(this._def))) return this._def.value.isConstant ? this._def.value.value : this.engine._getSymbolValue(this._id);
          }
          get value() {
            return Oe(this._def) ? this.engine._fn("Operator", [this.engine.string(this._id)]) : this._value;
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
            if (Re(this._def) && this._def.value.isConstant) throw new Error(`The value of the constant "${this._id}" cannot be changed`);
            i._setSymbolValue(this._id, r);
          }
          get type() {
            let t = this._def;
            return Re(t) ? t.value.type : Oe(t) ? t.operator.signature : Y.unknown;
          }
          set type(t) {
            if (!this._def) throw new Error(`Cannot set type of non-canonical symbol "${this._id}"`);
            if (this._id[0] === "_") throw new Error(`The type of the wildcard "${this._id}" cannot be changed`);
            this.engine.forget(this._id), typeof t == "string" ? t = ce(t) : t instanceof Y && (t = t.type), t === "function" || To(t) ? Oe(this._def) ? this._def.operator.signature = t : (delete this._def.value, this._def.operator = { signature: t }) : Oe(this._def) ? (delete this._def.operator, this._def.value = { type: t }) : this._def.value.type = t;
          }
          has(t) {
            return typeof t == "string" ? this._id === t : t.includes(this._id);
          }
          match(t, i) {
            return Ps(this, t, i);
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
            return Ls(this.sgn);
          }
          get isNonPositive() {
            return Rs(this.sgn);
          }
          get isNegative() {
            return Fs(this.sgn);
          }
          get isNonNegative() {
            return zs(this.sgn);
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
            return ((i = Ur(this, t).at(-1)) == null ? void 0 : i.value) ?? this;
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
            return ((r = Or(this, t, i).at(-1)) == null ? void 0 : r.value) ?? null;
          }
          subs(t, i) {
            let r = (i == null ? void 0 : i.canonical) ?? this.isCanonical;
            return t[this._id] === void 0 ? r ? this.canonical : this : this.engine.box(t[this._id], { canonical: r });
          }
          get _asCollection() {
            if (Re(this._def)) return this._def.value.collection;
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
        }, $g = ["\\varphi -> \\frac{1+\\sqrt{5}}{2}", Cg, qg, (e) => {
          let t = Wt(e);
          return t ? { value: t, because: "expand" } : void 0;
        }, (e) => {
          if (e.operator === "Add") return { value: Ue(...e.ops.map((t) => t.canonical.simplify())), because: "addition" };
        }, (e) => {
          if (e.operator === "Negate") return { value: e.op1.neg(), because: "negation" };
        }, (e) => {
          if (e.operator === "Multiply") return { value: bt(...e.ops.map((t) => t.canonical.simplify())), because: "multiplication" };
        }, (e) => {
          if (e.operator === "Divide") return { value: e.op1.div(e.op2), because: "division" };
          if (e.operator === "Rational" && e.nops === 2) return { value: e.op1.div(e.op2), because: "rational" };
        }, (e) => {
          if (!e.op1.isNumberLiteral) return;
          if (e.operator === "Sqrt") {
            if (e.op1.isNegative) return { value: e.engine.box(["Multiply", ["Sqrt", e.op1.neg()], "ImaginaryUnit"]).simplify(), because: "sqrt" };
            let r = e.op1.sqrt();
            return fc(r.numericValue) ? { value: r, because: "sqrt" } : void 0;
          }
          let t = e.op1, i = e.op2;
          if (i.isNumberLiteral && t.isInteger && i.isInteger && t.re < de && i.re < de) {
            if (e.operator === "Power") return { value: e.op1.pow(e.op2), because: "power" };
            if (e.operator === "Root") {
              let r = e.op1.root(e.op2);
              if (fc(r.numericValue)) return { value: e.op1.root(e.op2), because: "root" };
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
          if (!Yu(e)) return;
          let t = Is(e.operator, e.op1);
          if (t) return { value: t, because: "constructible value" };
        }, (e) => {
          if (e.operator !== "InverseFunction") return;
          let t = Ms(e.engine, e.ops);
          if (t) return { value: t, because: "inverse function" };
        }, (e) => {
          if (e.operator !== "Arctan2") return;
          let [t, i] = e.ops, r = e.engine;
          return t.isFinite === !1 && i.isFinite === !1 ? { value: r.NaN, because: "arctan2" } : t.is(0) && i.is(0) ? { value: r.Zero, because: "arctan2" } : i.isFinite === !1 ? { value: i.isPositive ? r.Zero : r.Pi, because: "arctan2" } : t.isFinite === !1 ? { value: t.isPositive ? r.Pi.div(2) : r.Pi.div(-2), because: "arctan2" } : t.is(0) ? { value: i.isPositive ? r.Zero : r.Pi, because: "arctan2" } : { value: r.function("Arctan", [t.div(i)]).simplify(), because: "arctan2" };
        }, "\\arcsinh(x) -> \\ln(x+\\sqrt{x^2+1})", "\\arccosh(x) -> \\ln(x+\\sqrt{x^2-1})", "\\arctanh(x) -> \\frac{1}{2}\\ln(\\frac{1+x}{1-x})", "\\arccoth(x) -> \\frac{1}{2}\\ln(\\frac{x+1}{x-1})", "\\arcsech(x) -> \\ln(\\frac{1+\\sqrt{1-x^2}}{x})", "\\arccsch(x) -> \\ln(\\frac{1}{x} + \\sqrt{\\frac{1}{x^2}+1})", Rd];
        function Cg(e) {
          let t = e.operator;
          if (!Wi(t) && !Nn(t)) return;
          let i = e, r = e.engine, n = e.op1.simplify(), a = e.op2.simplify();
          if (e = r.function(e.operator, [n, a]), e = jr(e) ?? e, Di(e.operator), e.nops === 2 && !e.op2.is(0)) {
            let s = jr(r.function(e.operator, [e.op1.sub(e.op2), r.Zero]));
            r.costFunction(s) < r.costFunction(e) && (e = s);
          }
          if (!e.isSame(i)) return { value: e, because: "simplify-relational-operator" };
        }
        function qg(e) {
          return e.operator !== "List" || !e.ops.every((t) => Nn(t.operator) || Wi(t.operator)) ? void 0 : { value: e.engine.function("List", e.ops.map((t) => t.simplify())), because: "simplify-system-of-equations" };
        }
        function fc(e) {
          return e === null ? !1 : typeof e == "number" ? Number.isInteger(e) : e.isExact;
        }
        function Dg(e) {
          if (e.operator === "Element") return zg(e);
          if (e.operator === "Equal") return Pg(e);
          if (Wi(e.operator)) return Lg(e);
          throw new Error("Unsupported assumption. Use `Element`, `Equal` or an inequality");
        }
        function Pg(e) {
          e.operator;
          let t = e.unknowns;
          if (t.length === 0) {
            let n = e.evaluate();
            return n.symbol === "True" ? "tautology" : n.symbol === "False" ? "contradiction" : (e.canonical.evaluate(), "not-a-predicate");
          }
          let i = e.engine, r = e.op1.symbol;
          if (r && !Rg(i, r) && !e.op2.has(r)) {
            let n = e.op2.evaluate();
            if (!n.isValid) return "not-a-predicate";
            let a = i.lookupDefinition(r);
            return !a || !Re(a) ? (i.declare(r, { value: n }), "ok") : a.value.type && !n.type.matches(a.value.type) && !a.value.inferredType ? "contradiction" : "ok";
          }
          if (t.length === 1) {
            let n = t[0], a = ic(e, n);
            a.length === 0 && i.context.assumptions.set(i.function("Equal", [e.op1.sub(e.op2), 0]), !0);
            let s = a.length === 1 ? a[0] : i.function("List", a), o = i.lookupDefinition(n);
            return !o || !Re(o) ? (i.declare(n, { value: s }), "ok") : o.value.type && !a.every((l) => !l.type || s.type.matches(l.type)) ? "contradiction" : "ok";
          }
          return i.context.assumptions.set(e, !0), "ok";
        }
        function Lg(e) {
          let t = e.engine, i = "", r, n;
          if (e.operator === "Less" ? (r = e.op1, n = e.op2, i = "<") : e.operator === "LessEqual" ? (r = e.op1, n = e.op2, i = "<=") : e.operator === "Greater" ? (r = e.op2, n = e.op1, i = "<") : e.operator === "GreaterEqual" && (r = e.op2, n = e.op1, i = "<="), !i) return "internal-error";
          let a = r.sub(n), s = t.box([i === "<" ? "Less" : "LessEqual", a, 0]).evaluate();
          if (s.symbol === "True") return "tautology";
          if (s.symbol === "False") return "contradiction";
          let o = s.unknowns;
          return o.length === 0 ? "not-a-predicate" : (o.length === 1 && (t.lookupDefinition(o[0]) || t.declare(o[0], { type: "real" })), s.operator === "Less" || s.operator, t.context.assumptions.set(s, !0), "ok");
        }
        function zg(e) {
          var n, a;
          e.operator;
          let t = e.engine, i = Fg(e.op1);
          if (i.length === 1) {
            let s = e.op2.evaluate();
            if (!s.isValid) return "not-a-predicate";
            let o = ms(s);
            if (o === "unknown") throw new Error(`Invalid domain "${s.toString()}"`);
            return t.declare(i[0], o), "ok";
          }
          if (e.op1.symbol && pc(t, e.op1.symbol)) {
            let s = e.op2.evaluate();
            if (!s.isValid) return "not-a-predicate";
            let o = ms(s);
            (a = (n = t.context) == null ? void 0 : n.lexicalScope) != null && a.bindings.has(e.op1.symbol) || t.declare(e.op1.symbol, ms(s));
            let l = t.lookupDefinition(e.op1.symbol);
            return Re(l) ? l.value.type && !F(o, l.value.type.type) ? "contradiction" : (l.value.type = new Y(o, t._typeResolver), "ok") : Oe(l) ? F(o, gi(l.operator.signature.type)) ? "ok" : "contradiction" : "not-a-predicate";
          }
          if (i.length > 0) return t.context.assumptions.set(e, !0), "ok";
          let r = e.evaluate();
          return r.symbol === "True" ? "tautology" : r.symbol === "False" ? "contradiction" : "not-a-predicate";
        }
        function pc(e, t) {
          return e.lookupDefinition(t) !== void 0;
        }
        function Fg(e) {
          return e.symbols.filter((t) => !pc(e.engine, t));
        }
        function Rg(e, t) {
          let i = e.lookupDefinition(t);
          return i ? !!(Re(i) && i.value.isConstant || e._getSymbolValue(t) !== void 0) : !1;
        }
        var hc = (Nc = Symbol.toStringTag, Ai = class {
          constructor(t) {
            b(this, "True");
            b(this, "False");
            b(this, "Pi");
            b(this, "E");
            b(this, "Nothing");
            b(this, "Zero");
            b(this, "One");
            b(this, "Half");
            b(this, "NegativeOne");
            b(this, "Two");
            b(this, "I");
            b(this, "NaN");
            b(this, "PositiveInfinity");
            b(this, "NegativeInfinity");
            b(this, "ComplexInfinity");
            b(this, "decimalSeparator", ".");
            b(this, "_BIGNUM_NAN");
            b(this, "_BIGNUM_ZERO");
            b(this, "_BIGNUM_ONE");
            b(this, "_BIGNUM_TWO");
            b(this, "_BIGNUM_HALF");
            b(this, "_BIGNUM_PI");
            b(this, "_BIGNUM_NEGATIVE_ONE");
            b(this, "_precision");
            b(this, "_angularUnit");
            b(this, "_tolerance");
            b(this, "_bignumTolerance");
            b(this, "_negBignumTolerance");
            b(this, "__cache", {});
            b(this, "_configurationChangeTracker", new vp());
            b(this, "_cost");
            b(this, "_commonSymbols", { Pi: null, True: null, False: null, All: null, Nothing: null, None: null, Undefined: null, ImaginaryUnit: null, ExponentialE: null });
            b(this, "_commonNumbers", { "-5": null, "-4": null, "-3": null, "-2": null, 2: null, 3: null, 4: null, 5: null, 6: null, 7: null, 8: null, 9: null, 10: null, 11: null, 12: null, 36: null });
            b(this, "_evalContextStack", []);
            b(this, "_generation", 0);
            b(this, "strict");
            b(this, "deadline");
            b(this, "_latexDictionaryInput");
            b(this, "__indexedLatexDictionary");
            b(this, "_bignum");
            b(this, Nc, "ComputeEngine");
            b(this, "_timeLimit", 2e3);
            b(this, "_deadline");
            b(this, "_iterationLimit", 1024);
            b(this, "_recursionLimit", 1024);
            if (t !== void 0 && typeof t != "object") throw Error("Unexpected argument");
            this.strict = !0;
            let i = (t == null ? void 0 : t.precision) ?? $o;
            i === "machine" && (i = Math.floor(Ci)), this._bignum = he.clone({ precision: i }), this._precision = i, this.tolerance = (t == null ? void 0 : t.tolerance) ?? "auto", this._angularUnit = "rad", this.Zero = new At(this, 0), this.One = new At(this, 1), this.Half = new At(this, { rational: [1, 2] }), this.NegativeOne = new At(this, -1), this.Two = new At(this, 2), this.NaN = new At(this, Number.NaN), this.PositiveInfinity = new At(this, Number.POSITIVE_INFINITY), this.NegativeInfinity = new At(this, Number.NEGATIVE_INFINITY), this.I = new At(this, { im: 1 }), this.ComplexInfinity = new At(this, { re: 1 / 0, im: 1 / 0 }), this._reset(), this.pushScope(void 0, "system"), this.declareType("limits", "expression<Limits>");
            for (let n of Ai.getStandardLibrary("domains")) ec(this, n);
            let r = (t == null ? void 0 : t.ids) ?? Ai.getStandardLibrary();
            for (let n of r) ec(this, n);
            for (let n of Object.keys(this._commonSymbols)) this._commonSymbols[n] = new aa(this, n, { def: this.lookupDefinition(n) });
            this.True = this._commonSymbols.True, this.False = this._commonSymbols.False, this.Pi = this._commonSymbols.Pi, this.E = this._commonSymbols.ExponentialE, this.Nothing = this._commonSymbols.Nothing, this.pushScope(void 0, "global"), yp(this);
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
            if (!dp(t)) throw Error(`The type name "${t}" is invalid`);
            let n = this.context.lexicalScope;
            if ((s = n.types) != null && s[t]) throw Error(`The type "${t}" is already defined in the current scope`);
            n.types ?? (n.types = {}), r ?? (r = !1), n.types[t] = { kind: "reference", name: t, alias: r, def: void 0 };
            let a = i instanceof Y ? i.type : typeof i == "string" ? ce(i, this._typeResolver) : i;
            n.types[t].def = a;
          }
          get trace() {
            return this._evalContextStack.map((t) => t.name).filter((t) => t !== void 0).reverse();
          }
          static getStandardLibrary(t = "all") {
            return Xu(t);
          }
          static getLatexDictionary(t = "all") {
            return Eh(t);
          }
          toJSON() {
            return "[ComputeEngine]";
          }
          get latexDictionary() {
            return this._latexDictionaryInput ?? Ai.getLatexDictionary();
          }
          set latexDictionary(t) {
            this._latexDictionaryInput = t, this.__indexedLatexDictionary = cl(t, (i) => {
              throw Error(typeof i.message == "string" ? i.message : i.message.join(","));
            });
          }
          get _indexedLatexDictionary() {
            return this.__indexedLatexDictionary ?? (this.__indexedLatexDictionary = cl(this.latexDictionary, (t) => console.error(t))), this.__indexedLatexDictionary;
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
            t === "machine" && (t = Ci), t === "auto" && (t = $o);
            let i = this._precision;
            if (t !== i) {
              if (typeof t != "number" || t <= 0) throw Error('Expected "machine" or a positive number');
              this._precision = Math.max(t, Ci), this._bignum = this._bignum.config({ precision: this._precision }), this.tolerance = "auto", this._reset();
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
            t === "auto" && (t = Co), (!Number.isFinite(t) || t < 0) && (t = Math.pow(10, -this._precision + 2)), this._tolerance = t, this._bignumTolerance = this.bignum(t), this._negBignumTolerance = this.bignum(-t);
          }
          chop(t) {
            return typeof t == "number" ? Math.abs(t) <= this._tolerance ? 0 : t : t instanceof he ? t.isPositive() && t.lte(this._bignumTolerance) || t.isNegative() && t.gte(this._negBignumTolerance) || t.isZero() ? 0 : t : t instanceof j && Math.abs(t.re) <= this._tolerance && Math.abs(t.im) <= this._tolerance ? 0 : t;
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
            return t instanceof he && (t = t.toNumber()), i instanceof he && (i = i.toNumber()), new j(t, i);
          }
          _numericValue(t) {
            if (t instanceof Ge) return t.asExact ?? t;
            let i = (n) => this.bignum(n), r = this._precision > Ci ? (n) => new ls(n, i) : (n) => new us(n, i);
            if (typeof t == "number") return Number.isInteger(t) ? new tt(t, r, i) : r(t);
            if (typeof t == "bigint") return new tt(t, r, i);
            if (Ki(t)) return new tt({ rational: t }, r, i);
            if (t instanceof he) return t.isInteger() && t.e <= Tp ? new tt(Je(t.toString()), r, i) : r(t);
            if (t instanceof j) return t.im === 0 ? this._numericValue(t.re) : r({ re: t.re, im: t.im });
            if ("im" in t || "re" in t) return t.im !== void 0 && t.im !== 0 ? r(t) : t.re instanceof he && t.re.isInteger() ? new tt({ rational: [Je(t.re.toString()), BigInt(1)] }, r, i) : typeof t.re == "number" && Number.isInteger(t.re) ? new tt({ rational: [t.re, 1] }, r, i) : r(t);
            if ("radical" in t || "rational" in t) {
              if (t.radical !== void 0 && (!Number.isInteger(t.radical) || t.radical >= de)) throw Error("Unexpected value for radical part:" + t.radical);
              return t.rational && Pe(t.rational) && (!Number.isInteger(t.rational[0]) || !Number.isInteger(t.rational[1])) ? r(t) : new tt(t, r, i);
            }
            throw Error("Unexpected value");
          }
          get costFunction() {
            return this._cost ?? tc;
          }
          set costFunction(t) {
            typeof t != "function" && (this._cost = tc), this._cost = t;
          }
          lookupDefinition(t) {
            return xl(t, this.context.lexicalScope);
          }
          _declareSymbolValue(t, i, r) {
            r ?? (r = this.context.lexicalScope), r.bindings.set(t, { value: new ar(this, t, { type: "unknown", inferred: !0 }) });
            let n = r.bindings.get(t);
            return Gn(this, t, n, i), r === this.context.lexicalScope && Re(n) && n.value.value && !n.value.isConstant && (this.context.values[t] = n.value.value), this._generation += 1, n;
          }
          _declareSymbolOperator(t, i, r) {
            r ?? (r = this.context.lexicalScope), r.bindings.set(t, { value: new ar(this, t, { type: "function" }) });
            let n = r.bindings.get(t);
            return Gn(this, t, n, i), this._generation += 1, n;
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
            for (let [a, s] of t.bindings.entries()) Re(s) && !s.value.isConstant && (r[a] = s.value.value);
            this._evalContextStack.push({ lexicalScope: t, name: i, assumptions: new uc(((n = this.context) == null ? void 0 : n.assumptions) ?? []), values: r });
          }
          _popEvalContext() {
            this._evalContextStack.pop();
          }
          _inScope(t, i) {
            if (!t) return i();
            this._evalContextStack.push({ lexicalScope: t, name: "", assumptions: new uc([]), values: {} });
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
              i === 0 ? console.group(`${ma}${oo}${r.name}${mt}`) : console.groupCollapsed(`${ma}${oo}${r.name}${mt} ${vr}(${i})${mt}`);
              let n = [...r.assumptions.entries()].map(([s, o]) => `${s}: ${o}`);
              if (n.length > 0) {
                console.groupCollapsed(`${ma}${n.length} assumptions${mt}`);
                for (let s of n) console.info(s);
                console.groupEnd();
              }
              let a = Object.entries(r.values);
              if (a.length + r.lexicalScope.bindings.size === 0) {
                console.groupEnd(), i += 1;
                continue;
              }
              for (let [s, o] of a) r.lexicalScope.bindings.has(s) ? console.info(gc(s, r.lexicalScope.bindings.get(s), o)) : console.info(o === void 0 ? `${nn}${s}${mt}: ${vr}undefined${mt}` : `${nn}${s}${mt}: ${vr}${o.toString()}${mt}`);
              for (let [s, o] of r.lexicalScope.bindings) s in r.values || console.info(gc(s, o));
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
            if (typeof n != "string" || n.length === 0 || !yt(n)) throw new Error(`Invalid symbol "${n}": ${$i(n)}`);
            if (r ?? (r = this.context.lexicalScope), r.bindings.has(n)) throw new Error(`The symbol "${n}" is already declared in this scope`);
            let a = i;
            if (ys(a)) return this._declareSymbolValue(n, a, r), this;
            if (gs(a)) return this._declareSymbolOperator(n, a, r), this;
            {
              let s = ce(a, this._typeResolver);
              if (!cn(s)) throw Error([`Invalid argument for "${n}"`, JSON.stringify(a, void 0, 4), "Use a type, a `OperatorDefinition` or a `ValueDefinition`"].join(`
|   `));
              this._declareSymbolValue(n, { type: s }, r);
            }
            return this;
          }
          lookupContext(t) {
            if (t.length === 0 || !yt(t)) throw Error(`Invalid symbol "${t}": ${$i(t)}}`);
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
            if (Oe(n)) {
              if (mc(this, i)) throw Error(`Cannot change the operator "${r}" to a value`);
              let o = dc(this, i);
              if (!o) throw Error(`Cannot change the operator "${r}" to a value`);
              return Gn(this, r, n, o), this;
            }
            let a = mc(this, i);
            if (a !== void 0) {
              if (!n) return this._declareSymbolValue(r, { value: a }), this;
              if (n.value.isConstant) throw Error(`Cannot assign a value to the constant "${r}"`);
              return n.value.inferredType && (n.value.type = this.type(lt(n.value.type.type, a.type.type))), this._setSymbolValue(r, a), this;
            }
            let s = dc(this, i);
            if (s === void 0) throw Error(`Invalid definition for symbol "${r}"`);
            return n ? (Gn(this, r, n, s), this._setSymbolValue(r, void 0)) : this.declare(r, s), this;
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
            return Ht(this, t, i);
          }
          function(t, i, r) {
            return Vs(this, t, i, r);
          }
          error(t, i) {
            let r;
            typeof t == "string" ? r = this.string(t) : r = this.function("ErrorCode", t.map((s) => this.string(s)));
            let n;
            i && Ea(i) ? n = this.function("LatexString", [this.string(Tr(i))]) : typeof i == "string" && i.length > 0 && (n = this.string(i));
            let a = [this.box(r)];
            return n && a.push(n), this.function("Error", a);
          }
          typeError(t, i, r) {
            return i ? this.error(["incompatible-type", xe(t), i.toString()], r) : this.error(["incompatible-type", xe(t)], r);
          }
          hold(t) {
            return this._fn("Hold", [this.box(t, { canonical: !1 })]);
          }
          tuple(...t) {
            return new Ye(this, "Tuple", t.map((i) => typeof i == "number" ? this.number(i) : i.canonical), { canonical: !0 });
          }
          type(t) {
            return t instanceof Y ? t : new Y(t, this._typeResolver);
          }
          string(t, i) {
            return new na(this, t, i);
          }
          symbol(t, i) {
            let r = (i == null ? void 0 : i.canonical) ?? !0;
            t = t.normalize();
            let n = t.toLowerCase();
            if (n === "infinity" || n === "+infinity") return this.PositiveInfinity;
            if (n === "-infinity") return this.NegativeInfinity;
            if (this.strict && !yt(t)) return this.error(["invalid-symbol", $i(t)], t);
            if (!r) return new aa(this, t);
            let a = this._commonSymbols[t];
            if (a) return a;
            let s = this.lookupDefinition(t);
            return Re(s) && s.value.holdUntil === "never" ? s.value.value ?? this.Nothing : s ? new aa(this, t, { def: s }) : (s = this._declareSymbolValue(t, { type: "unknown", inferred: !0 }), new aa(this, t, { def: s }));
          }
          number(t, i) {
            var a;
            let r = i == null ? void 0 : i.metadata, n = !1;
            if ((!i || i.canonical === void 0 || i.canonical === "Number" || i.canonical === !0 || Array.isArray(i.canonical) && i.canonical.includes("Number")) && (n = !0), !n && Ki(t)) return this._fn("Rational", [this.number(t[0]), this.number(t[1])], { ...r, canonical: !1 });
            if (t = Bs(this, t), r === void 0) {
              if (typeof t == "number") {
                let s = t;
                if (s === 1) return this.One;
                if (s === 0) return this.Zero;
                if (s === -1) return this.NegativeOne;
                if (s === 2) return this.Two;
                if (Number.isInteger(s) && this._commonNumbers[s] !== void 0) return (a = this._commonNumbers)[s] ?? (a[s] = new At(this, t)), this._commonNumbers[s];
                if (Number.isNaN(s)) return this.NaN;
                if (!Number.isFinite(s)) return s < 0 ? this.NegativeInfinity : this.PositiveInfinity;
              } else if (t instanceof Ge) {
                if (t.isZero) return this.Zero;
                if (t.isOne) return this.One;
                if (t.isNegativeOne) return this.NegativeOne;
                if (t.isNaN) return this.NaN;
                if (t.isNegativeInfinity) return this.NegativeInfinity;
                if (t.isPositiveInfinity) return this.PositiveInfinity;
              }
            }
            return new At(this, t, { metadata: r });
          }
          rules(t, i) {
            return Wn(this, t, i);
          }
          getRuleSet(t) {
            if (t ?? (t = "standard-simplification"), t === "standard-simplification") return this._cache("standard-simplification-rules", () => Wn(this, $g, { canonical: !0 }));
            if (t === "solve-univariate") return this._cache("univariate-roots-rules", () => Wn(this, pg));
            if (t === "harmonization") return this._cache("harmonization-rules", () => Wn(this, hg));
          }
          _fn(t, i, r) {
            let n = (r == null ? void 0 : r.canonical) ?? !0;
            return new Ye(this, t, i, { ...r, canonical: n });
          }
          parse(t, i) {
            if (t == null) return null;
            if (typeof t != "string") throw Error("ce.parse(): expected a LaTeX string");
            let r = { imaginaryUnit: "\\imaginaryI", positiveInfinity: "\\infty", negativeInfinity: "-\\infty", notANumber: "\\operatorname{NaN}", decimalSeparator: this.decimalSeparator, digitGroup: 3, digitGroupSeparator: "\\,", exponentProduct: "\\cdot", beginExponentMarker: "10^{", endExponentMarker: "}", truncationMarker: "\\ldots", repeatingDecimal: "auto", skipSpace: !0, parseNumbers: "auto", getSymbolType: (a) => {
              let s = this.lookupDefinition(a);
              return s ? Oe(s) ? s.operator.signature : Re(s) ? s.value.type : Y.unknown : Y.unknown;
            }, parseUnexpectedToken: (a, s) => null, preserveLatex: !1 }, n = Lh(Tr(t) ?? t, this._indexedLatexDictionary, { ...r, ...i });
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
              let i = Ea(t) ? this.parse(t, { canonical: !1 }) : this.box(t, { canonical: !1 });
              return this._generation += 1, Dg(i);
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
        }, Ai);
        function mc(e, t) {
          if (t == null || typeof t == "function") return;
          if (typeof t == "boolean") return t ? e.True : e.False;
          if (typeof t == "number" || typeof t == "bigint") return e.number(t);
          let i = e.box(t);
          if (!(i.unknowns.length > 0)) return i;
        }
        function dc(e, t) {
          if (typeof t == "function") return { evaluate: t, signature: "function" };
          if (t == null || typeof t == "boolean") return;
          let i = st(e.box(t));
          if (i !== void 0) return { evaluate: i, signature: "function" };
        }
        function gc(e, t, i) {
          var n;
          let r = "";
          if (Re(t)) {
            let a = [];
            t.value.holdUntil === "never" && a.push("(hold never)"), t.value.holdUntil === "N" && a.push("(hold until N)"), t.value.inferredType && a.push("inferred");
            let s = a.length > 0 ? ` ${a.join(" ")}` : "";
            r = `${nn}${e}${mt}:${s}`, t.value.isConstant ? (r += ` const ${t.value.type.toString()}`, t.value.value !== void 0 && (r += ` = ${(n = t.value.value) == null ? void 0 : n.toString()}`)) : r += ` ${t.value.type.toString()}`;
          } else if (Oe(t)) {
            let a = [];
            t.operator.inferredSignature && a.push("(inferred)");
            let s = a.length > 0 ? ` (${a.join(" ")})` : "";
            r = `${nn}${e}${mt}:${s} ${t.operator.signature.toString()}`;
            let o = [];
            t.operator.lazy && o.push("lazy"), t.operator.scoped && o.push("scoped"), t.operator.broadcastable && o.push("broadcastable"), t.operator.associative && o.push("associative"), t.operator.commutative && o.push("commutative"), t.operator.idempotent && o.push("idempotent"), t.operator.involution && o.push("involution"), t.operator.pure || o.push("not pure");
            let l = o.map((u) => `${vr}${u}${mt}`).join(" ");
            l.length > 0 && (r += `
   └ ${l}`);
          } else r = "unknown";
          return i && (i.isValid ? i.isCanonical ? r += ` = ${vr}${i.toString()}${mt}` : r += ` = ${Gf}${i.toString()}${mt} (not canonical)` : r += ` = ${jf}${i.toString()}${mt} (not valid)`), r;
        }
        var Og = "0.30.2";
        return globalThis[Symbol.for("io.cortexjs.compute-engine")] = { ComputeEngine: hc.prototype.constructor, version: "0.30.2" }, $(G);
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
      Object.assign(p, g), Object.defineProperty(p, "__esModule", { value: !0 });
    }));
  })(Hr, Hr.exports)), Hr.exports;
}
var jg = Gg();
const Ug = [
  [/\\(?:text|operatorname)\s*\{\s*ReLU\s*\}/gi, "\\operatorname{ReLU}"],
  [/\\(?:text|operatorname)\s*\{\s*relu\s*\}/gi, "\\operatorname{ReLU}"],
  [/\\(?:text|operatorname)\s*\{\s*sigmoid\s*\}/gi, "\\operatorname{sigmoid}"],
  [/\\(?:text|operatorname)\s*\{\s*det\s*\}/gi, "\\det"],
  [/\\(?:text|operatorname)\s*\{\s*sen\s*\}/gi, "\\sin"],
  [/\\(?:text|operatorname)\s*\{\s*tg\s*\}/gi, "\\tan"],
  [/\\(?:text|operatorname)\s*\{\s*max\s*\}/gi, "\\max"],
  [/\\(?:text|operatorname)\s*\{\s*min\s*\}/gi, "\\min"]
];
function Oc(y) {
  let c = y;
  for (const [p, g] of Ug)
    c = c.replace(p, g);
  return c;
}
function wc(y) {
  let c = kc(y, "\\operatorname{ReLU}", (p) => `\\max(0, ${p})`);
  return c = kc(
    c,
    "\\operatorname{sigmoid}",
    (p) => `\\frac{1}{1 + e^{-(${p})}}`
  ), c;
}
function kc(y, c, p) {
  let g = "", d = 0;
  for (; d < y.length; ) {
    const v = y.indexOf(c, d);
    if (v === -1) {
      g += y.slice(d);
      break;
    }
    g += y.slice(d, v);
    let w = v + c.length;
    for (; w < y.length && /\s/.test(y[w]); ) w++;
    if (y[w] === "(") {
      let _ = 1, E = w + 1;
      for (; E < y.length && _ > 0; )
        y[E] === "(" ? _++ : y[E] === ")" && _--, E++;
      if (_ === 0) {
        const C = y.slice(w + 1, E - 1);
        g += p(C), d = E;
        continue;
      }
    }
    g += c, d = v + c.length;
  }
  return g;
}
const Vc = {
  α: "\\alpha",
  β: "\\beta",
  γ: "\\gamma",
  δ: "\\delta",
  ε: "\\epsilon",
  ζ: "\\zeta",
  η: "\\eta",
  θ: "\\theta",
  ι: "\\iota",
  κ: "\\kappa",
  λ: "\\lambda",
  μ: "\\mu",
  ν: "\\nu",
  ξ: "\\xi",
  ρ: "\\rho",
  σ: "\\sigma",
  τ: "\\tau",
  υ: "\\upsilon",
  φ: "\\phi",
  χ: "\\chi",
  ψ: "\\psi",
  ω: "\\omega",
  Δ: "\\Delta",
  Θ: "\\Theta",
  Λ: "\\Lambda",
  Σ: "\\Sigma",
  Ω: "\\Omega",
  π: "\\pi"
}, Wg = new RegExp(`[${Object.keys(Vc).join("")}]`, "g");
function Jg(y) {
  return y.replace(Wg, (c) => `${Vc[c]} `);
}
function Hg(y) {
  let c = Jg(y);
  return c = c.replace(/ŷ/g, "\\hat{y}"), c = c.replace(/x̄/g, "\\bar{x}"), c = c.replace(/ȳ/g, "\\bar{y}"), c = c.replace(/ỹ/g, "\\tilde{y}"), c = c.replace(/([a-zA-Z])\u0302/g, "\\hat{$1}"), c = c.replace(/([a-zA-Z])\u0304/g, "\\bar{$1}"), c = c.replace(/([a-zA-Z])\u0303/g, "\\tilde{$1}"), c = c.replace(/\\(?:hat|widehat)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, "\\mathrm{mrwhat$1}"), c = c.replace(/\\(?:bar|overline)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, "\\mathrm{mrwbar$1}"), c = c.replace(/\\(?:tilde|widetilde)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, "\\mathrm{mrwtilde$1}"), c = c.replace(/\\(?:vec|overrightarrow)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, "\\mathrm{mrwvec$1}"), c = c.replace(/\b([a-zA-Z])\s*\^\s*(?:\*|\\ast|\{\s*(?:\*|\\ast)\s*\})/g, "\\mathrm{mrwstar$1}"), c = c.replace(
    /\b([a-zA-Z])\s*\^\s*\{\s*\(\s*([a-zA-Z0-9]+)\s*\)\s*\}/g,
    "\\mathrm{mrwlayer$1L$2}"
  ), c = c.replace(
    /\b([a-zA-Z])\s*\^\s*\{\s*\[\s*([a-zA-Z0-9]+)\s*\]\s*\}/g,
    "\\mathrm{mrwlayer$1B$2}"
  ), c = c.replace(
    /\b([a-zA-Z])\s*_\s*\{\s*([a-zA-Z0-9,\s]{2,})\s*\}/g,
    (p, g, d) => {
      const v = d.replace(/\s+/g, "").replace(/,/g, "C");
      return `\\mathrm{mrwsub${g}S${v}}`;
    }
  ), c;
}
function Kg(y) {
  const c = y.match(/\bmrw(?:what|bar|tilde|vec|star|layer|sub)[a-zA-Z0-9]+\b/g);
  return c ? Array.from(new Set(c)) : [];
}
function Sc(y) {
  if (y.startsWith("mrwhat")) return `\\hat{${y.slice(6)}}`;
  if (y.startsWith("mrwbar")) return `\\bar{${y.slice(6)}}`;
  if (y.startsWith("mrwtilde")) return `\\tilde{${y.slice(8)}}`;
  if (y.startsWith("mrwvec")) return `\\vec{${y.slice(6)}}`;
  if (y.startsWith("mrwstar")) return `${y.slice(7)}^*`;
  const c = y.match(/^mrwlayer([a-zA-Z])L([a-zA-Z0-9]+)$/);
  if (c) return `${c[1]}^{(${c[2]})}`;
  const p = y.match(/^mrwlayer([a-zA-Z])B([a-zA-Z0-9]+)$/);
  if (p) return `${p[1]}^{[${p[2]}]}`;
  const g = y.match(/^mrwsub([a-zA-Z])S([a-zA-Z0-9]+)$/);
  return g ? `${g[1]}_{${g[2].replace(/C/g, ",")}}` : y;
}
function Bc(y) {
  return y.replace(
    /\\mathrm\{(mrw(?:what|bar|tilde|vec|star|layer|sub)[a-zA-Z0-9]+)\}/g,
    (c, p) => Sc(p)
  ).replace(
    /\b(mrw(?:what|bar|tilde|vec|star|layer|sub)[a-zA-Z0-9]+)\b/g,
    (c) => Sc(c)
  );
}
const Tc = 2e3, js = /\\(?:text|textrm|textsf|texttt|mbox)\s*\{/g;
function Qg(y) {
  const c = (y ?? "").trim();
  if (!c) return [];
  const p = [];
  js.lastIndex = 0;
  let g;
  for (; (g = js.exec(c)) !== null; ) {
    const d = g.index + g[0].length;
    let v = 1, w = d;
    for (; w < c.length && v > 0; )
      c[w] === "{" && c[w - 1] !== "\\" ? v++ : c[w] === "}" && c[w - 1] !== "\\" && v--, w++;
    const _ = c.slice(d, v === 0 ? w - 1 : w).trim();
    _ && p.push(_), js.lastIndex = w;
  }
  return (/\\textasciicircum\b/.test(c) || /\\\^\{\}/.test(c) || /\\\^(?:\s|$)/.test(c)) && (p.some((d) => d.includes("^") || d.includes("textasciicircum")) || p.push("^ (acento literal)")), p;
}
function b0(y) {
  let c = (y ?? "").trim();
  if (!c) return "";
  let p = !0;
  for (; p; )
    p = !1, c = c.replace(/\\(?:text|textrm|textsf|texttt|mbox)\s*\{([^{}]*)\}/g, (g, d) => (p = !0, d));
  return c = c.replace(/\\textasciicircum\s*/g, "^"), c = c.replace(/\\\^\{\}\s*/g, "^"), c = c.replace(/\\\^\s+/g, "^"), c.replace(/\s+/g, " ").trim();
}
function dr(y, c) {
  let p = (y ?? "").trim();
  return p ? (p = Oc(p), p = Hg(p), p = p.replace(/\\left\s*([(\[{|])/g, "$1"), p = p.replace(/\\right\s*([)\]}|])/g, "$1"), p = p.replace(/\\left\s*\./g, ""), p = p.replace(/\\right\s*\./g, ""), p = p.replace(new RegExp("(?<!\\\\)\\\\(?:,|;|:|!|quad|qquad| )+", "g"), " "), p = p.replace(/\^\{\\prime\}/g, "'"), p = p.replace(/\^\\prime/g, "'"), p = p.replace(/\\prime/g, "'"), p = p.replace(/\\cdot/g, "\\cdot "), p = p.replace(/\\times/g, "\\cdot "), p = p.replace(/\\mathbin\{\/\}/g, "/"), p = p.replace(/\\slash\b/g, "/"), p = p.replace(/\\mathrm\{e\}/g, "e"), (c == null ? void 0 : c.decimalSeparator) === "," && (p = Yg(p, c.multiArgFunctions)), p.replace(/\s+/g, " ").trim()) : "";
}
function Yg(y, c) {
  let p = "", g = 0;
  const d = [];
  for (; g < y.length; ) {
    const v = y[g];
    if (v === "(") {
      const _ = y.slice(0, g).trimEnd().match(/([a-zA-Z]+)$/), E = !!(_ && (c != null && c.has(_[1])));
      d.push(E), p += v, g += 1;
      continue;
    }
    if (v === ")") {
      d.pop(), p += v, g += 1;
      continue;
    }
    if (v === ",") {
      const w = g > 0 ? y[g - 1] : "", _ = g + 1 < y.length ? y[g + 1] : "";
      if (!d.some(Boolean) && /\d/.test(w) && /\d/.test(_)) {
        p += ".", g += 1;
        continue;
      }
    }
    p += v, g += 1;
  }
  return p;
}
function Zc(y, c) {
  const p = (y ?? "").trim();
  if (!p)
    return { valid: !1, normalized: "", error: "Digite uma expressão matemática antes de adicionar." };
  if (p.length > Tc)
    return {
      valid: !1,
      normalized: "",
      error: `A expressão excede o limite de ${Tc} caracteres.`
    };
  const g = Oc(p), d = Qg(g);
  if (d.length > 0) {
    const A = d[0].slice(0, 40);
    return {
      valid: !1,
      normalized: p,
      error: `Parte da expressão ("${A}") está em texto comum em vez de fórmula matemática (ex.: ^ literal em vez de expoente). Redigite em modo matemático ou use o teclado virtual (⌨).`
    };
  }
  const v = dr(g, c), w = [], _ = { "(": ")", "{": "}", "[": "]" }, E = /* @__PURE__ */ new Set([")", "}", "]"]);
  for (let A = 0; A < v.length; A++) {
    const D = v[A];
    if (!(A > 0 && v[A - 1] === "\\" && (D === "{" || D === "}"))) {
      if (_[D])
        w.push(_[D]);
      else if (E.has(D) && w.pop() !== D)
        return {
          valid: !1,
          normalized: v,
          error: "Parênteses ou chaves desbalanceados. Verifique a abertura e o fechamento."
        };
    }
  }
  if (w.length > 0)
    return {
      valid: !1,
      normalized: v,
      error: "Faltou fechar parênteses ou chaves na expressão."
    };
  if (/\(\s*\)/.test(v))
    return {
      valid: !1,
      normalized: v,
      error: "Há parênteses vazios na expressão."
    };
  if (Xg(v) > 1)
    return {
      valid: !1,
      normalized: v,
      error: "Escreva apenas uma igualdade por etapa (ex.: separe em duas linhas)."
    };
  const $ = hi(v), G = $ ? [$.lhs, $.rhs] : [v];
  for (const A of G) {
    const D = A.trim();
    if (!D)
      return {
        valid: !1,
        normalized: v,
        error: "Um dos lados da igualdade está vazio."
      };
    if (/(?:[+\-*/^]|\\cdot|\\frac\{\})\s*$/.test(D))
      return {
        valid: !1,
        normalized: v,
        error: 'Operador incompleto ao final da expressão (ex.: "2x +").'
      };
    if (/^(?:[+*/^]|\\cdot)/.test(D))
      return {
        valid: !1,
        normalized: v,
        error: "Operador inesperado no início da expressão."
      };
  }
  return { valid: !0, normalized: v };
}
function Xg(y) {
  let c = 0, p = 0;
  for (let g = 0; g < y.length; g++) {
    const d = y[g];
    d === "(" || d === "{" || d === "[" ? c++ : d === ")" || d === "}" || d === "]" ? c = Math.max(0, c - 1) : d === "=" && c === 0 && p++;
  }
  return p;
}
function hi(y) {
  let c = 0;
  for (let p = 0; p < y.length; p++) {
    const g = y[p];
    if (g === "(" || g === "{" || g === "[") c++;
    else if (g === ")" || g === "}" || g === "]") c = Math.max(0, c - 1);
    else if (g === "=" && c === 0)
      return {
        lhs: y.slice(0, p).trim(),
        rhs: y.slice(p + 1).trim()
      };
  }
  return null;
}
function Ii(y) {
  const c = [];
  let p = 0, g = 0;
  for (let v = 0; v < y.length; v++) {
    const w = y[v];
    w === "(" || w === "{" || w === "[" ? p++ : w === ")" || w === "}" || w === "]" ? p = Math.max(0, p - 1) : w === "," && p === 0 && (c.push(y.slice(g, v).trim()), g = v + 1);
  }
  const d = y.slice(g).trim();
  return d && c.push(d), c;
}
function Gc(y) {
  var G, A, D, z, re;
  const c = y.trim(), p = c.match(/^\\nabla\s*([a-zA-Z]+)(?:\s*\((.+)\))?$/);
  if (p) {
    const O = p[1], P = (G = p[2]) == null ? void 0 : G.trim(), U = P ? Ii(P) : [], j = U.length > 0 && U.every((Ie) => /^[a-zA-Z]$/.test(Ie));
    return {
      kind: "gradient",
      fnName: O,
      varName: U[0] || "x",
      vars: j ? U : void 0,
      evalAtLatex: P && !j ? P : void 0
    };
  }
  const g = c.match(/^([a-zA-Z]+)''\s*\((.+)\)$/);
  if (g) {
    const O = g[1], P = g[2].trim(), U = /^[a-zA-Z]$/.test(P), j = U ? P : "x";
    return {
      kind: "lagrange",
      fnName: O,
      varName: j,
      vars: [j, j],
      order: 2,
      evalAtLatex: U ? void 0 : P
    };
  }
  const d = c.match(/^([a-zA-Z]+)'\s*\((.+)\)$/);
  if (d) {
    const O = d[1], P = d[2].trim(), U = /^[a-zA-Z]$/.test(P);
    return {
      kind: "lagrange",
      fnName: O,
      varName: U ? P : "x",
      vars: [U ? P : "x"],
      order: 1,
      evalAtLatex: U ? void 0 : P
    };
  }
  const v = c.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\^\s*2\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}(?:\s*\((.+)\))?$/
  );
  if (v) {
    const O = v[1], P = v[2], U = v[3], j = (A = v[4]) == null ? void 0 : A.trim(), Ie = j ? Ii(j) : [], Ce = Ie.length > 0 && Ie.every((Xe) => /^[a-zA-Z]$/.test(Xe));
    return {
      kind: "leibniz",
      fnName: O,
      varName: P,
      vars: [U, P],
      order: 2,
      evalAtLatex: j && !Ce ? j : void 0
    };
  }
  const w = c.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\^\s*2\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\^\s*2\s*\}(?:\s*\((.+)\))?$/
  );
  if (w) {
    const O = w[1], P = w[2], U = (D = w[3]) == null ? void 0 : D.trim(), j = U ? Ii(U) : [], Ie = j.length > 0 && j.every((Ce) => /^[a-zA-Z]$/.test(Ce));
    return {
      kind: "leibniz",
      fnName: O,
      varName: P,
      vars: [P, P],
      order: 2,
      evalAtLatex: U && !Ie ? U : void 0
    };
  }
  const _ = c.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}\s*(?:\((.+)\)|([a-zA-Z]+\([^)]+\)))$/
  );
  if (_) {
    const O = _[1], P = (_[2] || _[3] || "").trim(), U = P.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
    return {
      kind: "leibniz",
      varName: O,
      vars: [O],
      order: 1,
      fnName: U ? U[1] : void 0,
      innerExprLatex: U ? void 0 : P
    };
  }
  const E = c.match(
    /^\\frac\{\s*(?:d|\\partial)\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}(?:\s*\((.+)\))?$/
  );
  if (E) {
    const O = (z = E[3]) == null ? void 0 : z.trim(), P = O ? Ii(O) : [], U = P.length > 0 && P.every((j) => /^[a-zA-Z]$/.test(j));
    return {
      kind: "leibniz",
      fnName: E[1],
      varName: E[2],
      vars: [E[2]],
      order: 1,
      evalAtLatex: O && !U ? O : void 0
    };
  }
  const C = c.match(
    /^(?:d|\\partial)\s*([a-zA-Z]+)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])(?:\s*\((.+)\))?$/
  );
  if (C) {
    const O = (re = C[3]) == null ? void 0 : re.trim(), P = O ? Ii(O) : [], U = P.length > 0 && P.every((j) => /^[a-zA-Z]$/.test(j));
    return {
      kind: "leibniz",
      fnName: C[1],
      varName: C[2],
      vars: [C[2]],
      order: 1,
      evalAtLatex: O && !U ? O : void 0
    };
  }
  const $ = c.match(
    /^(?:d|\\partial)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])\s*(?:\((.+)\)|([a-zA-Z]+\([^)]+\)))$/
  );
  if ($) {
    const O = $[1], P = ($[2] || $[3] || "").trim(), U = P.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
    return {
      kind: "leibniz",
      varName: O,
      vars: [O],
      order: 1,
      fnName: U ? U[1] : void 0,
      innerExprLatex: U ? void 0 : P
    };
  }
  return null;
}
function jc(y) {
  const p = y.trim().match(/^([a-zA-Z]+)\s*\((.+)\)$/);
  if (!p || (/* @__PURE__ */ new Set(["sin", "cos", "tan", "ln", "log", "exp", "sqrt", "abs", "relu", "sigmoid", "max", "min"])).has(p[1].toLowerCase())) return null;
  const d = Ii(p[2]);
  return { fnName: p[1], argLatex: p[2].trim(), argsLatex: d };
}
const e0 = /^\\(alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Sigma|Phi|Psi|Omega)(?:\s*_\s*(?:\{([a-zA-Z0-9])\}|([a-zA-Z0-9])))?$/;
function Uc(y) {
  const c = y.trim(), p = c.match(/^(?:\\mathrm\{(mrw[a-zA-Z0-9]+)\}|(mrw[a-zA-Z0-9]+))$/);
  if (p)
    return p[1] || p[2];
  const g = c.match(/^([a-zA-Z])(?:\s*_\s*(?:\{([a-zA-Z0-9])\}|([a-zA-Z0-9])))?$/);
  if (g) {
    const v = g[1], w = g[2] || g[3];
    return !w && v === "e" ? null : w ? `${v}_${w}` : v;
  }
  const d = c.match(e0);
  if (d) {
    const v = d[1], w = d[2] || d[3];
    return w ? `${v}_${w}` : v;
  }
  return null;
}
function Me(y, c = {}) {
  const p = { remaining: c.maxNodes ?? 500 }, g = c.env ?? {};
  try {
    const d = ve(y, g, p);
    return typeof d == "number" && Number.isFinite(d) ? d : null;
  } catch {
    return null;
  }
}
function t0(y) {
  if (y.remaining -= 1, y.remaining < 0)
    throw new Error("Evaluation node budget exceeded");
}
function ve(y, c, p) {
  if (t0(p), typeof y == "number")
    return y;
  if (typeof y == "string")
    return y in c ? c[y] : y === "Pi" ? Math.PI : y === "ExponentialE" || y === "e" ? Math.E : y === "ImaginaryUnit" ? NaN : NaN;
  if (typeof y == "object" && y !== null && !Array.isArray(y)) {
    const v = y;
    return typeof v.num == "string" || typeof v.num == "number" ? Number(v.num) : NaN;
  }
  if (!Array.isArray(y) || y.length === 0)
    return NaN;
  const [g, ...d] = y;
  if (typeof g != "string") return NaN;
  switch (g) {
    case "Add": {
      let v = 0;
      for (const w of d) v += ve(w, c, p);
      return v;
    }
    case "Subtract":
      return d.length === 1 ? -ve(d[0], c, p) : d.length === 2 ? ve(d[0], c, p) - ve(d[1], c, p) : NaN;
    case "Negate":
      return d.length === 1 ? -ve(d[0], c, p) : NaN;
    case "Multiply": {
      let v = 1;
      for (const w of d) v *= ve(w, c, p);
      return v;
    }
    case "Divide":
    case "Rational": {
      if (d.length !== 2) return NaN;
      const v = ve(d[1], c, p);
      return v === 0 ? NaN : ve(d[0], c, p) / v;
    }
    case "Power": {
      if (d.length !== 2) return NaN;
      const v = ve(d[0], c, p), w = ve(d[1], c, p);
      return Math.pow(v, w);
    }
    case "Square": {
      if (d.length !== 1) return NaN;
      const v = ve(d[0], c, p);
      return v * v;
    }
    case "Sqrt": {
      if (d.length !== 1) return NaN;
      const v = ve(d[0], c, p);
      return v < 0 ? NaN : Math.sqrt(v);
    }
    case "Exp":
      return d.length === 1 ? Math.exp(ve(d[0], c, p)) : NaN;
    case "Ln": {
      if (d.length !== 1) return NaN;
      const v = ve(d[0], c, p);
      return v <= 0 ? NaN : Math.log(v);
    }
    case "Log": {
      if (d.length === 1) {
        const v = ve(d[0], c, p);
        return v <= 0 ? NaN : Math.log10(v);
      }
      if (d.length === 2) {
        const v = ve(d[0], c, p), w = ve(d[1], c, p);
        return v <= 0 || w <= 0 || w === 1 ? NaN : Math.log(v) / Math.log(w);
      }
      return NaN;
    }
    case "Sin":
      return d.length === 1 ? Math.sin(ve(d[0], c, p)) : NaN;
    case "Cos":
      return d.length === 1 ? Math.cos(ve(d[0], c, p)) : NaN;
    case "Tan":
      return d.length === 1 ? Math.tan(ve(d[0], c, p)) : NaN;
    case "Tanh":
      return d.length === 1 ? Math.tanh(ve(d[0], c, p)) : NaN;
    case "Abs":
      return d.length === 1 ? Math.abs(ve(d[0], c, p)) : NaN;
    case "Max":
      return d.length >= 1 ? Math.max(...d.map((v) => ve(v, c, p))) : NaN;
    case "Min":
      return d.length >= 1 ? Math.min(...d.map((v) => ve(v, c, p))) : NaN;
    case "ReLU":
      return d.length === 1 ? Math.max(0, ve(d[0], c, p)) : NaN;
    case "Sigmoid": {
      if (d.length !== 1) return NaN;
      const v = ve(d[0], c, p);
      return 1 / (1 + Math.exp(-v));
    }
    case "Sign": {
      if (d.length !== 1) return NaN;
      const v = ve(d[0], c, p);
      return v > 0 ? 1 : v < 0 ? -1 : 0;
    }
    case "Delimiter":
    case "Hold":
      return d.length >= 1 ? ve(d[0], c, p) : NaN;
    default:
      return NaN;
  }
}
function Qt(y) {
  const c = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(["Pi", "ExponentialE", "ImaginaryUnit", "True", "False", "Nothing"]);
  function g(d) {
    if (typeof d == "string") {
      p.has(d) || c.add(d);
      return;
    }
    if (Array.isArray(d) && d.length > 0)
      for (let v = 1; v < d.length; v++)
        g(d[v]);
  }
  return g(y), c;
}
function x0(y, c, p, g = {}) {
  const v = Me(y, { env: { ...g, [c]: p + 1e-5 } }), w = Me(y, { env: { ...g, [c]: p - 1e-5 } });
  if (v === null || w === null) return null;
  const _ = (v - w) / (2 * 1e-5);
  return Number.isFinite(_) ? _ : null;
}
function Wc(y) {
  if (!Array.isArray(y)) return 1;
  let c = 1;
  for (let p = 1; p < y.length; p++)
    c += Wc(y[p]);
  return c;
}
const i0 = 400, r0 = [-3, -1.5, -0.5, 0.5, 1, 2, 3.5];
class Et {
  constructor() {
    b(this, "id", "cortex-compute-engine");
    b(this, "capabilities", {
      symbolicEquivalence: !0,
      derivatives: !0,
      integrals: !0,
      limits: !0
    });
    b(this, "ce");
    b(this, "declaredSymbols", /* @__PURE__ */ new Set());
    this.ce = new jg.ComputeEngine();
  }
  ensureSymbolsDeclared(c) {
    for (const p of Kg(c))
      if (!this.declaredSymbols.has(p))
        try {
          this.ce.declare(p, "number"), this.declaredSymbols.add(p);
        } catch {
        }
  }
  async parse(c, p) {
    const g = Zc(c, {
      decimalSeparator: p == null ? void 0 : p.decimalSeparator,
      multiArgFunctions: p == null ? void 0 : p.multiArgFunctions
    });
    if (!g.valid)
      return {
        valid: !1,
        normalized: g.normalized,
        error: g.error
      };
    try {
      const d = wc(g.normalized);
      this.ensureSymbolsDeclared(d);
      const v = this.ce.parse(d, { canonical: !1 }), w = this.ce.parse(d, { canonical: !0 }), _ = v.json, E = w.json;
      return gr(_) || gr(E) ? {
        valid: !1,
        normalized: g.normalized,
        error: "Expressão matemática não reconhecida. Verifique a sintaxe."
      } : Wc(E) > i0 ? {
        valid: !1,
        normalized: g.normalized,
        error: "Expressão muito extensa para validação simbólica."
      } : {
        valid: !0,
        normalized: g.normalized,
        rawJson: _,
        canonicalJson: E
      };
    } catch (d) {
      return {
        valid: !1,
        normalized: g.normalized,
        error: d instanceof Error ? d.message : "Erro ao interpretar expressão."
      };
    }
  }
  async differentiate(c, p, g) {
    if (g != null && g.aborted) return null;
    try {
      const d = await this.parse(c);
      if (!d.valid || !d.canonicalJson || g != null && g.aborted) return null;
      const v = this.ce.box(d.canonicalJson), w = this.ce.box(["D", v, p]).evaluate();
      if (g != null && g.aborted) return null;
      const _ = w.json;
      return gr(_) || Array.isArray(_) && _[0] === "D" ? null : _;
    } catch {
      return null;
    }
  }
  async checkEquivalence(c, p, g, d) {
    if (d != null && d.aborted)
      return { equivalent: "undetermined", method: "symbolic" };
    try {
      const _ = this.ce.box(c), E = this.ce.box(p);
      if (_.isSame(E))
        return { equivalent: !0, method: "symbolic" };
      const C = this.ce.box(["Subtract", _, E]), $ = C.simplify();
      if ($.isEqual(0) || $.json === 0)
        return { equivalent: !0, method: "symbolic" };
      const G = C.expand().simplify();
      if (G.isEqual(0) || G.json === 0)
        return { equivalent: !0, method: "symbolic" };
      if ((/* @__PURE__ */ new Set([
        ...Qt(c),
        ...Qt(p)
      ])).size === 0) {
        const D = Me(c), z = Me(p);
        if (D !== null && z !== null)
          return Math.abs(D - z) <= 1e-9 ? { equivalent: !0, method: "symbolic" } : { equivalent: !1, method: "numerical_refutation" };
      }
    } catch {
    }
    if (d != null && d.aborted)
      return { equivalent: "undetermined", method: "symbolic" };
    const v = Array.from(
      /* @__PURE__ */ new Set([...Qt(c), ...Qt(p)])
    ), w = g && v.includes(g) ? g : v[0];
    if (v.length <= 1) {
      let _ = 0;
      for (const E of r0) {
        if (d != null && d.aborted) break;
        const C = w ? { [w]: E } : {}, $ = Me(c, { env: C }), G = Me(p, { env: C });
        if ($ === null || G === null) continue;
        _++;
        const A = 1e-6 * Math.max(1, Math.abs($), Math.abs(G));
        if (Math.abs($ - G) > A)
          return { equivalent: !1, method: "numerical_refutation" };
      }
      if (_ >= 3)
        return { equivalent: !0, method: "numerical_check" };
    } else if (v.length <= 3) {
      let _ = 0;
      const E = [-1.5, 0.5, 2];
      for (const C of E)
        for (const $ of E) {
          const G = {};
          v.forEach((re, O) => {
            G[re] = O === 0 ? C : O === 1 ? $ : 1.25;
          });
          const A = Me(c, { env: G }), D = Me(p, { env: G });
          if (A === null || D === null) continue;
          _++;
          const z = 1e-6 * Math.max(1, Math.abs(A), Math.abs(D));
          if (Math.abs(A - D) > z)
            return { equivalent: !1, method: "numerical_refutation" };
        }
      if (_ >= 3)
        return { equivalent: !0, method: "numerical_check" };
    }
    return { equivalent: "undetermined", method: "symbolic" };
  }
  async differentiateOrder(c, p, g) {
    if (g != null && g.aborted || p.length === 0) return null;
    try {
      const d = await this.parse(c);
      if (!d.valid || !d.canonicalJson) return null;
      let v = this.ce.box(d.canonicalJson);
      for (const w of p) {
        if (g != null && g.aborted) return null;
        v = this.ce.box(["D", v, w]).evaluate();
        const _ = v.json;
        if (gr(_) || Array.isArray(_) && _[0] === "D")
          return null;
      }
      return v.json;
    } catch {
      return null;
    }
  }
  substituteMany(c, p) {
    try {
      const g = this.ce.box(c), d = {};
      for (const [v, w] of Object.entries(p))
        d[v] = this.ce.box(w);
      return g.subs(d).canonical.json;
    } catch {
      return null;
    }
  }
  evaluateLatex(c) {
    try {
      const p = wc(c);
      this.ensureSymbolsDeclared(p);
      const g = this.ce.parse(p).evaluate();
      return gr(g.json) ? null : g.json;
    } catch {
      return null;
    }
  }
  /**
   * Substitutes a variable with a MathJSON expression in a function body,
   * returning the canonical MathJSON result.
   */
  substitute(c, p, g) {
    try {
      const d = this.ce.box(c), v = this.ce.box(g);
      return d.subs({ [p]: v }).canonical.json;
    } catch {
      return null;
    }
  }
  /**
   * Evaluates a canonical MathJSON expression to a simplified form via Compute Engine.
   */
  simplifyJson(c) {
    try {
      return this.ce.box(c).simplify().json;
    } catch {
      return c;
    }
  }
  /**
   * Converts MathJSON back to LaTeX for display (e.g. scratchpad quick eval).
   */
  toLatex(c) {
    try {
      const p = this.ce.box(c).latex;
      return Bc(p);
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
  isSimplified(c, p) {
    return p ? pi(c) : Jc(c);
  }
  dispose() {
  }
}
function gr(y) {
  if (!Array.isArray(y)) return !1;
  if (y[0] === "Error") return !0;
  for (let c = 1; c < y.length; c++)
    if (gr(y[c])) return !0;
  return !1;
}
function Kt(y) {
  return typeof y == "number" ? !0 : typeof y == "object" && y !== null && !Array.isArray(y) ? y.num !== void 0 : typeof y == "string" ? y === "Pi" || y === "ExponentialE" : !1;
}
function Jc(y) {
  if (Kt(y)) return !0;
  if (!Array.isArray(y) || y.length === 0) return !1;
  const [c, ...p] = y;
  if (c === "Negate" && p.length === 1)
    return Kt(p[0]);
  if ((c === "Rational" || c === "Divide") && p.length === 2) {
    const g = Us(p[0]), d = Us(p[1]);
    return g !== null && d !== null && d !== 0 && d !== 1 ? n0(Math.abs(g), Math.abs(d)) === 1 : !1;
  }
  if (c === "Sqrt" && p.length === 1) {
    const g = Us(p[0]);
    if (g !== null && g > 0) {
      const d = Math.sqrt(g);
      return !Number.isInteger(d);
    }
  }
  return c === "Delimiter" && p.length === 1 ? Jc(p[0]) : !1;
}
function pi(y) {
  if (typeof y == "number" || typeof y == "string" || !Array.isArray(y) || y.length === 0) return !0;
  const [c, ...p] = y;
  if (c === "Add") {
    let g = 0;
    for (const d of p)
      if (ua(d) || ((Kt(d) || Ec(d)) && g++, !pi(d))) return !1;
    return !(g > 1);
  }
  if (c === "Subtract" && p.length === 2)
    return ua(p[1]) || (Kt(p[0]) || Ec(p[0])) && Kt(p[1]) ? !1 : pi(p[0]) && pi(p[1]);
  if (c === "Multiply") {
    let g = 0;
    for (const d of p)
      if (ua(d) || Ac(d) || (Kt(d) && g++, !pi(d))) return !1;
    return !(g > 1);
  }
  if (c === "Power" && p.length === 2)
    return ua(p[1]) || Ac(p[1]) || Kt(p[0]) && Kt(p[1]) ? !1 : pi(p[0]) && pi(p[1]);
  if (c === "Square" && p.length === 1)
    return Kt(p[0]) ? !1 : pi(p[0]);
  for (const g of p)
    if (!pi(g)) return !1;
  return !0;
}
function Us(y) {
  return typeof y == "number" && Number.isInteger(y) ? y : Array.isArray(y) && y[0] === "Negate" && typeof y[1] == "number" && Number.isInteger(y[1]) ? -y[1] : null;
}
function ua(y) {
  return y === 0 || typeof y == "object" && y !== null && y.num === "0";
}
function Ac(y) {
  return y === 1 || typeof y == "object" && y !== null && y.num === "1";
}
function Ec(y) {
  return Array.isArray(y) && y[0] === "Negate" && Kt(y[1]);
}
function n0(y, c) {
  let p = y, g = c;
  for (; g !== 0; ) {
    const d = p % g;
    p = g, g = d;
  }
  return p;
}
function Mc(y) {
  const c = y.trim();
  if (!c.startsWith("\\int")) return null;
  let p = c.slice(4).trim(), g, d;
  if (p.startsWith("_")) {
    const E = Kr(p.slice(1));
    if (!E) return null;
    if (g = E.value, p = E.rest.trim(), p.startsWith("^")) {
      const C = Kr(p.slice(1));
      if (!C) return null;
      d = C.value, p = C.rest.trim();
    }
  } else if (p.startsWith("^")) {
    const E = Kr(p.slice(1));
    if (!E) return null;
    if (d = E.value, p = E.rest.trim(), p.startsWith("_")) {
      const C = Kr(p.slice(1));
      if (!C) return null;
      g = C.value, p = C.rest.trim();
    }
  }
  const v = p.match(/^(.*?)(?:\\,|\\;|\\:|\s)*(?:\\mathrm\{d\}|\\text\{d\}|d)\s*([a-zA-Z])\s*$/);
  if (!v) return null;
  const w = v[1].trim(), _ = v[2];
  return w ? {
    kind: g !== void 0 && d !== void 0 ? "definite" : "indefinite",
    integrandLatex: w,
    varName: _,
    lowerLatex: g,
    upperLatex: d,
    fullLatex: c
  } : null;
}
function Kr(y) {
  const c = y.trimStart();
  if (!c) return null;
  if (c[0] === "{") {
    let g = 1, d = 1;
    for (; d < c.length && g > 0; )
      c[d] === "{" && c[d - 1] !== "\\" ? g++ : c[d] === "}" && c[d - 1] !== "\\" && g--, d++;
    return g !== 0 ? null : { value: c.slice(1, d - 1).trim(), rest: c.slice(d) };
  }
  const p = c.match(/^(-?[a-zA-Z0-9]+)/);
  return p ? { value: p[1], rest: c.slice(p[0].length) } : null;
}
async function a0(y, c, p, g) {
  if (c.includes("\\int"))
    return {
      handled: !0,
      valid: !0,
      intermediate: !0,
      method: "symbolic",
      message: "Passo intermediário de integração registrado. Continue até eliminar a integral."
    };
  const d = await p.parse(c);
  if (!d.valid || d.canonicalJson === void 0)
    return { handled: !0, valid: !1, message: d.error || "Lado direito inválido." };
  if (y.kind === "indefinite") {
    const C = await p.differentiate(c, y.varName, g), $ = await p.parse(y.integrandLatex);
    if (!C || !$.valid || $.canonicalJson === void 0)
      return {
        handled: !0,
        valid: !1,
        message: "Não foi possível verificar a primitiva simbolicamente."
      };
    const G = await p.checkEquivalence(
      C,
      $.canonicalJson,
      y.varName,
      g
    );
    return G.equivalent === !0 ? {
      handled: !0,
      valid: !0,
      method: G.method,
      message: "Integral indefinida correta (verificada por derivação)."
    } : {
      handled: !0,
      valid: !1,
      method: G.method,
      message: "A derivada da sua resposta não corresponde ao integrando."
    };
  }
  const v = await p.parse(y.lowerLatex), w = await p.parse(y.upperLatex), _ = await p.parse(y.integrandLatex);
  if (v.valid && w.valid && _.valid && v.canonicalJson !== void 0 && w.canonicalJson !== void 0 && _.canonicalJson !== void 0) {
    const C = Me(v.canonicalJson), $ = Me(w.canonicalJson), G = Me(d.canonicalJson);
    if (C !== null && $ !== null && G !== null) {
      const A = s0(_.canonicalJson, y.varName, C, $, 256);
      if (A !== null) {
        const D = 1e-4 * Math.max(1, Math.abs(A));
        return Math.abs(A - G) <= D ? {
          handled: !0,
          valid: !0,
          method: "numerical_check",
          message: "Integral definida correta."
        } : {
          handled: !0,
          valid: !1,
          method: "numerical_refutation",
          message: "O valor da integral definida não corresponde à área esperada."
        };
      }
    }
  }
  const E = p.evaluateLatex(y.fullLatex);
  if (E !== null && !(Array.isArray(E) && E[0] === "Integrate")) {
    const C = await p.checkEquivalence(E, d.canonicalJson, void 0, g);
    if (C.equivalent === !0)
      return {
        handled: !0,
        valid: !0,
        method: C.method,
        message: "Integral definida correta."
      };
    if (C.equivalent === !1)
      return {
        handled: !0,
        valid: !1,
        method: C.method,
        message: "O valor da integral definida não está correto."
      };
  }
  return {
    handled: !0,
    valid: !1,
    message: "Não foi possível validar a integral definida."
  };
}
function s0(y, c, p, g, d) {
  if (p === g) return 0;
  const v = (g - p) / d, w = Me(y, { env: { [c]: p } }), _ = Me(y, { env: { [c]: g } });
  if (w === null || _ === null) return null;
  let E = w + _;
  for (let C = 1; C < d; C++) {
    const $ = p + C * v, G = Me(y, { env: { [c]: $ } });
    if (G === null) return null;
    E += (C % 2 === 0 ? 2 : 4) * G;
  }
  return v / 3 * E;
}
function Ic(y) {
  const c = y.trim();
  if (!c.startsWith("\\lim")) return null;
  const p = c.slice(4).trimStart();
  if (!p.startsWith("_")) return null;
  const g = Kr(p.slice(1));
  if (!g) return null;
  const d = g.value.match(/^([a-zA-Z]+)\s*(?:\\to|\\rightarrow)\s*(.+)$/);
  if (!d) return null;
  const v = d[1];
  let w = d[2].trim(), _ = "both", E = null;
  /^\+?\\infty$/.test(w) ? E = "pos" : /^-\\infty$/.test(w) ? E = "neg" : /\^\s*(?:\+|\{\+\})$/.test(w) ? (_ = "plus", w = w.replace(/\^\s*(?:\+|\{\+\})$/, "").trim()) : /\^\s*(?:-|\{-\})$/.test(w) && (_ = "minus", w = w.replace(/\^\s*(?:-|\{-\})$/, "").trim());
  const C = g.rest.trim();
  return C ? {
    varName: v,
    targetLatex: w,
    direction: _,
    isInfinity: E,
    bodyLatex: C
  } : null;
}
async function o0(y, c, p, g) {
  const d = c.trim(), v = /^\+?\\infty$/.test(d), w = /^-\\infty$/.test(d);
  let _ = null;
  if (!v && !w) {
    const C = await p.parse(c);
    if (!C.valid || C.canonicalJson === void 0)
      return { handled: !0, valid: !1, message: C.error || "Valor do limite inválido." };
    _ = Me(C.canonicalJson);
  }
  const E = await p.parse(y.bodyLatex);
  if (!E.valid || E.canonicalJson === void 0)
    return { handled: !0, valid: !1, message: E.error || "Expressão do limite inválida." };
  if (!y.isInfinity && _ !== null) {
    const C = await p.parse(y.targetLatex), $ = C.valid && C.canonicalJson !== void 0 ? Me(C.canonicalJson) : null;
    if ($ !== null) {
      const G = Me(E.canonicalJson, {
        env: { [y.varName]: $ }
      });
      if (G !== null && Math.abs(G - _) <= 1e-6 * Math.max(1, Math.abs(_)))
        return { handled: !0, valid: !0, method: "symbolic", message: "Limite correto." };
      const A = await l0(
        E.canonicalJson,
        y.varName,
        $,
        p,
        g
      );
      if (A !== null)
        return Math.abs(A - _) <= 1e-6 * Math.max(1, Math.abs(_)) ? { handled: !0, valid: !0, method: "symbolic", message: "Limite correto." } : {
          handled: !0,
          valid: !1,
          method: "numerical_refutation",
          message: "O valor do limite não está correto."
        };
    }
  }
  if (y.isInfinity) {
    const C = y.isInfinity === "pos" ? 1 : -1, $ = [100, 1e4, 1e6].map(
      (G) => Me(E.canonicalJson, { env: { [y.varName]: C * G } })
    );
    if ($.every((G) => G !== null)) {
      const G = $[1], A = $[2];
      return v && A > G && A > 1e3 ? { handled: !0, valid: !0, method: "numerical_check", message: "Limite correto (+∞)." } : w && A < G && A < -1e3 ? { handled: !0, valid: !0, method: "numerical_check", message: "Limite correto (-∞)." } : _ !== null && Math.abs(A - _) <= 1e-3 * Math.max(1, Math.abs(_)) ? { handled: !0, valid: !0, method: "numerical_check", message: "Limite correto." } : {
        handled: !0,
        valid: !1,
        method: "numerical_refutation",
        message: "O limite assintótico não converge para esse valor."
      };
    }
  } else {
    const C = await p.parse(y.targetLatex), $ = C.valid && C.canonicalJson !== void 0 ? Me(C.canonicalJson) : null;
    if ($ !== null) {
      const G = [0.01, 1e-4, 1e-6], A = G.map(
        (z) => Me(E.canonicalJson, { env: { [y.varName]: $ + z } })
      ), D = G.map(
        (z) => Me(E.canonicalJson, { env: { [y.varName]: $ - z } })
      );
      if (y.direction === "both") {
        const z = A[2], re = D[2];
        if (z !== null && re !== null) {
          const O = 0.01 * Math.max(1, Math.abs(z), Math.abs(re));
          if (Math.abs(z - re) > O)
            return {
              handled: !0,
              valid: !1,
              method: "numerical_refutation",
              message: "Os limites laterais pela esquerda e pela direita divergem; o limite bilateral não existe."
            };
          const P = (z + re) / 2;
          if (_ !== null && Math.abs(P - _) <= 1e-3 * Math.max(1, Math.abs(_)))
            return { handled: !0, valid: !0, method: "numerical_check", message: "Limite correto." };
        }
      } else {
        const z = y.direction === "plus" ? A : D, re = z[1], O = z[2];
        if (re !== null && O !== null) {
          if (v && O > re && O > 1e3)
            return { handled: !0, valid: !0, method: "numerical_check", message: "Limite lateral correto (+∞)." };
          if (w && O < re && O < -1e3)
            return { handled: !0, valid: !0, method: "numerical_check", message: "Limite lateral correto (-∞)." };
          if (_ !== null && Math.abs(O - _) <= 1e-3 * Math.max(1, Math.abs(_)))
            return { handled: !0, valid: !0, method: "numerical_check", message: "Limite lateral correto." };
        }
      }
    }
  }
  return {
    handled: !0,
    valid: !1,
    method: "numerical_refutation",
    message: "O valor informado para o limite não confere."
  };
}
async function l0(y, c, p, g, d) {
  if (!Array.isArray(y) || y[0] !== "Divide" || y.length !== 3)
    return null;
  let v = g.toLatex(y[1]), w = g.toLatex(y[2]);
  for (let _ = 0; _ < 3; _++) {
    const E = await g.differentiate(v, c, d), C = await g.differentiate(w, c, d);
    if (!E || !C) return null;
    const $ = Me(E, { env: { [c]: p } }), G = Me(C, { env: { [c]: p } });
    if ($ !== null && G !== null && Math.abs(G) > 1e-12)
      return $ / G;
    v = g.toLatex(E), w = g.toLatex(C);
  }
  return null;
}
const u0 = /^\\begin\{([bpv]matrix)\}([\s\S]*?)\\end\{\1\}$/;
function Ei(y) {
  return /\\begin\{[bpv]matrix\}/.test(y) || /\\det\b/.test(y) || /\^\s*(?:T|\\top|\\mathsf\{T\}|\{\s*(?:T|\\top|\\mathsf\{T\})\s*\})/.test(y);
}
function c0(y) {
  const c = y.trim().match(u0);
  return !c || c[1] === "vmatrix" ? null : Ks(c[2]);
}
function Ks(y) {
  const c = y.split(/\\\\|\\cr\b/).map((d) => d.trim()).filter((d) => d.length > 0);
  if (c.length === 0) return null;
  const p = c.map((d) => d.split("&").map((v) => v.trim())), g = p[0].length;
  return g === 0 || p.some((d) => d.length !== g || d.some((v) => v.length === 0)) ? null : {
    kind: "matrix",
    rows: p,
    numRows: p.length,
    numCols: g
  };
}
function Jr(y, c) {
  const p = m0(y.trim());
  if (!p)
    return { ok: !1, error: "Expressão matricial inválida." };
  let g = 0;
  function d() {
    return p[g];
  }
  function v() {
    return p[g++];
  }
  function w() {
    var D;
    let A = _();
    if (!A.ok || !A.value) return A;
    for (; ((D = d()) == null ? void 0 : D.type) === "op" && (d().value === "+" || d().value === "-"); ) {
      const z = v().value, re = _();
      if (!re.ok || !re.value) return re;
      const O = A.value, P = re.value;
      if (O.kind === "matrix" && P.kind === "matrix") {
        if (O.numRows !== P.numRows || O.numCols !== P.numCols)
          return {
            ok: !1,
            error: `Dimensões incompatíveis para ${z === "+" ? "soma" : "subtração"}: ${O.numRows}×${O.numCols} e ${P.numRows}×${P.numCols}.`
          };
        A = {
          ok: !0,
          value: { kind: "matrix", rows: O.rows.map(
            (j, Ie) => j.map((Ce, Xe) => `(${Ce}) ${z} (${P.rows[Ie][Xe]})`)
          ), numRows: O.numRows, numCols: O.numCols }
        };
      } else if (O.kind === "scalar" && P.kind === "scalar")
        A = {
          ok: !0,
          value: { kind: "scalar", latex: `(${O.latex}) ${z} (${P.latex})` }
        };
      else
        return {
          ok: !1,
          error: "Não é possível somar ou subtrair um escalar diretamente com uma matriz."
        };
    }
    return A;
  }
  function _() {
    let A = E();
    if (!A.ok || !A.value) return A;
    for (; ; ) {
      const D = d(), z = (D == null ? void 0 : D.type) === "op" && D.value === "*", re = D && (D.type === "matrix" || D.type === "vmatrix" || D.type === "det" || D.type === "lparen" || D.type === "atom");
      if (!z && !re) break;
      z && v();
      const O = E();
      if (!O.ok || !O.value) return O;
      const P = A.value, U = O.value;
      if (P.kind === "scalar" && U.kind === "scalar")
        A = { ok: !0, value: { kind: "scalar", latex: `(${P.latex}) \\cdot (${U.latex})` } };
      else if (P.kind === "scalar" && U.kind === "matrix")
        A = { ok: !0, value: Ws(U, P.latex) };
      else if (P.kind === "matrix" && U.kind === "scalar")
        A = { ok: !0, value: Ws(P, U.latex) };
      else if (P.kind === "matrix" && U.kind === "matrix") {
        if (P.numCols !== U.numRows)
          return {
            ok: !1,
            error: `Dimensões incompatíveis para multiplicação matricial: (${P.numRows}×${P.numCols}) · (${U.numRows}×${U.numCols}).`
          };
        const j = [];
        for (let Ie = 0; Ie < P.numRows; Ie++) {
          const Ce = [];
          for (let Xe = 0; Xe < U.numCols; Xe++) {
            const Vt = [];
            for (let W = 0; W < P.numCols; W++)
              Vt.push(`(${P.rows[Ie][W]}) \\cdot (${U.rows[W][Xe]})`);
            Ce.push(Vt.join(" + "));
          }
          j.push(Ce);
        }
        A = {
          ok: !0,
          value: { kind: "matrix", rows: j, numRows: P.numRows, numCols: U.numCols }
        };
      }
    }
    return A;
  }
  function E() {
    var A;
    if (((A = d()) == null ? void 0 : A.type) === "op" && d().value === "-") {
      v();
      const D = C();
      return !D.ok || !D.value ? D : D.value.kind === "matrix" ? { ok: !0, value: Ws(D.value, "-1") } : { ok: !0, value: { kind: "scalar", latex: `-(${D.value.latex})` } };
    }
    return C();
  }
  function C() {
    var D;
    let A = $();
    if (!A.ok || !A.value) return A;
    for (; ((D = d()) == null ? void 0 : D.type) === "transpose"; ) {
      v();
      const z = A.value;
      if (z.kind !== "matrix")
        return { ok: !1, error: "Transposta (^T) só pode ser aplicada a matrizes ou vetores." };
      A = { ok: !0, value: f0(z) };
    }
    return A;
  }
  function $() {
    var D;
    const A = v();
    if (!A) return { ok: !1, error: "Expressão matricial incompleta." };
    if (A.type === "matrix") {
      const z = Ks(A.value);
      return z ? { ok: !0, value: z } : { ok: !1, error: "Matriz malformada." };
    }
    if (A.type === "vmatrix") {
      const z = Ks(A.value);
      return z ? $c(z) : { ok: !1, error: "Determinante malformado." };
    }
    if (A.type === "det") {
      const z = C();
      return !z.ok || !z.value ? z : z.value.kind !== "matrix" ? { ok: !1, error: "det() exige uma matriz quadrada." } : $c(z.value);
    }
    if (A.type === "lparen") {
      const z = w();
      return z.ok ? ((D = d()) == null ? void 0 : D.type) !== "rparen" ? { ok: !1, error: "Parêntese não fechado na expressão matricial." } : (v(), z) : z;
    }
    if (A.type === "atom") {
      const z = c.getVariable(A.value);
      if (z) {
        const re = c0(z.rhsLatex);
        if (re) return { ok: !0, value: re };
      }
      return { ok: !0, value: { kind: "scalar", latex: A.value } };
    }
    return { ok: !1, error: `Token inesperado: "${A.value}".` };
  }
  const G = w();
  return G.ok && g < p.length ? { ok: !1, error: `Trecho inesperado após expressão: "${p[g].value}".` } : G;
}
function Ws(y, c) {
  return {
    kind: "matrix",
    numRows: y.numRows,
    numCols: y.numCols,
    rows: y.rows.map((p) => p.map((g) => `(${c}) \\cdot (${g})`))
  };
}
function f0(y) {
  const c = [];
  for (let p = 0; p < y.numCols; p++) {
    const g = [];
    for (let d = 0; d < y.numRows; d++)
      g.push(y.rows[d][p]);
    c.push(g);
  }
  return {
    kind: "matrix",
    rows: c,
    numRows: y.numCols,
    numCols: y.numRows
  };
}
function $c(y) {
  return y.numRows !== y.numCols ? {
    ok: !1,
    error: `Determinante exige matriz quadrada (recebido ${y.numRows}×${y.numCols}).`
  } : y.numRows > 4 ? {
    ok: !1,
    error: "Determinante simbólico nativo suporta matrizes de até 4×4."
  } : {
    ok: !0,
    value: { kind: "scalar", latex: Hc(y.rows) }
  };
}
function Hc(y) {
  const c = y.length;
  if (c === 1) return `(${y[0][0]})`;
  if (c === 2)
    return `((${y[0][0]}) \\cdot (${y[1][1]}) - (${y[0][1]}) \\cdot (${y[1][0]}))`;
  const p = [];
  for (let g = 0; g < c; g++) {
    const d = y.slice(1).map((w) => w.filter((_, E) => E !== g)), v = g % 2 === 0 ? "+" : "-";
    p.push(`${v} (${y[0][g]}) \\cdot (${Hc(d)})`);
  }
  return `(${p.join(" ").replace(/^\+\s*/, "")})`;
}
async function Js(y, c, p, g) {
  if (y.numRows !== c.numRows || y.numCols !== c.numCols)
    return {
      equivalent: !1,
      method: "symbolic",
      message: `Dimensões diferentes: esperado ${y.numRows}×${y.numCols}, informado ${c.numRows}×${c.numCols}.`
    };
  for (let d = 0; d < y.numRows; d++)
    for (let v = 0; v < y.numCols; v++) {
      const w = await p.parse(y.rows[d][v]), _ = await p.parse(c.rows[d][v]);
      if (!w.valid || !_.valid || w.canonicalJson === void 0 || _.canonicalJson === void 0)
        return {
          equivalent: !1,
          method: "symbolic",
          message: `Entrada inválida na posição (${d + 1}, ${v + 1}).`
        };
      const E = await p.checkEquivalence(w.canonicalJson, _.canonicalJson, void 0, g);
      if (E.equivalent !== !0)
        return {
          equivalent: !1,
          method: E.method,
          message: `Valor incorreto na posição (${d + 1}, ${v + 1}) da matriz.`
        };
    }
  return { equivalent: !0, method: "symbolic" };
}
async function p0(y, c) {
  for (const p of y.rows)
    for (const g of p) {
      const d = await c.parse(g);
      if (!d.valid || d.rawJson === void 0 || d.canonicalJson === void 0)
        return !1;
      const v = Qt(d.canonicalJson).size > 0;
      if (!c.isSimplified(d.rawJson, v))
        return !1;
    }
  return !0;
}
function h0(y) {
  return ["Matrix", ["List", ...y.rows.map((c) => ["List", ...c])]];
}
function m0(y) {
  const c = [];
  let p = 0;
  for (; p < y.length; ) {
    if (/\s/.test(y[p])) {
      p++;
      continue;
    }
    if (y.startsWith("\\begin{", p)) {
      const v = y.slice(p).match(/^\\begin\{([bpv]matrix)\}([\s\S]*?)\\end\{\1\}/);
      if (!v) return null;
      c.push({
        type: v[1] === "vmatrix" ? "vmatrix" : "matrix",
        value: v[2]
      }), p += v[0].length;
      continue;
    }
    if (y.startsWith("\\det", p) && !/[a-zA-Z]/.test(y[p + 4] || "")) {
      c.push({ type: "det", value: "\\det" }), p += 4;
      continue;
    }
    const g = y.slice(p).match(/^\^\s*(?:T|\\top|\\mathsf\{T\}|\{\s*(?:T|\\top|\\mathsf\{T\})\s*\})/);
    if (g) {
      c.push({ type: "transpose", value: "^T" }), p += g[0].length;
      continue;
    }
    if (y.startsWith("\\cdot", p)) {
      c.push({ type: "op", value: "*" }), p += 5;
      continue;
    }
    if (y[p] === "*" || y[p] === "+" || y[p] === "-") {
      c.push({ type: "op", value: y[p] }), p++;
      continue;
    }
    if (y[p] === "(") {
      c.push({ type: "lparen", value: "(" }), p++;
      continue;
    }
    if (y[p] === ")") {
      c.push({ type: "rparen", value: ")" }), p++;
      continue;
    }
    const d = y.slice(p).match(/^(?:\\frac\{[^}]+\}\{[^}]+\}|[a-zA-Z0-9_.\\{}]+(?:\^(?!\s*(?:T|\\top|\\mathsf\{T\}|\{\s*(?:T|\\top|\\mathsf\{T\})\s*\}))[a-zA-Z0-9_.\\{}]+)?)/);
    if (d) {
      c.push({ type: "atom", value: d[0] }), p += d[0].length;
      continue;
    }
    return null;
  }
  return c;
}
class d0 {
  constructor() {
    b(this, "functions", /* @__PURE__ */ new Map());
    b(this, "variables", /* @__PURE__ */ new Map());
  }
  clear() {
    this.functions.clear(), this.variables.clear();
  }
  clearUnlocked() {
    for (const [c, p] of this.functions.entries())
      p.locked || this.functions.delete(c);
    for (const [c, p] of this.variables.entries())
      p.locked || this.variables.delete(c);
  }
  registerLockedDefinition(c, p) {
    if (p.kind === "function") {
      const g = p.paramNames && p.paramNames.length > 0 ? p.paramNames : [p.paramName || "x"];
      this.functions.set(p.name, {
        name: p.name,
        paramName: g[0],
        paramNames: g,
        rhsLatex: p.rhsLatex,
        canonicalRhs: p.canonicalRhs,
        locked: !0,
        sourceId: c.id
      });
    } else
      this.variables.set(p.name, {
        name: p.name,
        rhsLatex: p.rhsLatex,
        canonicalRhs: p.canonicalRhs,
        locked: !0
      });
  }
  registerAuxiliaryFunction(c, p, g, d) {
    const v = this.functions.get(c);
    if (v != null && v.locked) return !1;
    const w = Array.isArray(p) ? p : [p || "x"];
    return this.functions.set(c, {
      name: c,
      paramName: w[0],
      paramNames: w,
      rhsLatex: g,
      canonicalRhs: d,
      locked: !1
    }), !0;
  }
  registerAuxiliaryVariable(c, p, g, d) {
    const v = this.variables.get(c);
    return v != null && v.locked ? !1 : (this.variables.set(c, {
      name: c,
      rhsLatex: p,
      canonicalRhs: g,
      locked: !1,
      sequence: d
    }), !0);
  }
  getFunction(c) {
    return this.functions.get(c);
  }
  getVariable(c) {
    return this.variables.get(c);
  }
  isLockedFunction(c) {
    var p;
    return !!((p = this.functions.get(c)) != null && p.locked);
  }
  isLockedVariable(c) {
    var p;
    return !!((p = this.variables.get(c)) != null && p.locked);
  }
  listFunctions() {
    return Array.from(this.functions.values());
  }
  listVariables() {
    return Array.from(this.variables.values());
  }
  getVariableSubstitutions() {
    const c = {};
    for (const [p, g] of this.variables.entries())
      g.canonicalRhs !== void 0 && (c[p] = g.canonicalRhs);
    return c;
  }
}
function g0(y, c) {
  var C;
  const p = hi(y);
  if (!p)
    return { intent: "expression" };
  const { lhs: g, rhs: d } = p, v = Gc(g);
  if (v) {
    const $ = v.kind === "gradient" ? `nabla_${v.fnName}(${v.evalAtLatex ?? ""})` : v.fnName ? `${v.fnName}_d${(v.vars ?? [v.varName]).join("")}(${v.evalAtLatex ?? ""})` : `d/d${v.varName}(${v.innerExprLatex ?? ""})`;
    return {
      intent: "derivative",
      lhs: g,
      rhs: d,
      targetKey: $,
      fnName: v.fnName,
      varName: v.varName,
      vars: v.vars ?? [v.varName],
      order: v.order ?? 1,
      isGradient: v.kind === "gradient",
      evalAtLatex: v.evalAtLatex,
      innerExprLatex: v.innerExprLatex
    };
  }
  const w = g.trim().match(/^([a-zA-Z]+)_([a-zA-Z])(?:\s*\((.+)\))?$/);
  if (w) {
    const $ = w[1], G = w[2], A = c.getFunction($);
    if (A && A.paramNames.includes(G)) {
      const D = (C = w[3]) == null ? void 0 : C.trim(), z = D ? D.split(",").every((re) => /^[a-zA-Z]$/.test(re.trim())) : !0;
      return {
        intent: "derivative",
        lhs: g,
        rhs: d,
        targetKey: `${$}_d${G}(${!z && D ? D : ""})`,
        fnName: $,
        varName: G,
        vars: [G],
        order: 1,
        evalAtLatex: !z && D ? D : void 0
      };
    }
  }
  const _ = jc(g);
  if (_) {
    const $ = _.argsLatex.every((A) => /^[a-zA-Z]$/.test(A));
    return !c.getFunction(_.fnName) && $ ? {
      intent: "auxiliary_definition",
      lhs: g,
      rhs: d,
      targetKey: `${_.fnName}(${_.argsLatex.join(",")})`,
      fnName: _.fnName,
      argLatex: _.argLatex,
      argsLatex: _.argsLatex
    } : {
      intent: "evaluation",
      lhs: g,
      rhs: d,
      targetKey: `${_.fnName}(${_.argsLatex.join(",")})`,
      fnName: _.fnName,
      argLatex: _.argLatex,
      argsLatex: _.argsLatex
    };
  }
  const E = Uc(g);
  return E ? c.getVariable(E) ? {
    intent: "equality",
    lhs: g,
    rhs: d,
    targetKey: E
  } : {
    intent: "auxiliary_definition",
    lhs: g,
    rhs: d,
    targetKey: E,
    varName: E
  } : {
    intent: "equality",
    lhs: g,
    rhs: d
  };
}
async function y0(y, c, p, g, d, v) {
  if (!y)
    return { coherent: !0 };
  for (const w of p) {
    if (w.status !== "correct") continue;
    const _ = hi(w.latex);
    if (!_ || Cc(_.lhs) !== Cc(y)) continue;
    const C = await g.parse(_.rhs);
    if (!C.valid || C.canonicalJson === void 0) continue;
    const $ = v ? v(C.canonicalJson) : C.canonicalJson;
    if ((await g.checkEquivalence(
      $,
      c,
      void 0,
      d
    )).equivalent === !1)
      return {
        coherent: !1,
        contradictsSequence: w.sequence,
        contradictsLatex: w.latex
      };
  }
  return { coherent: !0 };
}
function Cc(y) {
  return y.replace(/\^\{\\prime\}/g, "'").replace(/\^\\prime/g, "'").replace(/\\prime/g, "'").replace(/\\left|\\right/g, "").replace(/\s+/g, "");
}
function xt(y, c) {
  var g, d, v, w;
  const p = ((d = (g = c == null ? void 0 : c.matchedGoal) == null ? void 0 : g.hints) == null ? void 0 : d.filter(Boolean)) ?? [];
  if (y === "scope_override") {
    const _ = (c == null ? void 0 : c.fnName) ?? "f";
    return {
      message: `A definição de ${_} pertence ao enunciado e não é equivalente ao que você escreveu.`,
      detail: "Você não pode redefinir uma função do enunciado; verifique os termos originais.",
      severity: "error",
      hints: p.length > 0 ? p : [
        `Confira a expressão original de ${_} nas definições do exercício.`,
        `Se quiser testar valores específicos, use um ponto numérico como ${_}(1) = ...`
      ]
    };
  }
  if (y === "contradiction") {
    const _ = (c == null ? void 0 : c.contradictsSequence) ?? 1, E = (c == null ? void 0 : c.contradictsLatex) ?? "";
    return {
      message: `Esta afirmação contradiz a etapa #${_} (${E}).`,
      detail: "Duas etapas válidas sobre o mesmo alvo não podem resultar em valores diferentes.",
      severity: "error",
      hints: [
        `Compare o resultado desta linha com a etapa #${_}.`,
        "Se a etapa anterior estiver errada, edite ou remova-a para revalidar a sequência."
      ]
    };
  }
  if (y === "unknown_function")
    return {
      message: `A função "${(c == null ? void 0 : c.fnName) ?? "função"}" não foi definida no enunciado nem em etapas anteriores.`,
      severity: "error",
      hints: [
        "Use apenas funções definidas no enunciado ou declare uma função auxiliar antes."
      ]
    };
  if (y === "derivative_error") {
    const _ = [
      "Há um erro na aplicação das regras de derivação.",
      "Revise cada termo: regra da potência, constantes (derivada = 0) ou Regra da Cadeia se for função composta."
    ];
    return c != null && c.allowRevealReference && ((v = c == null ? void 0 : c.matchedGoal) != null && v.latex) && _.push(`Forma de referência esperada: ${c.matchedGoal.latex}`), {
      message: "A derivada informada não equivale à derivada esperada para esta função.",
      severity: "error",
      hints: p.length > 0 ? p : _
    };
  }
  if (y === "arithmetic_or_eval") {
    const _ = [
      "O valor calculado não corresponde à substituição correta na expressão.",
      "Substitua a variável passo a passo e faça cada operação aritmética separadamente."
    ];
    return c != null && c.allowRevealReference && ((w = c == null ? void 0 : c.matchedGoal) != null && w.latex) && _.push(`Forma de referência esperada: ${c.matchedGoal.latex}`), {
      message: "O resultado da avaliação não está correto.",
      severity: "error",
      hints: p.length > 0 ? p : _
    };
  }
  return y === "unsimplified" ? {
    message: "Passo intermediário válido! Agora simplifique a expressão para concluir a meta.",
    severity: "info",
    hints: ["Execute as operações numéricas ou agrupe termos semelhantes até a forma final."]
  } : {
    message: "Os dois lados da igualdade não são equivalentes.",
    severity: "error",
    hints: p.length > 0 ? p : [
      "Verifique sinais, expoentes e distribuições nos dois lados da igualdade."
    ]
  };
}
let qc = 0;
function Dc(y) {
  return qc += 1, `${y}_${Date.now().toString(36)}_${qc}`;
}
class N0 {
  constructor(c = {}) {
    b(this, "adapter");
    b(this, "scope", new d0());
    b(this, "exercise", {
      id: "scratchpad",
      statement: "",
      definitions: [],
      expectedResults: []
    });
    b(this, "mode");
    b(this, "variant");
    b(this, "locale");
    b(this, "assertions", []);
    b(this, "startedAt");
    b(this, "completedAt");
    b(this, "activeAbortController", null);
    this.adapter = c.adapter ?? new Et(), this.mode = c.mode ?? "guided", this.variant = c.variant ?? "exercise", this.locale = c.locale ?? "pt-BR";
  }
  setAdapter(c) {
    this.adapter = c;
  }
  getAdapter() {
    return this.adapter;
  }
  setMode(c) {
    this.mode = c, this.recomputeCompletionTimestamp();
  }
  getMode() {
    return this.mode;
  }
  setVariant(c) {
    this.variant = c;
  }
  getVariant() {
    return this.variant;
  }
  setLocale(c) {
    this.locale = c;
  }
  getExercise() {
    return this.exercise;
  }
  async setExercise(c) {
    var p;
    this.abortPending(), this.exercise = c, (p = c.validation) != null && p.mode && (this.mode = c.validation.mode), this.assertions = [], this.startedAt = void 0, this.completedAt = void 0, this.scope.clear(), await this.registerExerciseDefinitions(), c.initialAssertions && c.initialAssertions.length > 0 && (this.assertions = c.initialAssertions.map((g, d) => ({
      ...g,
      sequence: d + 1
    })), await this.revalidateAll());
  }
  async registerExerciseDefinitions() {
    this.scope.clear();
    const c = this.exercise.definitions ?? [];
    for (const p of c) {
      const g = dr(p.expression, {
        decimalSeparator: this.resolveDecimalSeparator()
      }), d = hi(g);
      if (!d) continue;
      const v = jc(d.lhs), _ = Ei(d.rhs) ? { canonicalJson: void 0 } : await this.adapter.parse(d.rhs, {
        decimalSeparator: this.resolveDecimalSeparator()
      });
      if (v)
        this.scope.registerLockedDefinition(p, {
          kind: "function",
          name: v.fnName,
          paramNames: v.argsLatex,
          rhsLatex: d.rhs,
          canonicalRhs: _.canonicalJson
        });
      else {
        const E = this.extractVarNameFromLhs(d.lhs);
        E && this.scope.registerLockedDefinition(p, {
          kind: "variable",
          name: E,
          rhsLatex: d.rhs,
          canonicalRhs: _.canonicalJson
        });
      }
    }
  }
  extractVarNameFromLhs(c) {
    return Uc(c);
  }
  getMultiArgFunctions() {
    const c = /* @__PURE__ */ new Set();
    for (const p of this.scope.listFunctions())
      p.paramNames.length > 1 && c.add(p.name);
    return c;
  }
  resolveDecimalSeparator() {
    var p;
    const c = (p = this.exercise.validation) == null ? void 0 : p.decimalSeparator;
    return c === "," || c === "." ? c : this.locale.toLowerCase().startsWith("pt") ? "," : ".";
  }
  abortPending() {
    this.activeAbortController && (this.activeAbortController.abort(), this.activeAbortController = null);
  }
  expandWithScope(c) {
    if (!(this.adapter instanceof Et)) return c;
    const p = this.scope.getVariableSubstitutions(), g = Object.keys(p);
    if (g.length === 0) return c;
    let d = c;
    for (let v = 0; v < 10; v++) {
      const w = Qt(d), _ = {};
      let E = !1;
      for (const $ of g)
        w.has($) && (_[$] = p[$], E = !0);
      if (!E) break;
      const C = this.adapter.substituteMany(d, _);
      if (C === null || JSON.stringify(C) === JSON.stringify(d)) break;
      d = C;
    }
    return d;
  }
  async resolveInlineDerivatives(c, p) {
    if (!(this.adapter instanceof Et)) return c;
    const g = /([a-zA-Z]+)'\s*\(([^()]+)\)/g;
    if (!g.test(c)) return c;
    g.lastIndex = 0;
    let d = "", v = 0, w;
    const _ = this.resolveDecimalSeparator(), E = this.getMultiArgFunctions();
    for (; (w = g.exec(c)) !== null; ) {
      const C = w[1], $ = w[2].trim(), G = this.scope.getFunction(C);
      if (!G) continue;
      const A = await this.adapter.differentiate(G.rhsLatex, G.paramNames[0], p);
      if (!A) continue;
      let D = A;
      if ($ !== G.paramNames[0]) {
        const re = await this.adapter.parse($, { decimalSeparator: _, multiArgFunctions: E });
        if (re.valid && re.canonicalJson !== void 0) {
          const O = this.adapter.substituteMany(A, {
            [G.paramNames[0]]: this.expandWithScope(re.canonicalJson)
          });
          O !== null && (D = O);
        }
      }
      const z = this.adapter.toLatex(this.expandWithScope(D));
      z && (d += c.slice(v, w.index) + `(${z})`, v = g.lastIndex);
    }
    return v === 0 ? c : (d += c.slice(v), d);
  }
  async parseAssertionInput(c) {
    const p = this.resolveDecimalSeparator(), g = this.getMultiArgFunctions(), d = Zc(c, { decimalSeparator: p, multiArgFunctions: g });
    if (!d.valid)
      return { valid: !1, error: d.error };
    const v = hi(d.normalized);
    if (v) {
      const _ = !!Gc(v.lhs) || !!Mc(v.lhs) || !!Ic(v.lhs);
      if (Ei(d.normalized))
        return { valid: !0, canonicalJson: void 0 };
      if (_) {
        if (/\\infty/.test(v.rhs.trim()))
          return { valid: !0, canonicalJson: void 0 };
        const C = await this.resolveInlineDerivatives(v.rhs), $ = await this.adapter.parse(C, { decimalSeparator: p, multiArgFunctions: g });
        return $.valid ? { valid: !0, canonicalJson: $.canonicalJson } : { valid: !1, error: $.error };
      }
      const E = await this.resolveInlineDerivatives(v.rhs);
      if (E !== v.rhs) {
        const C = `${v.lhs} = ${E}`, $ = await this.adapter.parse(C, { decimalSeparator: p, multiArgFunctions: g });
        return $.valid ? { valid: !0, canonicalJson: $.canonicalJson } : { valid: !1, error: $.error };
      }
    } else if (Ei(d.normalized))
      return { valid: !0, canonicalJson: void 0 };
    const w = await this.adapter.parse(c, { decimalSeparator: p, multiArgFunctions: g });
    return w.valid ? { valid: !0, canonicalJson: w.canonicalJson } : { valid: !1, error: w.error };
  }
  async addAssertion(c) {
    const p = await this.parseAssertionInput(c);
    if (!p.valid)
      return { assertion: {
        id: Dc("assert"),
        sequence: this.assertions.length + 1,
        latex: c.trim(),
        status: "invalid_syntax",
        feedback: {
          message: p.error || "Sintaxe matemática inválida.",
          severity: "error"
        },
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      }, added: !1 };
    this.startedAt || (this.startedAt = (/* @__PURE__ */ new Date()).toISOString());
    const g = (/* @__PURE__ */ new Date()).toISOString(), d = {
      id: Dc("assert"),
      sequence: this.assertions.length + 1,
      latex: c.trim(),
      canonical: p.canonicalJson,
      status: "validating",
      hintLevel: 0,
      createdAt: g
    };
    return this.assertions.push(d), this.abortPending(), this.activeAbortController = new AbortController(), await this.validateSingleAssertion(
      d,
      this.assertions.slice(0, -1),
      this.activeAbortController.signal
    ), this.recomputeCompletionTimestamp(), { assertion: { ...d }, added: !0 };
  }
  async updateAssertion(c, p) {
    const g = this.assertions.findIndex((v) => v.id === c);
    if (g === -1)
      return this.addAssertion(p);
    const d = await this.parseAssertionInput(p);
    if (!d.valid)
      return { assertion: {
        ...this.assertions[g],
        latex: p.trim(),
        status: "invalid_syntax",
        feedback: {
          message: d.error || "Sintaxe matemática inválida.",
          severity: "error"
        }
      }, added: !1 };
    this.assertions[g] = {
      ...this.assertions[g],
      latex: p.trim(),
      canonical: d.canonicalJson,
      hintLevel: 0,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    for (let v = g + 1; v < this.assertions.length; v++)
      this.assertions[v].isStale = !0;
    return await this.revalidateAll(), { assertion: { ...this.assertions[g] }, added: !0 };
  }
  async removeAssertion(c) {
    const p = this.assertions.findIndex((g) => g.id === c);
    if (p !== -1) {
      this.assertions.splice(p, 1);
      for (let g = 0; g < this.assertions.length; g++)
        this.assertions[g].sequence = g + 1, g >= p && (this.assertions[g].isStale = !0);
      await this.revalidateAll();
    }
  }
  async revalidateAll() {
    this.abortPending(), this.activeAbortController = new AbortController();
    const c = this.activeAbortController.signal;
    this.scope.clearUnlocked();
    for (let p = 0; p < this.assertions.length && !c.aborted; p++) {
      const g = this.assertions[p];
      g.sequence = p + 1, g.isStale = !1, await this.validateSingleAssertion(
        g,
        this.assertions.slice(0, p),
        c
      );
    }
    this.recomputeCompletionTimestamp();
  }
  revealNextHint(c) {
    var v, w;
    const p = this.assertions.find((_) => _.id === c);
    if (!p) return null;
    const g = ((w = (v = p.feedback) == null ? void 0 : v.hints) == null ? void 0 : w.length) ?? 0, d = p.hintLevel ?? 0;
    return d < g && (p.hintLevel = d + 1), { ...p };
  }
  getAssertions() {
    return this.assertions.map((c) => ({ ...c }));
  }
  getMatchedGoalIds() {
    var p;
    const c = /* @__PURE__ */ new Set();
    for (const g of this.assertions)
      g.status === "correct" && g.stepKind === "goal_match" && ((p = g.validation) != null && p.matchedExpectedResultId) && c.add(g.validation.matchedExpectedResultId);
    return Array.from(c);
  }
  getResult() {
    const c = this.getMatchedGoalIds(), p = this.assertions.length, g = this.assertions.filter((w) => w.status === "correct").length, d = this.assertions.filter(
      (w) => w.status === "pending" || w.status === "validating"
    ).length, v = this.assertions.filter((w) => w.status === "incorrect").length;
    return {
      exerciseId: this.exercise.id,
      mode: this.mode,
      assertions: this.getAssertions(),
      matchedGoalIds: c,
      progress: {
        totalAssertions: p,
        correctAssertions: g,
        pendingAssertions: d,
        incorrectAssertions: v
      },
      completed: this.isCompleted(c, v),
      startedAt: this.startedAt,
      completedAt: this.completedAt
    };
  }
  async restoreResult(c) {
    this.abortPending(), this.mode = c.mode ?? this.mode, this.startedAt = c.startedAt, this.completedAt = c.completedAt, this.assertions = (c.assertions ?? []).map((p, g) => ({
      ...p,
      sequence: g + 1
    })), await this.revalidateAll();
  }
  reset() {
    this.abortPending(), this.assertions = [], this.startedAt = void 0, this.completedAt = void 0, this.scope.clearUnlocked();
  }
  isCompleted(c, p) {
    if (this.variant === "scratchpad") return !1;
    const d = (this.exercise.expectedResults ?? []).filter((w) => w.required !== !1);
    return d.length === 0 || !d.every((w) => c.includes(w.id)) ? !1 : this.mode === "strict" ? p === 0 : !0;
  }
  recomputeCompletionTimestamp() {
    const c = this.getMatchedGoalIds(), p = this.assertions.filter((g) => g.status === "incorrect").length;
    this.isCompleted(c, p) ? this.completedAt || (this.completedAt = (/* @__PURE__ */ new Date()).toISOString()) : this.completedAt = void 0;
  }
  async validateSingleAssertion(c, p, g) {
    var Ce, Xe, Vt;
    const d = this.resolveDecimalSeparator(), v = this.getMultiArgFunctions(), w = dr(c.latex, { decimalSeparator: d, multiArgFunctions: v }), _ = g0(w, this.scope);
    if (c.intent = _.intent, _.intent === "expression") {
      if (this.variant === "scratchpad") {
        let W = "";
        if (Ei(w)) {
          const te = Jr(w, this.scope);
          if (!te.ok) {
            c.status = "incorrect", c.stepKind = null, c.feedback = { message: te.error || "Expressão matricial inválida.", severity: "error" };
            return;
          }
          if (((Ce = te.value) == null ? void 0 : Ce.kind) === "scalar" && this.adapter instanceof Et) {
            const ae = await this.adapter.parse(te.value.latex, { decimalSeparator: d });
            if (ae.valid && ae.canonicalJson) {
              const ne = this.adapter.simplifyJson(this.expandWithScope(ae.canonicalJson));
              W = `Resultado: ${this.adapter.toLatex(ne)}`;
            }
          }
        } else {
          const te = await this.adapter.parse(w, { decimalSeparator: d });
          if (te.valid && te.canonicalJson && this.adapter instanceof Et) {
            const ae = this.expandWithScope(te.canonicalJson), ne = this.adapter.simplifyJson(ae), L = this.adapter.toLatex(ne);
            L && L !== w && (W = `Forma simplificada: $${L}$`);
          }
        }
        c.status = "unverified", c.stepKind = null, c.feedback = {
          message: "Expressão registrada no rascunho.",
          detail: W || void 0,
          severity: "info"
        }, c.validation = {
          engineId: this.adapter.id,
          method: "scratchpad",
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
      this.mode === "exploratory" ? (c.status = "unverified", c.stepKind = null, c.feedback = {
        message: "Expressão válida registrada sem verificação de igualdade (modo exploratório).",
        severity: "info"
      }) : (c.status = "incomplete", c.stepKind = null, c.feedback = {
        message: "Expressão sem igualdade. Escreva uma afirmação completa (ex.: f(1) = 15 ou f'(x) = ...).",
        severity: "warning"
      }), c.validation = {
        engineId: this.adapter.id,
        validatedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      return;
    }
    const E = _.lhs ?? "", C = _.rhs ?? "", $ = await this.resolveInlineDerivatives(C, g), G = Ei($), A = /^\s*[+-]?\\infty\s*$/.test($);
    let D, z, re, O = !1, P = null;
    if (G) {
      const W = Jr($, this.scope);
      if (!W.ok || !W.value) {
        c.status = "incorrect", c.stepKind = null, c.feedback = { message: W.error || "Matriz inválida no lado direito.", severity: "error" };
        return;
      }
      if (W.value.kind === "matrix")
        P = W.value, c.canonical = h0(P);
      else {
        const te = await this.adapter.parse(W.value.latex, { decimalSeparator: d });
        if (!te.valid) {
          c.status = "invalid_syntax", c.feedback = { message: te.error || "Expressão inválida.", severity: "error" };
          return;
        }
        D = te.canonicalJson, z = te.rawJson ?? D, re = this.expandWithScope(D), O = Qt(re).size > 0;
      }
    } else if (!A) {
      const W = await this.adapter.parse($, { decimalSeparator: d });
      if (!W.valid || W.canonicalJson === void 0) {
        c.status = "invalid_syntax", c.stepKind = null, c.feedback = {
          message: W.error || "Lado direito da igualdade inválido.",
          severity: "error"
        };
        return;
      }
      D = W.canonicalJson, z = W.rawJson ?? D, re = this.expandWithScope(D), O = Qt(re).size > 0;
    }
    if (_.intent === "auxiliary_definition") {
      _.fnName && (_.argsLatex || _.argLatex) ? this.scope.registerAuxiliaryFunction(
        _.fnName,
        _.argsLatex ?? [_.argLatex],
        $,
        D !== void 0 ? this.expandWithScope(D) : void 0
      ) : _.varName && this.scope.registerAuxiliaryVariable(
        _.varName,
        $,
        D !== void 0 ? this.expandWithScope(D) : void 0,
        c.sequence
      );
      const W = ((Vt = (Xe = hi(c.latex)) == null ? void 0 : Xe.lhs) == null ? void 0 : Vt.trim()) || Bc(E);
      c.status = "correct", c.stepKind = "intermediate", c.feedback = {
        message: this.variant === "scratchpad" ? `Definição $${W}$ registrada no rascunho.` : `Definição auxiliar $${W}$ registrada.`,
        severity: "success"
      }, c.validation = {
        engineId: this.adapter.id,
        method: "scope_definition",
        validatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }, await this.tryMatchExpectedGoal(c, re ?? D, z, O, P, g);
      return;
    }
    let U = !1, j = "symbolic";
    if (_.intent === "evaluation") {
      const W = _.fnName ?? "", te = this.scope.getFunction(W);
      if (!te) {
        c.status = "incorrect", c.stepKind = null, c.feedback = xt("unknown_function", { fnName: W }), c.validation = { engineId: this.adapter.id, validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
        return;
      }
      const ae = _.argsLatex ?? [_.argLatex ?? ""];
      if (ae.length !== te.paramNames.length) {
        c.status = "incorrect", c.stepKind = null, c.feedback = {
          message: `A função ${W} espera ${te.paramNames.length} argumento(s), mas recebeu ${ae.length}.`,
          severity: "error"
        };
        return;
      }
      const ne = ae.every((me, pt) => me === te.paramNames[pt]);
      if (ne && !te.locked && this.variant === "scratchpad") {
        this.scope.registerAuxiliaryFunction(W, te.paramNames, $, re), c.status = "correct", c.stepKind = "intermediate", c.feedback = {
          message: `Função ${W}(${te.paramNames.join(", ")}) atualizada no rascunho.`,
          severity: "success"
        }, c.validation = { engineId: this.adapter.id, method: "scope_definition", validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
        return;
      }
      let L = null;
      if (ne)
        L = te.canonicalRhs ?? null;
      else if (te.canonicalRhs !== void 0) {
        const me = {};
        let pt = !0;
        for (let $e = 0; $e < te.paramNames.length; $e++) {
          const qe = await this.adapter.parse(ae[$e], { decimalSeparator: d });
          if (!qe.valid || qe.canonicalJson === void 0) {
            pt = !1;
            break;
          }
          me[te.paramNames[$e]] = this.expandWithScope(qe.canonicalJson);
        }
        pt && (this.adapter instanceof Et ? L = this.adapter.substituteMany(te.canonicalRhs, me) : L = te.canonicalRhs);
      }
      if (L === null) {
        c.status = "incorrect", c.stepKind = null, c.feedback = xt("arithmetic_or_eval", { fnName: W });
        return;
      }
      const _e = await this.adapter.checkEquivalence(
        this.expandWithScope(L),
        re,
        te.paramNames[0],
        g
      );
      if (j = _e.method, _e.equivalent === !0 && !(this.mode === "strict" && _e.method === "numerical_check"))
        U = !0;
      else {
        const me = this.findMatchingGoalHint(_.targetKey);
        c.status = "incorrect", c.stepKind = null, c.feedback = xt(
          ne && te.locked ? "scope_override" : "arithmetic_or_eval",
          {
            fnName: W,
            matchedGoal: me,
            allowRevealReference: this.mode !== "strict"
          }
        ), c.validation = {
          engineId: this.adapter.id,
          method: _e.method,
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
    } else if (_.intent === "derivative")
      if (_.isGradient) {
        const W = _.fnName ?? "", te = this.scope.getFunction(W);
        if (!te) {
          c.status = "incorrect", c.stepKind = null, c.feedback = xt("unknown_function", { fnName: W });
          return;
        }
        if (!P) {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: "Escreva o gradiente como um vetor/matriz (ex.: \\begin{bmatrix} ... \\\\ ... \\end{bmatrix}).",
            severity: "error"
          };
          return;
        }
        const ae = {};
        if (_.evalAtLatex) {
          const $e = Ii(_.evalAtLatex);
          if ($e.length !== te.paramNames.length) {
            c.status = "incorrect", c.feedback = {
              message: `O ponto de avaliação do gradiente de ${W} espera ${te.paramNames.length} coordenada(s).`,
              severity: "error"
            };
            return;
          }
          for (let qe = 0; qe < te.paramNames.length; qe++) {
            const we = await this.adapter.parse($e[qe], { decimalSeparator: d });
            we.valid && we.canonicalJson !== void 0 && (ae[te.paramNames[qe]] = this.expandWithScope(we.canonicalJson));
          }
        }
        const ne = [];
        for (const $e of te.paramNames) {
          let qe = await this.adapter.differentiate(te.rhsLatex, $e, g);
          if (!qe) {
            c.status = "incorrect", c.feedback = xt("derivative_error", {
              matchedGoal: this.findMatchingGoalHint(_.targetKey)
            });
            return;
          }
          if (Object.keys(ae).length > 0 && this.adapter instanceof Et) {
            const we = this.adapter.substituteMany(qe, ae);
            we !== null && (qe = we);
          }
          ne.push(
            this.adapter instanceof Et ? this.adapter.toLatex(qe) : String(qe)
          );
        }
        const L = {
          rows: ne.map(($e) => [$e]),
          numRows: ne.length,
          numCols: 1
        }, _e = {
          rows: [ne],
          numRows: 1,
          numCols: ne.length
        }, me = P.numRows === 1 && P.numCols === ne.length ? _e : L, pt = await Js(
          me,
          P,
          this.adapter,
          g
        );
        if (pt.equivalent)
          U = !0, j = pt.method;
        else {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: pt.message || "Uma ou mais componentes do vetor gradiente não conferem.",
            severity: "error"
          };
          return;
        }
      } else {
        const W = _.vars ? [..._.vars] : [_.varName ?? "x"];
        let te = _.innerExprLatex, ae = [W[0]];
        if (_.fnName) {
          const _e = this.scope.getFunction(_.fnName);
          if (!_e) {
            c.status = "incorrect", c.stepKind = null, c.feedback = xt("unknown_function", {
              fnName: _.fnName
            }), c.validation = { engineId: this.adapter.id, validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
            return;
          }
          if (te = _e.rhsLatex, ae = _e.paramNames, _.evalAtLatex && _e.paramNames.length === 1 && !W.some((me) => me !== "x"))
            for (let me = 0; me < W.length; me++) W[me] = _e.paramNames[0];
        }
        if (!te) {
          c.status = "invalid_syntax", c.stepKind = null, c.feedback = {
            message: "Não foi possível identificar a expressão a derivar.",
            severity: "error"
          };
          return;
        }
        if (/\\max\s*\(\s*0\s*,|ReLU/i.test(te) && _.evalAtLatex === "0") {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: "A função ReLU tem uma quina em z = 0 (não é diferenciável no sentido clássico; na prática usa-se subgradiente 0 ou 1).",
            severity: "warning"
          };
          return;
        }
        let ne = null;
        if (W.length > 1 && this.adapter instanceof Et ? ne = await this.adapter.differentiateOrder(te, W, g) : ne = await this.adapter.differentiate(te, W[0], g), !ne) {
          c.status = "incorrect", c.stepKind = null, c.feedback = xt("derivative_error", {
            matchedGoal: this.findMatchingGoalHint(_.targetKey)
          }), c.validation = { engineId: this.adapter.id, validatedAt: (/* @__PURE__ */ new Date()).toISOString() };
          return;
        }
        if (_.evalAtLatex && this.adapter instanceof Et) {
          const _e = Ii(_.evalAtLatex), me = {}, pt = _e.length === ae.length ? ae : [W[0]];
          for (let $e = 0; $e < Math.min(_e.length, pt.length); $e++) {
            const qe = await this.adapter.parse(_e[$e], { decimalSeparator: d });
            qe.valid && qe.canonicalJson !== void 0 && (me[pt[$e]] = this.expandWithScope(qe.canonicalJson));
          }
          if (Object.keys(me).length > 0) {
            const $e = this.adapter.substituteMany(ne, me);
            $e !== null && (ne = $e);
          }
        }
        const L = await this.adapter.checkEquivalence(
          this.expandWithScope(ne),
          re,
          W[0],
          g
        );
        if (j = L.method, L.equivalent === !0 && !(this.mode === "strict" && L.method === "numerical_check"))
          U = !0;
        else {
          c.status = "incorrect", c.stepKind = null, c.feedback = xt("derivative_error", {
            matchedGoal: this.findMatchingGoalHint(_.targetKey),
            allowRevealReference: this.mode !== "strict"
          }), c.validation = {
            engineId: this.adapter.id,
            method: L.method,
            validatedAt: (/* @__PURE__ */ new Date()).toISOString()
          };
          return;
        }
      }
    else if (_.intent === "equality") {
      const W = Mc(E), te = W ? null : Ic(E);
      if (W && this.adapter instanceof Et) {
        const ae = await a0(W, $, this.adapter, g);
        if (j = ae.method || "symbolic", !ae.valid) {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: ae.message || "O resultado da integral não confere.",
            severity: "error"
          };
          return;
        }
        if (ae.intermediate) {
          c.status = "correct", c.stepKind = "intermediate", c.feedback = { message: ae.message || "Passo intermediário válido.", severity: "info" };
          return;
        }
        U = !0;
      } else if (te && this.adapter instanceof Et) {
        const ae = await o0(te, $, this.adapter, g);
        if (j = ae.method || "symbolic", !ae.valid) {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: ae.message || "O valor do limite não confere.",
            severity: "error"
          };
          return;
        }
        U = !0;
      } else if (Ei(E) || Ei($)) {
        const ae = Jr(E, this.scope), ne = Jr($, this.scope);
        if (!ae.ok || !ae.value || !ne.ok || !ne.value) {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: ae.error || ne.error || "Expressão matricial inválida.",
            severity: "error"
          };
          return;
        }
        if (ae.value.kind !== ne.value.kind) {
          c.status = "incorrect", c.stepKind = null, c.feedback = {
            message: "Não é possível igualar uma matriz a um escalar.",
            severity: "error"
          };
          return;
        }
        if (ae.value.kind === "matrix" && ne.value.kind === "matrix") {
          const L = await Js(
            ae.value,
            ne.value,
            this.adapter,
            g
          );
          if (!L.equivalent) {
            c.status = "incorrect", c.stepKind = null, c.feedback = {
              message: L.message || "As matrizes não são equivalentes.",
              severity: "error"
            };
            return;
          }
          P = ne.value, U = !0, j = L.method;
        } else if (ae.value.kind === "scalar" && ne.value.kind === "scalar") {
          const L = await this.adapter.parse(ae.value.latex, { decimalSeparator: d }), _e = await this.adapter.parse(ne.value.latex, { decimalSeparator: d });
          if (!L.valid || !_e.valid || L.canonicalJson === void 0 || _e.canonicalJson === void 0) {
            c.status = "invalid_syntax", c.feedback = { message: "Expressão escalar inválida.", severity: "error" };
            return;
          }
          const me = await this.adapter.checkEquivalence(
            this.expandWithScope(L.canonicalJson),
            this.expandWithScope(_e.canonicalJson),
            void 0,
            g
          );
          if (me.equivalent !== !0) {
            c.status = "incorrect", c.stepKind = null, c.feedback = xt("equality_false");
            return;
          }
          U = !0, j = me.method;
        }
      } else {
        const ae = await this.adapter.parse(E, { decimalSeparator: d });
        if (!ae.valid || ae.canonicalJson === void 0) {
          c.status = "invalid_syntax", c.stepKind = null, c.feedback = {
            message: ae.error || "Lado esquerdo da igualdade inválido.",
            severity: "error"
          };
          return;
        }
        const ne = await this.adapter.checkEquivalence(
          this.expandWithScope(ae.canonicalJson),
          re,
          void 0,
          g
        );
        if (j = ne.method, ne.equivalent === !0 && !(this.mode === "strict" && ne.method === "numerical_check"))
          U = !0;
        else {
          c.status = "incorrect", c.stepKind = null, c.feedback = xt("equality_false"), c.validation = {
            engineId: this.adapter.id,
            method: ne.method,
            validatedAt: (/* @__PURE__ */ new Date()).toISOString()
          };
          return;
        }
      }
    }
    if (!U) return;
    if (re !== void 0) {
      const W = await y0(
        _.targetKey,
        re,
        p,
        this.adapter,
        g,
        (te) => this.expandWithScope(te)
      );
      if (!W.coherent) {
        c.status = "incorrect", c.stepKind = "contradiction", c.feedback = xt("contradiction", {
          contradictsSequence: W.contradictsSequence,
          contradictsLatex: W.contradictsLatex
        }), c.validation = {
          engineId: this.adapter.id,
          method: j,
          validatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return;
      }
    }
    c.status = "correct", c.stepKind = "intermediate", c.validation = {
      engineId: this.adapter.id,
      method: j,
      validatedAt: (/* @__PURE__ */ new Date()).toISOString()
    }, await this.tryMatchExpectedGoal(
      c,
      re ?? D,
      z,
      O,
      P,
      g
    ) || (c.feedback = {
      message: "Passo matematicamente válido.",
      severity: "success"
    });
  }
  async tryMatchExpectedGoal(c, p, g, d, v, w) {
    const _ = this.exercise.expectedResults ?? [];
    if (_.length === 0) return !1;
    const E = this.resolveDecimalSeparator(), C = hi(
      dr(c.latex, { decimalSeparator: E })
    );
    if (!C) return !1;
    for (const $ of _) {
      const G = [$.latex, ...$.acceptedFormsLatex ?? []];
      for (const A of G) {
        const D = dr(A, { decimalSeparator: E }), z = hi(D);
        if (!z || mr(C.lhs) !== mr(z.lhs))
          continue;
        if (v || Ei(z.rhs)) {
          const P = Jr(z.rhs, this.scope);
          if (!P.ok || !P.value || P.value.kind !== "matrix" || !v || !(await Js(
            v,
            P.value,
            this.adapter,
            w
          )).equivalent) continue;
          return $.requireSimplified && !await p0(v, this.adapter) ? (c.stepKind = "intermediate", c.feedback = xt("unsimplified"), !0) : (c.stepKind = "goal_match", c.validation = {
            engineId: this.adapter.id,
            ...c.validation,
            matchedExpectedResultId: $.id
          }, c.feedback = {
            message: $.description ? `Meta concluída: ${$.description}` : "Meta concluída!",
            severity: "success"
          }, !0);
        }
        if (/^\s*[+-]?\\infty\s*$/.test(z.rhs) && /^\s*[+-]?\\infty\s*$/.test(C.rhs)) {
          if (mr(z.rhs.replace(/^\+/, "")) !== mr(C.rhs.replace(/^\+/, "")))
            continue;
          return c.stepKind = "goal_match", c.validation = {
            engineId: this.adapter.id,
            ...c.validation,
            matchedExpectedResultId: $.id
          }, c.feedback = {
            message: $.description ? `Meta concluída: ${$.description}` : "Meta concluída!",
            severity: "success"
          }, !0;
        }
        const re = await this.adapter.parse(z.rhs, { decimalSeparator: E });
        if (!(!re.valid || re.canonicalJson === void 0 || (await this.adapter.checkEquivalence(
          p,
          this.expandWithScope(re.canonicalJson),
          void 0,
          w
        )).equivalent !== !0)) {
          if ($.requireSimplified && g !== void 0) {
            const P = Qt(re.canonicalJson), U = await this.adapter.parse(C.rhs, { decimalSeparator: E });
            if (U.valid && U.canonicalJson !== void 0) {
              const j = Qt(U.canonicalJson), Ie = this.scope.getVariableSubstitutions();
              if (Array.from(j).some(
                (Xe) => Xe in Ie && !P.has(Xe)
              ))
                return c.stepKind = "intermediate", c.feedback = {
                  message: "Passo válido usando variável auxiliar! Substitua de volta nos termos originais para concluir a meta.",
                  severity: "info"
                }, !0;
            }
          }
          return $.requireSimplified && !this.adapter.isSimplified(g, d) ? (c.stepKind = "intermediate", c.feedback = xt("unsimplified"), !0) : (c.stepKind = "goal_match", c.validation = {
            engineId: this.adapter.id,
            ...c.validation,
            matchedExpectedResultId: $.id
          }, c.feedback = {
            message: $.description ? `Meta concluída: ${$.description}` : "Meta concluída!",
            severity: "success"
          }, !0);
        }
      }
    }
    return !1;
  }
  findMatchingGoalHint(c) {
    if (!c) return;
    const p = mr(c);
    return (this.exercise.expectedResults ?? []).find((g) => {
      const d = hi(dr(g.latex));
      return d && mr(d.lhs) === p;
    });
  }
}
function mr(y) {
  return y.replace(/\s+/g, "");
}
function _0(y, c) {
  var d;
  const p = [], g = y.title || (c.exerciseId === "scratchpad" ? "Rascunho Matemático" : "Resolução Passo a Passo");
  if (p.push(`## ${g}`), y.statement && p.push("", y.statement), y.definitions && y.definitions.length > 0) {
    p.push("", "**Definições:**");
    for (const v of y.definitions)
      p.push(`- $${v.expression}$`);
  }
  if (c.assertions.length > 0) {
    p.push("", "**Passo a passo:**");
    for (const v of c.assertions) {
      const w = v.status === "correct" ? v.stepKind === "goal_match" ? "✓ Meta concluída" : "✓ Passo válido" : v.status === "incorrect" ? v.stepKind === "contradiction" ? "✕ Contradição" : "✕ Incorreta" : v.status === "incomplete" ? "! Incompleta" : "• Registrada";
      p.push(`${v.sequence}. $$${v.latex}$$ *(${w})*`), (d = v.feedback) != null && d.message && p.push(`   > ${v.feedback.detail ? `${v.feedback.message} (${v.feedback.detail})` : v.feedback.message}`);
    }
  }
  return p.join(`
`);
}
export {
  Et as CortexEngineAdapter,
  N0 as MathWorkspaceCore,
  d0 as ScopeManager,
  xt as buildErrorFeedback,
  y0 as checkCoherence,
  Js as checkMatrixEquivalence,
  g0 as classifyAssertionIntent,
  Ei as containsMatrixSyntax,
  b0 as convertNonMathTextToFormula,
  Wc as countAstNodes,
  Bc as denormalizeLatexString,
  Sc as denormalizeSymbolToLatex,
  Qg as detectNonMathTextSegments,
  Jr as evaluateLinearExpression,
  Me as evaluateMathJson,
  wc as expandActivationFunctions,
  _0 as exportResultToMarkdown,
  Qt as extractSymbols,
  p0 as isMatrixSimplified,
  Hg as normalizeDecoratedSymbols,
  Oc as normalizeKnownOperators,
  dr as normalizeLatex,
  x0 as numericalDerivativeAt,
  Uc as parseAssignableVariableLhs,
  Gc as parseDerivativeTarget,
  jc as parseFunctionCall,
  Mc as parseIntegralExpression,
  Ic as parseLimitExpression,
  c0 as parseMatrixLiteral,
  Zc as preValidateLatex,
  hi as splitTopLevelEquality,
  a0 as validateIntegralEquality,
  o0 as validateLimitEquality
};
