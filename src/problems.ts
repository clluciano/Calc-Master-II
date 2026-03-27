export interface Problem {
  id: number;
  question: string;
  concept: string;
  solution: string;
  chapter: string;
  section: string;
}

export const problems: Problem[] = [
  {
    id: 1,
    question: "Evaluate the integral: $\\int x \\cos(x) \\, dx$",
    concept: "Integration by Parts (Section 7.1): This technique is based on the product rule for differentiation. It is used when the integrand is a product of two functions, typically where one becomes simpler when differentiated (like $x$) and the other is easy to integrate (like $\\cos(x)$). The formula is $\\int u \\, dv = uv - \\int v \\, du$.",
    solution: "Using integration by parts with $u = x$ and $dv = \\cos(x) \\, dx$, we get $du = dx$ and $v = \\sin(x)$. The formula $\\int u \\, dv = uv - \\int v \\, du$ gives: $x \\sin(x) - \\int \\sin(x) \\, dx = x \\sin(x) + \\cos(x) + C$.",
    chapter: "7",
    section: "7.1"
  },
  {
    id: 2,
    question: "Evaluate the integral: $\\int \\sin^3(x) \\cos^2(x) \\, dx$",
    concept: "Trigonometric Integrals (Section 7.2): These integrals involve products of powers of sine and cosine. When the power of sine is odd, we can save one sine factor to serve as $du$ and convert the remaining even power of sine to cosine using the identity $\\sin^2(x) = 1 - \\cos^2(x)$. This allows for a simple $u$-substitution where $u = \\cos(x)$.",
    solution: "Since the power of sine is odd, save one sine factor and use $\\sin^2(x) = 1 - \\cos^2(x)$. Let $u = \\cos(x)$, then $du = -\\sin(x) \\, dx$. The integral becomes: $-\\int (1 - u^2) u^2 \\, du = -\\int (u^2 - u^4) \\, du = -(u^3/3 - u^5/5) + C = \\frac{\\cos^5(x)}{5} - \\frac{\\cos^3(x)}{3} + C$.",
    chapter: "7",
    section: "7.2"
  },
  {
    id: 3,
    question: "Evaluate the integral: $\\int \\frac{dx}{\\sqrt{a^2 - x^2}}$",
    concept: "Trigonometric Substitution (Section 7.3): This method is used to evaluate integrals containing radical expressions like $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$, or $\\sqrt{x^2 - a^2}$. By substituting $x = a \\sin(\\theta)$, we use the identity $1 - \\sin^2(\\theta) = \\cos^2(\\theta)$ to eliminate the radical, transforming the algebraic integral into a trigonometric one.",
    solution: "Use the substitution $x = a \\sin(\\theta)$, then $dx = a \\cos(\\theta) \\, d\\theta$. The integral becomes: $\\int \\frac{a \\cos(\\theta) \\, d\\theta}{a \\cos(\\theta)} = \\int d\\theta = \\theta + C = \\arcsin(x/a) + C$.",
    chapter: "7",
    section: "7.3"
  },
  {
    id: 4,
    question: "Determine whether the series converges or diverges: $\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 1}$",
    concept: "The Integral Test (Section 11.3): This test relates the convergence of a series $\\sum a_n$ to the convergence of a corresponding improper integral $\\int f(x) \\, dx$. If $f(x)$ is a continuous, positive, and decreasing function such that $f(n) = a_n$, then the series and the integral either both converge or both diverge.",
    solution: "Compare with the integral $\\int_{1}^{\\infty} \\frac{dx}{x^2 + 1} = [\\arctan(x)]_{1}^{\\infty} = \\pi/2 - \\pi/4 = \\pi/4$. Since the integral converges, the series converges by the Integral Test.",
    chapter: "11",
    section: "11.3"
  },
  {
    id: 5,
    question: "Find the Taylor series for $f(x) = e^x$ centered at $a = 0$.",
    concept: "Taylor and Maclaurin Series (Section 11.10): A Taylor series represents a function as an infinite sum of terms calculated from the values of the function's derivatives at a single point. When the center is $a = 0$, it is specifically called a Maclaurin series. For $e^x$, all derivatives are equal to the function itself, leading to a very clean power series representation.",
    solution: "The derivatives of $f(x) = e^x$ are all $f^{(n)}(x) = e^x$. At $x = 0$, $f^{(n)}(0) = 1$. The Taylor series is $\\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!} x^n = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$.",
    chapter: "11",
    section: "11.10"
  },
  {
    id: 6,
    question: "Evaluate the integral: $\\int x^2 e^x \\, dx$",
    concept: "Integration by Parts (Section 7.1): Sometimes integration by parts must be applied multiple times. Here, we choose $u = x^2$ to reduce its power through differentiation. After one application, we are left with an integral of $xe^x$, which requires a second application of the formula to fully solve.",
    solution: "Apply integration by parts twice. First, $u = x^2, dv = e^x \\, dx \\rightarrow du = 2x \\, dx, v = e^x$. Result: $x^2e^x - 2\\int xe^x \\, dx$. Second, $u = x, dv = e^x \\, dx \\rightarrow du = dx, v = e^x$. Result: $x^2e^x - 2(xe^x - e^x) + C = e^x(x^2 - 2x + 2) + C$.",
    chapter: "7",
    section: "7.1"
  },
  {
    id: 7,
    question: "Determine if the series $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n}$ converges.",
    concept: "Alternating Series Test (Section 11.5): This test is used for series whose terms alternate in sign. A series $\\sum (-1)^{n-1} b_n$ converges if: (1) the terms $b_n$ are positive, (2) the terms $b_n$ are decreasing ($b_{n+1} \\le b_n$), and (3) the limit of $b_n$ as $n$ approaches infinity is 0. This is the case for the alternating harmonic series.",
    solution: "The series is the alternating harmonic series. Let $b_n = 1/n. (i) b_{n+1} < b_n$ for all $n. (ii) \\lim_{n \\to \\infty} 1/n = 0$. Both conditions of the Alternating Series Test are met, so the series converges.",
    chapter: "11",
    section: "11.5"
  },
  {
    id: 8,
    question: "Evaluate the integral: $\\int \\frac{x + 5}{x^2 + x - 2} \\, dx$",
    concept: "Partial Fractions (Section 7.4): This algebraic technique is used to integrate rational functions (ratios of polynomials). We decompose a complex fraction into a sum of simpler fractions whose denominators are the factors of the original denominator. This typically results in integrals that can be solved using logarithms or arctangents.",
    solution: "Factor the denominator: $x^2 + x - 2 = (x + 2)(x - 1)$. Partial fraction decomposition: $\\frac{x + 5}{(x + 2)(x - 1)} = \\frac{A}{x + 2} + \\frac{B}{x - 1}$. Solving for $A$ and $B$: $x + 5 = A(x - 1) + B(x + 2)$. For $x = 1$: $6 = 3B \\rightarrow B = 2$. For $x = -2$: $3 = -3A \\rightarrow A = -1$. Integral: $\\int (\\frac{-1}{x + 2} + \\frac{2}{x - 1}) \\, dx = -\\ln|x + 2| + 2\\ln|x - 1| + C$.",
    chapter: "7",
    section: "7.4"
  },
  {
    id: 9,
    question: "Evaluate the integral: $\\int \\tan^3(x) \\sec^4(x) \\, dx$",
    concept: "Trigonometric Integrals (Section 7.2): When integrating products of tangent and secant, if the power of secant is even, we can save a $\\sec^2(x)$ factor for $du$ and convert the remaining secants to tangents using $\\sec^2(x) = 1 + \\tan^2(x)$.",
    solution: "Save $\\sec^2(x)$ and let $u = \\tan(x)$, then $du = \\sec^2(x) \\, dx$. The integral becomes $\\int u^3 (1 + u^2) \\, du = \\int (u^3 + u^5) \\, du = \\frac{u^4}{4} + \\frac{u^6}{6} + C = \\frac{\\tan^4(x)}{4} + \\frac{\\tan^6(x)}{6} + C$.",
    chapter: "7",
    section: "7.2"
  },
  {
    id: 10,
    question: "Evaluate the improper integral: $\\int_{1}^{\\infty} \\frac{1}{x^2} \\, dx$",
    concept: "Improper Integrals (Section 7.8): An improper integral is an integral where either the interval is infinite or the integrand has an infinite discontinuity. We evaluate them using limits: $\\int_{a}^{\\infty} f(x) \\, dx = \\lim_{t \\to \\infty} \\int_{a}^{t} f(x) \\, dx$.",
    solution: "$\\lim_{t \\to \\infty} \\int_{1}^{t} x^{-2} \\, dx = \\lim_{t \\to \\infty} [-\\frac{1}{x}]_{1}^{t} = \\lim_{t \\to \\infty} (-\\frac{1}{t} + 1) = 1$. The integral converges to 1.",
    chapter: "7",
    section: "7.8"
  },
  {
    id: 11,
    question: "Find the area of the region bounded by $y = x^2$ and $y = x$.",
    concept: "Areas Between Curves (Section 6.1): To find the area between two curves $f(x)$ and $g(x)$, we integrate the difference $|f(x) - g(x)|$ over the interval where they intersect.",
    solution: "The curves intersect where $x^2 = x$, so $x = 0$ and $x = 1$. In this interval, $x \\ge x^2$. Area = $\\int_{0}^{1} (x - x^2) \\, dx = [\\frac{x^2}{2} - \\frac{x^3}{3}]_{0}^{1} = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.",
    chapter: "6",
    section: "6.1"
  },
  {
    id: 12,
    question: "Find the volume of the solid obtained by rotating the region under $y = \\sqrt{x}$ from $x=0$ to $x=1$ about the $x$-axis.",
    concept: "Volumes (Section 6.2): The Disk Method is used when rotating a region about an axis. The volume is given by $V = \\int_{a}^{b} \\pi [f(x)]^2 \\, dx$.",
    solution: "$V = \\int_{0}^{1} \\pi (\\sqrt{x})^2 \\, dx = \\pi \\int_{0}^{1} x \\, dx = \\pi [\\frac{x^2}{2}]_{0}^{1} = \\frac{\\pi}{2}$.",
    chapter: "6",
    section: "6.2"
  },
  {
    id: 13,
    question: "Find the arc length of the curve $y = \\frac{2}{3}x^{3/2}$ from $x=0$ to $x=1$.",
    concept: "Arc Length (Section 8.1): The length of a curve $y = f(x)$ from $a$ to $b$ is $L = \\int_{a}^{b} \\sqrt{1 + [f'(x)]^2} \\, dx$.",
    solution: "$f'(x) = x^{1/2}$, so $1 + [f'(x)]^2 = 1 + x$. $L = \\int_{0}^{1} \\sqrt{1+x} \\, dx = [\\frac{2}{3}(1+x)^{3/2}]_{0}^{1} = \\frac{2}{3}(2\\sqrt{2} - 1)$.",
    chapter: "8",
    section: "8.1"
  },
  {
    id: 14,
    question: "Evaluate the integral: $\\int \\frac{1}{x^2 - 9} \\, dx$",
    concept: "Partial Fractions (Section 7.4): Decompose the rational function into simpler parts using the difference of squares: $x^2 - 9 = (x-3)(x+3)$.",
    solution: "$\\frac{1}{(x-3)(x+3)} = \\frac{A}{x-3} + \\frac{B}{x+3} \\rightarrow 1 = A(x+3) + B(x-3)$. $x=3 \\rightarrow A=1/6, x=-3 \\rightarrow B=-1/6$. Integral: $\\frac{1}{6} \\ln|x-3| - \\frac{1}{6} \\ln|x+3| + C = \\frac{1}{6} \\ln|\\frac{x-3}{x+3}| + C$.",
    chapter: "7",
    section: "7.4"
  },
  {
    id: 15,
    question: "Determine if the series $\\sum_{n=1}^{\\infty} \\frac{n}{2n+1}$ converges.",
    concept: "The Test for Divergence (Section 11.2): If $\\lim_{n \\to \\infty} a_n \\neq 0$, then the series $\\sum a_n$ diverges.",
    solution: "$\\lim_{n \\to \\infty} \\frac{n}{2n+1} = \\frac{1}{2}$. Since the limit is not zero, the series diverges by the Test for Divergence.",
    chapter: "11",
    section: "11.2"
  },
  {
    id: 16,
    question: "Find the radius of convergence of the power series $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$.",
    concept: "The Ratio Test (Section 11.6): Used to find the radius of convergence $R$. We calculate $L = \\lim_{n \\to \\infty} |\\frac{a_{n+1}}{a_n}|$. If $L < 1$, the series converges.",
    solution: "$\\lim_{n \\to \\infty} |\\frac{x^{n+1}}{(n+1)!} \\cdot \\frac{n!}{x^n}| = \\lim_{n \\to \\infty} |\\frac{x}{n+1}| = 0$. Since the limit is 0 for all $x$, the radius of convergence is $R = \\infty$.",
    chapter: "11",
    section: "11.6"
  },
  {
    id: 17,
    question: "Evaluate the integral: $\\int e^x \\sin(x) \\, dx$",
    concept: "Integration by Parts (Section 7.1): This is a 'looping' integral where applying parts twice returns the original integral, allowing us to solve for it algebraically.",
    solution: "Let $I = \\int e^x \\sin(x) \\, dx$. Use parts with $u = \\sin(x), dv = e^x \\, dx \\rightarrow I = e^x \\sin(x) - \\int e^x \\cos(x) \\, dx$. Use parts again on the second integral with $u = \\cos(x), dv = e^x \\, dx \\rightarrow I = e^x \\sin(x) - (e^x \\cos(x) + \\int e^x \\sin(x) \\, dx)$. So $I = e^x \\sin(x) - e^x \\cos(x) - I \\rightarrow 2I = e^x(\\sin(x) - \\cos(x)) \\rightarrow I = \\frac{1}{2}e^x(\\sin(x) - \\cos(x)) + C$.",
    chapter: "7",
    section: "7.1"
  },
  {
    id: 18,
    question: "Find the sum of the geometric series $\\sum_{n=1}^{\\infty} 3(\\frac{1}{2})^{n-1}$.",
    concept: "Geometric Series (Section 11.2): A geometric series $\\sum ar^{n-1}$ converges if $|r| < 1$ with sum $S = \\frac{a}{1-r}$.",
    solution: "Here $a = 3$ and $r = 1/2$. Since $|1/2| < 1$, the series converges. Sum $S = \\frac{3}{1 - 1/2} = \\frac{3}{1/2} = 6$.",
    chapter: "11",
    section: "11.2"
  },
  {
    id: 19,
    question: "Evaluate the integral: $\\int \\frac{1}{x \\ln(x)} \\, dx$",
    concept: "Substitution Rule (Section 5.5): Look for a function and its derivative within the integrand. Here, $\\ln(x)$ and its derivative $1/x$ are present.",
    solution: "Let $u = \\ln(x)$, then $du = \\frac{1}{x} \\, dx$. The integral becomes $\\int \\frac{1}{u} \\, du = \\ln|u| + C = \\ln|\\ln(x)| + C$.",
    chapter: "5",
    section: "5.5"
  },
  {
    id: 20,
    question: "Determine if the series $\\sum_{n=1}^{\\infty} \\frac{1}{n^p}$ converges for $p=2$.",
    concept: "p-Series Test (Section 11.3): The p-series $\\sum 1/n^p$ converges if $p > 1$ and diverges if $p \\le 1$.",
    solution: "Since $p = 2$ and $2 > 1$, the series converges by the p-series test.",
    chapter: "11",
    section: "11.3"
  }
];
