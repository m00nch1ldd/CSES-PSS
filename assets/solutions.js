window.CSES_SOLUTIONS = {
  "1068": {
    "difficulty": "Easy",
    "summary": "Print the Collatz sequence starting from n until it reaches 1. Each step either halves an even value or maps an odd value to 3n+1.",
    "crux": "The value can temporarily grow, so store it in a 64-bit integer even though the input itself is small.",
    "explanation": [
      "There is no hidden optimization here: the process itself is the answer. Simulate the rule exactly and print each visited value.",
      "The common mistake is using int. Some intermediate terms are larger than n, so long long keeps the implementation safe."
    ],
    "timeComplexity": "O(k), where k is the number of printed values.",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long n;\n    cin >> n;\n\n    while (true) {\n        cout << n << ' ';\n        if (n == 1) break;\n        if (n % 2 == 0) n /= 2;\n        else n = 3 * n + 1;\n    }\n    cout << '\\n';\n    return 0;\n}"
  },
  "1069": {
    "difficulty": "Easy",
    "summary": "Given a DNA string, find the maximum length of a contiguous block of the same character.",
    "crux": "Only the current run length and best run length matter.",
    "explanation": [
      "Sweep once from left to right. If the current character matches the previous one, extend the run; otherwise restart it at one.",
      "This avoids storing positions or splitting the string, and it handles a one-character string naturally."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string s;\n    cin >> s;\n\n    int best = 1, run = 1;\n    for (int i = 1; i < (int)s.size(); ++i) {\n        if (s[i] == s[i - 1]) ++run;\n        else run = 1;\n        best = max(best, run);\n    }\n\n    cout << best << '\\n';\n    return 0;\n}"
  },
  "1070": {
    "difficulty": "Easy",
    "summary": "Construct a permutation of 1..n where neighboring values never differ by 1, or report that it is impossible.",
    "crux": "Printing all evens and then all odds separates consecutive values enough, except for n=2 and n=3.",
    "explanation": [
      "Adjacent values inside the even block differ by 2, and the same is true inside the odd block. The boundary between the blocks is also safe for all valid n.",
      "The only impossible cases are n=2 and n=3; n=1 is valid by itself."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    if (n == 1) {\n        cout << 1 << '\\n';\n    } else if (n <= 3) {\n        cout << \"NO SOLUTION\\n\";\n    } else {\n        for (int i = 2; i <= n; i += 2) cout << i << ' ';\n        for (int i = 1; i <= n; i += 2) cout << i << ' ';\n        cout << '\\n';\n    }\n    return 0;\n}"
  },
  "1071": {
    "difficulty": "Easy",
    "summary": "Answer coordinates in the number spiral grid.",
    "crux": "The larger coordinate determines the square layer; parity decides which direction that layer is filled.",
    "explanation": [
      "For cell (y, x), let z=max(y, x). The z-th layer ends at z^2. Odd layers end on the first row, even layers end on the first column.",
      "From that corner value, move backward by the offset inside the layer. This gives each query in constant time."
    ],
    "timeComplexity": "O(1) per query.",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int t;\n    cin >> t;\n    while (t--) {\n        long long y, x;\n        cin >> y >> x;\n        long long z = max(y, x);\n        long long ans;\n        if (z % 2 == 0) {\n            ans = (x == z) ? z * z - y + 1 : (z - 1) * (z - 1) + x;\n        } else {\n            ans = (y == z) ? z * z - x + 1 : (z - 1) * (z - 1) + y;\n        }\n        cout << ans << '\\n';\n    }\n    return 0;\n}"
  },
  "1072": {
    "difficulty": "Easy",
    "summary": "For every board size k from 1 to n, count ways to place two knights so they do not attack each other.",
    "crux": "Start with all pairs of squares, then subtract attacking pairs from every 2x3 and 3x2 rectangle.",
    "explanation": [
      "A k by k board has k^2 squares, so all unordered placements are k^2 choose 2.",
      "Two knights attack only inside a 2x3 or 3x2 block. There are (k-1)(k-2) blocks of each shape, and each contributes two attacking pairs, so subtract 4(k-1)(k-2)."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long n;\n    cin >> n;\n\n    for (long long k = 1; k <= n; ++k) {\n        long long cells = k * k;\n        long long total = cells * (cells - 1) / 2;\n        long long bad = (k >= 3) ? 4 * (k - 1) * (k - 2) : 0;\n        cout << total - bad << '\\n';\n    }\n    return 0;\n}"
  },
  "1073": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Towers.cpp",
    "summary": "Towers from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint N, k;\nmultiset<int> S;\nmultiset<int>::iterator it;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &k);\n        it = S.upper_bound(k);\n        if(it != S.end())\n            S.erase(it);\n        S.insert(k);\n    }\n    printf(\"%d\\n\", (int) S.size());\n}\n"
  },
  "1074": {
    "difficulty": "Easy",
    "summary": "Choose a target stick length minimizing the total adjustment cost.",
    "crux": "The median minimizes the sum of absolute deviations.",
    "explanation": [
      "Moving the target inside the sorted list changes how many sticks are on each side. The cost is minimized when at least half the values are on each side, which is the median.",
      "After sorting, sum the absolute differences to the middle value."
    ],
    "timeComplexity": "O(n log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    for (long long& x : a) cin >> x;\n    sort(a.begin(), a.end());\n\n    long long target = a[n / 2], cost = 0;\n    for (long long x : a) cost += llabs(x - target);\n    cout << cost << '\\n';\n    return 0;\n}"
  },
  "1075": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Counting Permutations.cpp",
    "summary": "Counting Permutations from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1000;\nconst ll MOD = 1e9+7;\n\nint N;\nll dp[maxN+1];\n\nvoid init(){\n    dp[0] = dp[1] = 1;\n    dp[2] = dp[3] = 0;\n    for(int i = 4; i <= maxN; i++){\n        ll a = (i+1) * dp[i-1] % MOD;\n        ll b = (i-2) * dp[i-2] % MOD;\n        ll c = (i-5) * dp[i-3] % MOD;\n        ll d = (i-3) * dp[i-4] % MOD;\n\n        dp[i] = (a-b-c+d);\n        while(dp[i] < 0)\n            dp[i] += MOD;\n        dp[i] %= MOD;\n    }\n}\n\nint main(){\n    init();\n    scanf(\"%d\", &N);\n    printf(\"%lld\\n\", dp[N]);\n}\n"
  },
  "1076": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Median.cpp",
    "summary": "Sliding Window Median from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\n\nusing namespace std;\nusing namespace __gnu_pbds;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5;\n\nint N, K, x[maxN];\ntree<pii, null_type, less<pii>, rb_tree_tag,\ntree_order_statistics_node_update> T;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < K; i++){\n        scanf(\"%d\", &x[i]);\n        T.insert({x[i], i});\n    }\n\n    printf(\"%d%c\", (*T.find_by_order((K-1)/2)).first, (\" \\n\")[N==K]);\n    for(int i = K; i < N; i++){\n        scanf(\"%d\", &x[i]);\n        T.insert({x[i], i});\n        T.erase({x[i-K], i-K});\n        printf(\"%d%c\", (*T.find_by_order((K-1)/2)).first, (\" \\n\")[i==N-1]);\n    }\n}\n"
  },
  "1077": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Cost.cpp",
    "summary": "Sliding Window Cost from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, K, x[maxN];\nll losum, hisum;\nmultiset<int> lo, hi;\n\nll cost(){\n    ll median = *lo.rbegin();\n    ll locost = (median * lo.size()) - losum;\n    ll hicost = hisum - (median * hi.size());\n    return locost + hicost;\n}\n\nvoid lowToHigh(){\n    ll val = *lo.rbegin();\n    lo.erase(lo.lower_bound(val));\n    hi.insert(val);\n    losum -= val;\n    hisum += val;\n}\n\nvoid highToLow(){\n    ll val = *hi.begin();\n    lo.insert(val);\n    hi.erase(hi.lower_bound(val));\n    losum += val;\n    hisum -= val;\n}\n\nvoid adjust(){\n    int tot = (int) (lo.size() + hi.size());\n    if(lo.size() < (tot+1)/2)       highToLow();\n    else if(lo.size() > (tot+1)/2)  lowToHigh();\n}\n\nvoid erase(ll val){\n    ll median = *lo.rbegin();\n    if(val > median){\n        hi.erase(hi.lower_bound(val));\n        hisum -= val;\n    } else {\n        lo.erase(lo.lower_bound(val));\n        losum -= val;\n    }\n    adjust();\n}\n\nvoid insert(ll val){\n    if(lo.size() == 0){\n        lo.insert(val);\n        losum += val;\n        return;\n    }\n\n    ll median = *lo.rbegin();\n    if(val > median){\n        hi.insert(val);\n        hisum += val;\n    } else {\n        lo.insert(val);\n        losum += val;\n    }\n    adjust();\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < K; i++){\n        scanf(\"%d\", &x[i]);\n        insert(x[i]);\n    }\n\n    printf(\"%lld%c\", cost(), (\" \\n\")[K==N]);\n    for(int i = K; i < N; i++){\n        scanf(\"%d\", &x[i]);\n        insert(x[i]);\n        erase(x[i-K]);\n        printf(\"%lld%c\", cost(), (\" \\n\")[i==N-1]);\n    }\n}\n"
  },
  "1078": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Grid Paths II.cpp",
    "summary": "Grid Paths II from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e6+1;\nconst int maxM = 1002;\nconst ll MOD = 1e9+7;\n\nint N, M, x, y;\nll fact[maxN], inv[maxN], dp[maxM];\nstruct point {int x, y;} p[maxM];\n\nll inverse(ll a){\n    ll res = 1;\n    ll b = MOD-2;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid init(){\n    fact[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fact[i] = i * fact[i-1] % MOD;\n        inv[i] = inverse(fact[i]);\n    }\n}\n\nll choose(int n, int k){\n    return fact[n] * inv[n-k] % MOD * inv[k] % MOD;\n}\n\nint main(){\n    init();\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &x, &y);\n        p[i] = {x, y};\n    }\n    p[M] = {N, N};\n    sort(p, p+M+1, [](point a, point b){\n        return a.x == b.x ? a.y < b.y : a.x < b.x;\n    });\n\n    for(int i = 0; i <= M; i++){\n        dp[i] = choose(p[i].x+p[i].y-2, p[i].x-1);\n        ll subtract = 0;\n        for(int j = 0; j < i; j++){\n            if(p[i].x >= p[j].x && p[i].y >= p[j].y){\n                int dx = p[i].x-p[j].x, dy = p[i].y-p[j].y;\n                subtract += dp[j] * choose(dx+dy, dx);\n                subtract %= MOD;\n            }\n        }\n        dp[i] = (dp[i] - subtract + MOD) % MOD;\n    }\n    printf(\"%lld\\n\", dp[M]);\n}\n"
  },
  "1079": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Binomial Coefficients.cpp",
    "summary": "Binomial Coefficients from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxA = 1e6;\nconst ll MOD = 1e9+7;\n\nint N, a, b;\nll fact[maxA+1], inv[maxA+1];\n\nll inverse(ll x){\n    ll res = 1;\n    ll expo = MOD-2;\n    while(expo > 0){\n        if(expo&1)\n            res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        expo >>= 1;\n    }\n    return res;\n}\n\nvoid init(){\n    fact[0] = inv[0] = 1;\n    for(int i = 1; i <= maxA; i++){\n        fact[i] = i * fact[i-1] % MOD;\n        inv[i] = inverse(fact[i]);\n    }\n}\n\nint main(){\n    init();\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%lld\\n\", fact[a] * inv[b] % MOD * inv[a-b] % MOD);\n    }\n}\n"
  },
  "1080": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Empty String.cpp",
    "summary": "Empty String from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 505;\nconst ll MOD = 1e9+7;\n\nint N;\nchar S[maxN];\nll fac[maxN], inv[maxN], dp[maxN][maxN];\n\nll fastpow(ll x, ll b){\n    ll res = 1;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nll choose(int n, int k){\n    if(k < 0 || n < k)  return 0;\n    return fac[n] * inv[k] % MOD * inv[n-k] % MOD;\n}\n\nvoid init(){\n    fac[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fac[i] = (fac[i-1] * i) % MOD;\n        inv[i] = fastpow(fac[i], MOD-2);\n    }\n\n    for(int i = 0; i < maxN; i++)\n        for(int j = i; j < maxN; j++)\n            dp[i][j] = -1;\n}\n\nll solve(int l, int r){\n    if((r-l+1)&1)       return 0;\n    if(l > r)           return 1;\n    if(dp[l][r] != -1)  return dp[l][r];\n\n    ll cnt = 0;\n    for(int m = l+1; m <= r; m++){\n        if(S[l] == S[m]){\n            ll subcases = solve(l+1, m-1) * solve(m+1, r) % MOD;\n            ll aftercombine = subcases * choose((r-l+1)/2, (m-l+1)/2) % MOD;\n            cnt = (cnt + aftercombine) % MOD;\n        }\n    }\n\n    return dp[l][r] = cnt;\n}\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n    init();\n    printf(\"%lld\\n\", N&1 ? 0 : solve(0, N-1));\n}\n"
  },
  "1081": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Common Divisors.cpp",
    "summary": "Common Divisors from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxX = 1e6;\n\nint N, a, cnt, d[maxX+1];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &a);\n        d[a]++;\n    }\n    for(int i = maxX; i >= 1; i--){\n        cnt = 0;\n        for(int j = i; j <= maxX; j += i)\n            cnt += d[j];\n        if(cnt >= 2){\n            printf(\"%d\\n\", i);\n            return 0;\n        }\n    }\n}\n"
  },
  "1082": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Sum of Divisors.cpp",
    "summary": "Sum of Divisors from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nll N, sum;\n\nll sigma(ll x){\n    return ((x%MOD)*((x+1)%MOD)/2)%MOD;\n}\n\nint main(){\n    scanf(\"%lld\", &N);\n    for(ll l = 1; l <= N; l++){\n        ll r = N/(N/l);\n        sum += (N/l)%MOD*(sigma(r)-sigma(l-1)+MOD)%MOD;\n        sum = (sum+MOD)%MOD;\n        l = r;\n    }\n    printf(\"%lld\\n\", sum);\n}\n"
  },
  "1083": {
    "difficulty": "Easy",
    "summary": "The numbers 1..n are present except one. Find the missing value.",
    "crux": "The expected sum of 1..n minus the actual sum leaves exactly the missing number.",
    "explanation": [
      "Sorting would work, but it is unnecessary. Every present number cancels out from the total sum.",
      "Use long long for n(n+1)/2 because the sum can exceed 32-bit range."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long n;\n    cin >> n;\n\n    long long sum = n * (n + 1) / 2;\n    for (int i = 0; i < n - 1; ++i) {\n        long long x;\n        cin >> x;\n        sum -= x;\n    }\n\n    cout << sum << '\\n';\n    return 0;\n}"
  },
  "1084": {
    "difficulty": "Easy",
    "summary": "Match applicants to apartments when each applicant accepts sizes within k of their desired size.",
    "crux": "Sort both lists and greedily match the smallest currently compatible pair.",
    "explanation": [
      "If the smallest apartment is too small, it cannot satisfy any later applicant either, so discard it. If it is too large, the current applicant cannot use any later apartment, so move to the next applicant.",
      "Whenever the pair is compatible, taking it is safe because both are the smallest remaining choices."
    ],
    "timeComplexity": "O(n log n + m log m).",
    "memoryComplexity": "O(n + m).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, k;\n    cin >> n >> m >> k;\n    vector<int> desired(n), apt(m);\n    for (int& x : desired) cin >> x;\n    for (int& x : apt) cin >> x;\n\n    sort(desired.begin(), desired.end());\n    sort(apt.begin(), apt.end());\n\n    int i = 0, j = 0, ans = 0;\n    while (i < n && j < m) {\n        if (apt[j] < desired[i] - k) ++j;\n        else if (apt[j] > desired[i] + k) ++i;\n        else ++ans, ++i, ++j;\n    }\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1085": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Array Division.cpp",
    "summary": "Array Division from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N, K, a[maxN];\nll lo = 0, hi = 1e18;\n\nbool check(ll X){\n    int k = 1;\n    ll sum = 0;\n    for(int i = 0; i < N; i++){\n        sum += a[i];\n        if(sum > X){\n            k++;\n            sum = a[i];\n        }\n    }\n    return k <= K;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &a[i]);\n        lo = max(lo, (ll) a[i]);\n    }\n\n    while(lo <= hi){\n        ll mid = lo + (hi-lo)/2;\n        if(check(mid))  hi = mid-1;\n        else            lo = mid+1;\n    }\n    printf(\"%lld\\n\", lo);\n}\n"
  },
  "1086": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Writing Numbers.cpp",
    "summary": "Writing Numbers from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nll p[19];\n\nvoid init(){\n    p[0] = 1;\n    for(int i = 1; i <= 18; i++)\n        p[i] = p[i-1] * 10;\n}\n\nll check(ll N){\n    ll cnt = 0, l = N, r = 0;\n    for(int i = 0; l; i++){\n        int d = l % 10;\n        l /= 10;\n        cnt += (d == 1 ? l*p[i]+r+1 : (l+(d!=0))*p[i]);\n        r += p[i] * d;\n    }\n    return cnt;\n}\n\nint main(){\n    ll K;\n    scanf(\"%lld\", &K);\n    ll lo = 1, hi = 1e18;\n    init();\n    while(hi-lo > 1){\n        ll mid = lo+(hi-lo)/2;\n        if(check(mid) <= K) lo = mid;\n        else                hi = mid;\n    }\n    printf(\"%lld\\n\", lo);\n}\n"
  },
  "1087": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Shortest Subsequence.cpp",
    "summary": "Shortest Subsequence from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6+5;\n\nint N, cnt;\nchar S[maxN], ch[4] = {'A', 'C', 'G', 'T'};\nbool has[4];\nvector<int> segs;\nmap<char,int> mp;\n\nvoid init(){\n    mp['A'] = 0;\n    mp['C'] = 1;\n    mp['G'] = 2;\n    mp['T'] = 3;\n}\n\nint main(){\n    init();\n    scanf(\" %s\", S);\n\n    N = (int) strlen(S);\n    for(int i = 0; i < N; i++){\n        int c = mp[S[i]];\n        if(!has[c]){\n            has[c] = true;\n            cnt++;\n            if(cnt == 4){\n                fill(has, has+4, false);\n                segs.push_back(i);\n                cnt = 0;\n            }\n        }\n    }\n\n    for(int i : segs)\n        printf(\"%c\", S[i]);\n    for(int i = 0; i < 4; i++){\n        if(!has[i]){\n            printf(\"%c\\n\", ch[i]);\n            return 0;\n        }\n    }\n}\n"
  },
  "1090": {
    "difficulty": "Easy",
    "summary": "Put children into gondolas with capacity x, at most two children per gondola, minimizing gondolas.",
    "crux": "Pair the lightest remaining child with the heaviest remaining child whenever possible.",
    "explanation": [
      "The heaviest child must ride now. If the lightest child can join them, that pairing cannot hurt any future choice.",
      "If even the lightest is too heavy to pair with them, the heaviest must go alone."
    ],
    "timeComplexity": "O(n log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    cin >> n >> x;\n    vector<int> w(n);\n    for (int& v : w) cin >> v;\n    sort(w.begin(), w.end());\n\n    int l = 0, r = n - 1, ans = 0;\n    while (l <= r) {\n        if (w[l] + w[r] <= x) ++l;\n        --r;\n        ++ans;\n    }\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1091": {
    "difficulty": "Easy",
    "summary": "For each customer, sell the most expensive available ticket whose price does not exceed their budget.",
    "crux": "A multiset can find the first ticket greater than the budget; stepping back gives the best usable ticket.",
    "explanation": [
      "Selling a cheaper ticket when a more expensive affordable one exists is never useful, because the cheaper ticket is easier to use later.",
      "After selling a ticket, erase exactly that occurrence from the multiset."
    ],
    "timeComplexity": "O((n + m) log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n    multiset<int> tickets;\n    for (int i = 0; i < n; ++i) {\n        int x;\n        cin >> x;\n        tickets.insert(x);\n    }\n\n    while (m--) {\n        int budget;\n        cin >> budget;\n        auto it = tickets.upper_bound(budget);\n        if (it == tickets.begin()) {\n            cout << -1 << '\\n';\n        } else {\n            --it;\n            cout << *it << '\\n';\n            tickets.erase(it);\n        }\n    }\n    return 0;\n}"
  },
  "1092": {
    "difficulty": "Easy",
    "summary": "Split numbers 1..n into two sets with equal sum if possible.",
    "crux": "The total sum must be even; then greedily take large values until one set reaches half the sum.",
    "explanation": [
      "If n(n+1)/2 is odd, no partition can exist. Otherwise, choosing from n downward is safe because every remaining target can be formed with smaller numbers in this consecutive range.",
      "Mark chosen numbers for the first set, and the rest automatically form the second set."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    long long total = 1LL * n * (n + 1) / 2;\n    if (total % 2) {\n        cout << \"NO\\n\";\n        return 0;\n    }\n\n    vector<int> first, second;\n    vector<char> used(n + 1, false);\n    long long need = total / 2;\n\n    for (int x = n; x >= 1; --x) {\n        if (need >= x) {\n            first.push_back(x);\n            used[x] = true;\n            need -= x;\n        }\n    }\n\n    for (int x = 1; x <= n; ++x) {\n        if (!used[x]) second.push_back(x);\n    }\n\n    cout << \"YES\\n\";\n    cout << first.size() << '\\n';\n    for (int x : first) cout << x << ' ';\n    cout << \"\\n\" << second.size() << '\\n';\n    for (int x : second) cout << x << ' ';\n    cout << '\\n';\n    return 0;\n}"
  },
  "1093": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Two Sets II.cpp",
    "summary": "Two Sets II from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\n/**\n * A058377\n * Retrivied from https://oeis.org/A058377\n */\n\nint N, mp[501];\n\nvoid init(){\n    mp[3] = 1;\n    mp[4] = 1;\n    mp[7] = 4;\n    mp[8] = 7;\n    mp[11] = 35;\n    mp[12] = 62;\n    mp[15] = 361;\n    mp[16] = 657;\n    mp[19] = 4110;\n    mp[20] = 7636;\n    mp[23] = 49910;\n    mp[24] = 93846;\n    mp[27] = 632602;\n    mp[28] = 1199892;\n    mp[31] = 8273610;\n    mp[32] = 15796439;\n    mp[35] = 110826888;\n    mp[36] = 212681976;\n    mp[39] = 512776583;\n    mp[40] = 915017346;\n    mp[43] = 965991877;\n    mp[44] = 536015750;\n    mp[47] = 245739109;\n    mp[48] = 497111739;\n    mp[51] = 319303648;\n    mp[52] = 661531964;\n    mp[55] = 919134122;\n    mp[56] = 526597333;\n    mp[59] = 857860749;\n    mp[60] = 323065127;\n    mp[63] = 142897738;\n    mp[64] = 454622296;\n    mp[67] = 832964922;\n    mp[68] = 112945499;\n    mp[71] = 21130483;\n    mp[72] = 134912852;\n    mp[75] = 58392205;\n    mp[76] = 594756797;\n    mp[79] = 116285762;\n    mp[80] = 46020942;\n    mp[83] = 199311883;\n    mp[84] = 637852081;\n    mp[87] = 681073029;\n    mp[88] = 687587655;\n    mp[91] = 403293621;\n    mp[92] = 859161650;\n    mp[95] = 135570834;\n    mp[96] = 16951659;\n    mp[99] = 90174435;\n    mp[100] = 906443459;\n    mp[103] = 445036292;\n    mp[104] = 696064542;\n    mp[107] = 589938798;\n    mp[108] = 17765238;\n    mp[111] = 671699270;\n    mp[112] = 979144036;\n    mp[115] = 717567569;\n    mp[116] = 962408760;\n    mp[119] = 24874238;\n    mp[120] = 651719820;\n    mp[123] = 882521441;\n    mp[124] = 815306501;\n    mp[127] = 177673311;\n    mp[128] = 381523124;\n    mp[131] = 647107433;\n    mp[132] = 822743471;\n    mp[135] = 951125976;\n    mp[136] = 913762232;\n    mp[139] = 860772858;\n    mp[140] = 718799291;\n    mp[143] = 546548485;\n    mp[144] = 520899315;\n    mp[147] = 348826222;\n    mp[148] = 979465686;\n    mp[151] = 551269897;\n    mp[152] = 226367872;\n    mp[155] = 224237396;\n    mp[156] = 275455845;\n    mp[159] = 597702194;\n    mp[160] = 580526114;\n    mp[163] = 837164670;\n    mp[164] = 579854574;\n    mp[167] = 643888367;\n    mp[168] = 547744591;\n    mp[171] = 362172782;\n    mp[172] = 203753851;\n    mp[175] = 472078730;\n    mp[176] = 414960148;\n    mp[179] = 751350256;\n    mp[180] = 597996235;\n    mp[183] = 302890488;\n    mp[184] = 463389357;\n    mp[187] = 28369705;\n    mp[188] = 625260957;\n    mp[191] = 439010166;\n    mp[192] = 625343710;\n    mp[195] = 345211145;\n    mp[196] = 783212645;\n    mp[199] = 171026155;\n    mp[200] = 746149676;\n    mp[203] = 574908810;\n    mp[204] = 400819234;\n    mp[207] = 797285006;\n    mp[208] = 671068618;\n    mp[211] = 857904807;\n    mp[212] = 118539037;\n    mp[215] = 258515519;\n    mp[216] = 103887197;\n    mp[219] = 692754470;\n    mp[220] = 307691579;\n    mp[223] = 543477917;\n    mp[224] = 494845326;\n    mp[227] = 461141061;\n    mp[228] = 681627336;\n    mp[231] = 194431224;\n    mp[232] = 798222254;\n    mp[235] = 34177070;\n    mp[236] = 324550451;\n    mp[239] = 395144714;\n    mp[240] = 314224734;\n    mp[243] = 256354567;\n    mp[244] = 216295565;\n    mp[247] = 556521816;\n    mp[248] = 594547313;\n    mp[251] = 701665484;\n    mp[252] = 287171616;\n    mp[255] = 305999810;\n    mp[256] = 817725356;\n    mp[259] = 456522567;\n    mp[260] = 42456953;\n    mp[263] = 53352478;\n    mp[264] = 896195082;\n    mp[267] = 374247344;\n    mp[268] = 900048655;\n    mp[271] = 613110673;\n    mp[272] = 91338349;\n    mp[275] = 904876664;\n    mp[276] = 300880501;\n    mp[279] = 604541603;\n    mp[280] = 441166519;\n    mp[283] = 73667549;\n    mp[284] = 41483999;\n    mp[287] = 51276243;\n    mp[288] = 149197976;\n    mp[291] = 539103967;\n    mp[292] = 982253554;\n    mp[295] = 969982399;\n    mp[296] = 98482383;\n    mp[299] = 605461327;\n    mp[300] = 65785519;\n    mp[303] = 548373331;\n    mp[304] = 421491751;\n    mp[307] = 480765781;\n    mp[308] = 925355425;\n    mp[311] = 850819946;\n    mp[312] = 434384766;\n    mp[315] = 747079619;\n    mp[316] = 140715817;\n    mp[319] = 154291092;\n    mp[320] = 436737393;\n    mp[323] = 694334366;\n    mp[324] = 278298264;\n    mp[327] = 100011200;\n    mp[328] = 186925353;\n    mp[331] = 951803656;\n    mp[332] = 826521841;\n    mp[335] = 467206470;\n    mp[336] = 625245512;\n    mp[339] = 37014692;\n    mp[340] = 370302058;\n    mp[343] = 942594593;\n    mp[344] = 625802329;\n    mp[347] = 696810018;\n    mp[348] = 839447903;\n    mp[351] = 973813010;\n    mp[352] = 340829958;\n    mp[355] = 333578000;\n    mp[356] = 162910708;\n    mp[359] = 898163184;\n    mp[360] = 938735258;\n    mp[363] = 969420912;\n    mp[364] = 767331949;\n    mp[367] = 49040853;\n    mp[368] = 864361228;\n    mp[371] = 666086921;\n    mp[372] = 681324453;\n    mp[375] = 406330883;\n    mp[376] = 715350645;\n    mp[379] = 276425302;\n    mp[380] = 691275326;\n    mp[383] = 936153559;\n    mp[384] = 806887794;\n    mp[387] = 672700998;\n    mp[388] = 324056520;\n    mp[391] = 624244157;\n    mp[392] = 887151949;\n    mp[395] = 111928807;\n    mp[396] = 555201478;\n    mp[399] = 892266330;\n    mp[400] = 406976742;\n    mp[403] = 179624853;\n    mp[404] = 766709833;\n    mp[407] = 615024703;\n    mp[408] = 25276943;\n    mp[411] = 675398735;\n    mp[412] = 373735428;\n    mp[415] = 283235362;\n    mp[416] = 613728485;\n    mp[419] = 581407804;\n    mp[420] = 135760574;\n    mp[423] = 421029356;\n    mp[424] = 925084280;\n    mp[427] = 409496848;\n    mp[428] = 345330916;\n    mp[431] = 754684998;\n    mp[432] = 388429454;\n    mp[435] = 997193850;\n    mp[436] = 722803385;\n    mp[439] = 747396848;\n    mp[440] = 879532546;\n    mp[443] = 363180870;\n    mp[444] = 301109892;\n    mp[447] = 337814331;\n    mp[448] = 439172004;\n    mp[451] = 142119927;\n    mp[452] = 761228466;\n    mp[455] = 649629227;\n    mp[456] = 868002592;\n    mp[459] = 927500726;\n    mp[460] = 71856333;\n    mp[463] = 621649641;\n    mp[464] = 86464550;\n    mp[467] = 159973467;\n    mp[468] = 281964303;\n    mp[471] = 220801847;\n    mp[472] = 172221992;\n    mp[475] = 631635476;\n    mp[476] = 30971150;\n    mp[479] = 664722592;\n    mp[480] = 692804591;\n    mp[483] = 620001363;\n    mp[484] = 22371363;\n    mp[487] = 541326371;\n    mp[488] = 8514587;\n    mp[491] = 996643776;\n    mp[492] = 106479414;\n    mp[495] = 920757401;\n    mp[496] = 236457589;\n    mp[499] = 608650075;\n    mp[500] = 71857061;\n}\n\nint main(){\n    init();\n    scanf(\"%d\", &N);\n    printf(\"%d\\n\", mp[N]);\n}\n"
  },
  "1094": {
    "difficulty": "Easy",
    "summary": "Increase array elements so the final array is nondecreasing while minimizing the total added amount.",
    "crux": "Each element only needs to reach the maximum value seen so far.",
    "explanation": [
      "When a value is below the previous fixed value, raising it to that value is forced. Raising it more can only make later elements harder.",
      "So a single greedy sweep is optimal: maintain the current required minimum and add the gap whenever an element is too small."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    long long moves = 0, need = 0;\n    for (int i = 0; i < n; ++i) {\n        long long x;\n        cin >> x;\n        if (x < need) moves += need - x;\n        else need = x;\n    }\n\n    cout << moves << '\\n';\n    return 0;\n}"
  },
  "1095": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Exponentiation.cpp",
    "summary": "Exponentiation from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nint N;\nll A, B;\n\nll fastpow(ll a, ll b){\n    ll res = 1;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%lld %lld\", &A, &B);\n        printf(\"%lld\\n\", fastpow(A, B));\n    }\n}\n"
  },
  "1096": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Throwing Dice.cpp",
    "summary": "Throwing Dice from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nll N, x[6][6], y[6][6];\n\nvoid init(){\n    for(int i = 0; i < 6; i++)\n        x[0][i] = 1;\n    for(int i = 0; i < 5; i++)\n        x[i+1][i] = 1;\n    for(int i = 0; i < 6; i++)\n        y[i][i] = 1;\n}\n\nvoid mult(ll A[6][6], ll B[6][6]){\n    ll C[6][6];\n    memset(C, 0, sizeof(C));\n    for(int i = 0; i < 6; i++){\n        for(int j = 0; j < 6; j++){\n            for(int k = 0; k < 6; k++){\n                C[i][j] += A[i][k] * B[k][j];\n                C[i][j] %= MOD;\n            }\n        }\n    }\n    for(int i = 0; i < 6; i++)\n        for(int j = 0; j < 6; j++)\n            A[i][j] = C[i][j];\n}\n\nint main(){\n    init();\n\n    scanf(\"%lld\", &N);\n    while(N){\n        if(N&1)\n            mult(y, x);\n        mult(x, x);\n        N >>= 1;\n    }\n\n    printf(\"%lld\\n\", y[0][0]);\n}\n"
  },
  "1097": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Removal Game.cpp",
    "summary": "Removal Game from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 5000;\n\nint N, x[maxN+1];\nll p[maxN+1], dp[maxN+1][maxN+1];\nbool found[maxN+1][maxN+1];\n\nll sum(int l, int r){\n    return p[r] - p[l-1];\n}\n\nll solve(int l, int r){\n    if(found[l][r])    return dp[l][r];\n    if(l == r)        return x[l];\n    found[l][r]=true;\n    return dp[l][r] = max(x[l]+sum(l+1, r)-solve(l+1, r), x[r]+sum(l,r-1)-solve(l,r-1));\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &x[i]);\n        p[i] = p[i-1] + x[i];\n    }\n    printf(\"%lld\\n\", solve(1, N));\n}\n"
  },
  "1098": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Nim Game II.cpp",
    "summary": "Nim Game II from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint T, N, x, xum;\n\nint main(){\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        scanf(\"%d\", &N);\n        xum = 0;\n        for(int i = 0; i < N; i++){\n            scanf(\"%d\", &x);\n            xum ^= (x%4);\n        }\n        printf(xum ? \"first\\n\" : \"second\\n\");\n    }\n}\n"
  },
  "1099": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Stair Game.cpp",
    "summary": "Stair Game from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint T, N, p, xum;\n\nint main(){\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        scanf(\"%d\", &N);\n        xum = 0;\n        for(int i = 0; i < N; i++){\n            scanf(\"%d\", &p);\n            if(i%2)\n                xum ^= p;\n        }\n        printf(xum ? \"first\\n\" : \"second\\n\");\n    }\n}\n"
  },
  "1110": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Minimal Rotation.cpp",
    "summary": "Minimal Rotation from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e6+5;\n\nint N, F[maxN];\nchar S[maxN];\n\nint main(){\n    scanf(\"%s\", S);\n\n    N = (int) strlen(S);\n    for(int i = 0; i < N; i++)\n        S[i+N] = S[i];\n\n    N = (int) strlen(S);\n    fill(F, F+N, -1);\n\n    int k = 0;\n    for(int i = 1; i < N; i++){\n        char c = S[i];\n        int f = F[i-k-1];\n        while(f != -1 && c != S[k+f+1]){\n            if(c < S[k+f+1])\n                k = i-f-1;\n            f = F[f];\n        }\n\n        if(c != S[k+f+1]){\n            if(c < S[k])\n                k = i;\n            F[i-k] = -1;\n        } else F[i-k] = f+1;\n    }\n\n    for(int i = 0; i < N/2; i++)\n        printf(\"%c\", S[i+k]);\n}\n"
  },
  "1111": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Longest Palindrome.cpp",
    "summary": "Longest Palindrome from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6+5;\n\nchar S[maxN];\nint N, bestl, bestr, d1[maxN], d2[maxN];\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n\n    for(int i = 0, l = 0, r = -1; i < N; i++){\n        int k = (i > r ? 1 : min(d1[l+r-i], r-i+1));\n        while(0 <= i-k && i+k < N && S[i-k] == S[i+k])  k++;\n\n        if(2*k-1 > bestr-bestl+1){\n            bestl = i-k+1;\n            bestr = i+k-1;\n        }\n\n        d1[i] = k--;\n        if(i+k > r){\n            l = i-k;\n            r = i+k;\n        }\n    }\n\n    for(int i = 0, l = 0, r = -1; i < N; i++){\n        int k = (i > r ? 0 : min(d2[l+r-i+1], r-i+1));\n        while(0 <= i-k-1 && i+k < N && S[i-k-1] == S[i+k])  k++;\n\n        if(2*k > bestr-bestl+1){\n            bestl = i-k;\n            bestr = i+k-1;\n        }\n\n        d2[i] = k--;\n        if(i+k > r){\n            l = i-k-1;\n            r = i+k;\n        }\n    }\n\n    for(int i = bestl; i <= bestr; i++)\n        printf(\"%c\", S[i]);\n}\n"
  },
  "1112": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Required Substring.cpp",
    "summary": "Required Substring from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1005, maxM = 505;\nconst ll MOD = 1e9+7;\n\nint N, M, best[26][maxM];\nchar S[maxN];\nll ans, dp[maxM][maxN];\n\nll pow26(ll b){\n    ll a = 26;\n    ll res = 1;\n    while(b){\n        if(b&1) res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nbool good(vector<char> pre, int k){\n    int SZ = (int) pre.size();\n    for(int i = 0; i < SZ-k; i++)\n        if(pre[i+k] != S[i])\n            return false;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %s\", &N, S);\n    M = (int) strlen(S);\n    if(M > N){\n        printf(\"0\\n\");\n        return 0;\n    }\n\n    for(int r = 0; r < M; r++){\n        for(int c = 0; c < 26; c++){\n            vector<char> pre;\n            for(int i = 0; i < r; i++)\n                pre.push_back(S[i]);\n            pre.push_back((char) (c+'A'));\n\n            for(int k = 0; k < r+1; k++){\n                if(good(pre, k)){\n                    best[c][r] = r-k+1;\n                    break;\n                }\n            }\n        }\n    }\n\n    dp[0][0] = 1;\n    for(int i = 1; i <= N; i++)\n        for(int j = 0; j < M; j++)\n            for(int c = 0; c < 26; c++)\n                dp[best[c][j]][i] = (dp[best[c][j]][i] + dp[j][i-1]) % MOD;\n\n    ans = pow26(N);\n    for(int i = 0; i < M; i++)\n        ans = (ans - dp[i][N] + MOD) % MOD;\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1113": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/String Transform.cpp",
    "summary": "String Transform from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6+5;\n\nint N, nxt[maxN];\nchar S[maxN];\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n    for(int i = 0; i < N; i++)  nxt[i] = i;\n    stable_sort(nxt, nxt+N, [](int a, int b){\n        return S[a] < S[b];\n    });\n\n    int ptr = nxt[0];\n    while(ptr != 0){\n        ptr = nxt[ptr];\n        printf(\"%c\", S[ptr]);\n    }\n}\n"
  },
  "1130": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Tree Matching.cpp",
    "summary": "Tree Matching from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, a, b, cnt;\nbool used[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u = 1, int par = 0){\n    for(int v : G[u])\n        if(v != par)\n            dfs(v, u);\n\n    if(!used[par] && !used[u] && par != 0){\n        used[par] = used[u] = true;\n        cnt++;\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n    dfs();\n    printf(\"%d\\n\", cnt);\n}\n"
  },
  "1131": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Tree Diameter.cpp",
    "summary": "Tree Diameter from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, a, b, last, dist[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u, int p = 0){\n    for(int v : G[u]){\n        if(v != p){\n            dist[v] = dist[u]+1;\n            dfs(v, u);\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs(1);\n    for(int i = 1; i <= N; i++)\n        if(dist[i] > dist[last])\n            last = i;\n    dist[last] = 0;\n    dfs(last);\n    for(int i = 1; i <= N; i++)\n        if(dist[i] > dist[last])\n            last = i;\n    printf(\"%d\\n\", dist[last]);\n}\n"
  },
  "1132": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Tree Distances I.cpp",
    "summary": "Tree Distances I from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, a, b, down[maxN], up[maxN], best[maxN];\nvector<int> G[maxN];\n\nvoid dfs1(int u = 1, int p = 0){\n    for(int v : G[u]){\n        if(v != p){\n            dfs1(v, u);\n            down[u] = max(down[u], down[v]+1);\n        }\n    }\n}\n\nvoid dfs2(int u = 1, int p = 0){\n    int first = 0, second = 0;\n    for(int v : G[u]){\n        if(v != p){\n            if(down[v] >= down[first]){\n                second = first;\n                first = v;\n            } else if(down[v] > down[second]){\n                second = v;\n            }\n        }\n    }\n\n    for(int v : G[u]){\n        if(v != p){\n            up[v] = max(up[v], up[u]+1);\n            if(v == first){\n                if(second != 0){\n                    up[v] = max(up[v], down[second]+2);\n                }\n            } else if(first != 0){\n                up[v] = max(up[v], down[first]+2);\n            }\n            dfs2(v, u);\n        }\n    }\n\n    best[u] = max(up[u], down[u]);\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs1();\n    dfs2();\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", best[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1133": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Tree Distances II.cpp",
    "summary": "Tree Distances II from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, a, b, sz[maxN];\nll down[maxN], up[maxN];\nvector<int> G[maxN];\n\nvoid dfs1(int u = 1, int p = 0){\n    sz[u] = 1;\n    for(int v : G[u]){\n        if(v != p){\n            dfs1(v, u);\n            sz[u] += sz[v];\n            down[u] += down[v] + sz[v];\n        }\n    }\n}\n\nvoid dfs2(int u = 1, int p = 0){\n    if(p != 0)\n        up[u] = (up[p]+down[p]) + N - (2*sz[u]+down[u]);\n    for(int v : G[u])\n        if(v != p)\n            dfs2(v, u);\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs1();\n    dfs2();\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%lld%c\", down[i]+up[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1134": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Prufer Code.cpp",
    "summary": "Prüfer Code from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nint N, a[maxN], deg[maxN];\npriority_queue<int, vector<int>, greater<int>> Q;\n\nint main(){\n    scanf(\"%d\", &N);\n    fill(deg+1, deg+N+1, 1);\n    for(int i = 0; i < N-2; i++){\n        scanf(\"%d\", &a[i]);\n        deg[a[i]]++;\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(deg[i] == 1)\n            Q.push(i);\n\n    for(int i = 0; i < N-2; i++){\n        int u = a[i];\n        int v = Q.top(); Q.pop();\n\n        deg[u]--; deg[v]--;\n        if(deg[u] == 1)\n            Q.push(u);\n\n        printf(\"%d %d\\n\", u, v);\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(deg[i])\n            printf(\"%d \", i);\n}\n"
  },
  "1135": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Distance Queries.cpp",
    "summary": "Distance Queries from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\nconst int logN = 20;\n\nint N, Q, a, b, p[maxN][logN];\nint timer, d[maxN], in[maxN], out[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u = 1, int par = 1){\n    in[u] = ++timer;\n    d[u] = d[par]+1;\n    p[u][0] = par;\n    for(int i = 1; i < logN; i++)\n        p[u][i] = p[p[u][i-1]][i-1];\n    for(int v : G[u])\n        if(v != par)\n            dfs(v, u);\n    out[u] = ++timer;\n}\n\nbool ancestor(int u, int v){\n    return in[u] <= in[v] && out[u] >= out[v];\n}\n\nint lca(int u, int v){\n    if(ancestor(u, v))  return u;\n    if(ancestor(v, u))  return v;\n    for(int i = logN-1; i >= 0; i--)\n        if(!ancestor(p[u][i], v))\n            u = p[u][i];\n    return p[u][0];\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%d\\n\", d[a] + d[b] - 2*d[lca(a, b)]);\n    }\n}\n"
  },
  "1136": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Counting Paths.cpp",
    "summary": "Counting Paths from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\nconst int logN = 20;\n\nint N, M, a, b, sub[maxN], p[maxN][logN];\nint timer, in[maxN], out[maxN];\nvector<int> G[maxN];\n\nvoid dfs1(int u = 1, int par = 1){\n    in[u] = ++timer;\n    p[u][0] = par;\n    for(int i = 1; i < logN; i++)\n        p[u][i] = p[p[u][i-1]][i-1];\n    for(int v : G[u])\n        if(v != par)\n            dfs1(v, u);\n    out[u] = ++timer;\n}\n\nvoid dfs2(int u = 1){\n    for(int v : G[u]){\n        if(v != p[u][0]){\n            dfs2(v);\n            sub[u] += sub[v];\n        }\n    }\n}\n\nbool ancestor(int u, int v){\n    return in[u] <= in[v] && out[u] >= out[v];\n}\n\nint lca(int u, int v){\n    if(ancestor(u, v))  return u;\n    if(ancestor(v, u))  return v;\n    for(int i = logN-1; i >= 0; i--)\n        if(!ancestor(p[u][i], v))\n            u = p[u][i];\n    return p[u][0];\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs1();\n\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        int l = lca(a, b);\n        sub[a]++; sub[b]++;\n        sub[l]--;\n        if(l != 1)\n            sub[p[l][0]]--;\n    }\n\n    dfs2();\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", sub[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1137": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Subtree Queries.cpp",
    "summary": "Subtree Queries from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, Q, a, b, t, s, timer;\nint in[maxN], out[maxN];\nll k[maxN], ds[2*maxN];\nvector<int> G[maxN];\n\nvoid update(int idx, ll val){\n    for(int i = idx; i < 2*maxN; i += i&-i)\n        ds[i] += val;\n}\n\nll query(int idx){\n    ll sum = 0;\n    for(int i = idx; i > 0; i -= i&-i)\n        sum += ds[i];\n    return sum;\n}\n\nvoid dfs(int u, int p = 0){\n    in[u] = ++timer;\n    for(int v : G[u])\n        if(v != p)\n            dfs(v, u);\n    out[u] = ++timer;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%lld\", &k[i]);\n\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    timer = 0;\n    dfs(1);\n\n    for(int i = 1; i <= N; i++)\n        update(out[i], k[i]);\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &t, &s);\n        if(t == 1){\n            update(out[s], -k[s]);\n            scanf(\"%lld\", &k[s]);\n            update(out[s], k[s]);\n        } else if(t == 2){\n            printf(\"%lld\\n\", query(out[s])-query(in[s]));\n        }\n    }\n}\n"
  },
  "1138": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Path Queries.cpp",
    "summary": "Path Queries from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, Q, a, b, t, s;\nint timer, in[maxN], out[maxN];\nll x, v[maxN], ds[2*maxN];\nvector<int> G[maxN];\n\nvoid update(int idx, ll val){\n    for(int i = idx; i <= timer; i += -i&i)\n        ds[i] += val;\n}\n\nll query(int idx){\n    ll sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nvoid dfs(int u = 1, int p = 0){\n    in[u] = ++timer;\n    for(int c : G[u])\n        if(c != p)\n            dfs(c, u);\n    out[u] = ++timer;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%lld\", &v[i]);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n    for(int i = 1; i <= N; i++){\n        update(in[i], v[i]);\n        update(out[i], -v[i]);\n    }\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &t, &s);\n        if(t == 1){\n            scanf(\"%lld\", &x);\n            update(in[s], -v[s]);\n            update(out[s], v[s]);\n            update(in[s], x);\n            update(out[s], -x);\n            v[s] = x;\n        } else if(t == 2){\n            printf(\"%lld\\n\", query(in[s]));\n        }\n    }\n}\n"
  },
  "1139": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Distinct Colors.cpp",
    "summary": "Distinct Colors from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef array<int,3> triple;\nconst int maxN = 2e5+1;\n\nint N, a, b, c[maxN], x[2*maxN], ptr[2*maxN], ds[2*maxN], ans[maxN];\nint timer, in[maxN], out[maxN];\ntriple queries[maxN];\nvector<int> G[maxN];\nmap<int,int> mp;\nset<int> S;\n\nvoid dfs(int u = 1, int p = 0){\n    in[u] = ++ timer;\n    for(int v : G[u])\n        if(v != p)\n            dfs(v, u);\n    out[u] = ++timer;\n}\n\nvoid update(int idx, int val){\n    for(int i = idx; i <= 2*N; i += -i&i)\n        ds[i] += val;\n}\n\nint query(int idx){\n    int sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &c[i]);\n\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n    dfs();\n\n    for(int i = 1; i <= N; i++)\n        x[in[i]] = x[out[i]] = c[i];\n\n    for(int i = 2*N; i > 0; i--){\n        if(mp[x[i]])\n            ptr[i] = mp[x[i]];\n        mp[x[i]] = i;\n    }\n\n    for(int i = 1; i <= 2*N; i++){\n        if(S.count(x[i]) == 0)\n            update(i, 1);\n        S.insert(x[i]);\n    }\n\n    for(int i = 1; i <= N; i++)\n        queries[i-1] = {in[i], out[i], i-1};\n    sort(queries, queries+N);\n\n    int l = 1;\n    for(int i = 0; i < N; i++){\n        while(l < queries[i][0]){\n            if(ptr[l])\n                update(ptr[l], 1);\n            l++;\n        }\n        ans[queries[i][2]] = query(queries[i][1]) - query(queries[i][0]-1);\n    }\n\n    for(int i = 0; i < N; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==N-1]);\n}\n"
  },
  "1140": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Projects.cpp",
    "summary": "Projects from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+1;\n\nint N, a[maxN], b[maxN];\nll p[maxN], dp[2*maxN];\nstruct project {int time, id, type;} times[2*maxN];\nmap<int,int> mp;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d %d %lld\", &a[i], &b[i], &p[i]);\n        times[2*i] = {a[i], i, 0};\n        times[2*i+1] = {b[i], i, 1};\n    }\n\n    sort(times+2, times+2*N+2, [](project A, project B){\n        return A.time == B.time ? A.id < B.id : A.time < B.time;\n    });\n\n    for(int i = 2; i <= 2*N+1; i++)\n        if(!mp[times[i].time])\n            mp[times[i].time] = i;\n\n    for(int i = 2; i <= 2*N+1; i++){\n        if(times[i].type == 0)  dp[i] = dp[i-1];\n        else dp[i] = max(dp[i-1], dp[mp[a[times[i].id]]-1] + p[times[i].id]);\n    }\n    printf(\"%lld\\n\", dp[2*N+1]);\n}\n"
  },
  "1141": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Playlist.cpp",
    "summary": "Playlist from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint N, k, l, ans;\nmap<int,int> mp;\n\nint main(){\n    scanf(\"%d\", &N);\n\n    l = 1;\n    for(int r = 1; r <= N; r++){\n        scanf(\"%d\", &k);\n        if(mp[k]){\n            ans = max(ans, r-l);\n            l = max(l, mp[k]+1);\n            mp[k] = r;\n        } else {\n            ans = max(ans, r-l+1);\n            mp[k] = r;\n        }\n    }\n\n    ans = max(N-l+1, ans);\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "1142": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Advertisement.cpp",
    "summary": "Advertisement from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+5;\n\nint N, l[maxN], r[maxN];\nll best, a[maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%lld\", &a[i]);\n\n    for(int i = 1; i <= N; i++){\n        l[i] = i-1;\n        while(a[l[i]] >= a[i])\n            l[i] = l[l[i]];\n    }\n    for(int i = N; i >= 1; i--){\n        r[i] = i+1;\n        while(a[r[i]] >= a[i])\n            r[i] = r[r[i]];\n    }\n\n    for(int i = 1; i <= N; i++)\n        best = max(best, (r[i]-l[i]-1)*a[i]);\n    printf(\"%lld\\n\", best);\n}\n"
  },
  "1143": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Hotel Queries.cpp",
    "summary": "Hotel Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, M, h[maxN], k, ans;\nint lo[4*maxN], hi[4*maxN], mx[4*maxN], mp[maxN];\n\nvoid pull(int i){\n    mx[i] = (h[mx[2*i]] >= h[mx[2*i+1]] ? mx[2*i] : mx[2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        mp[l] = i;\n        mx[i] = l;\n        return;\n    }\n    int m = l+(r-l)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid update(int i, int v){\n    h[i] -= v;\n    i = mp[i];\n    i >>= 1;\n    while(i > 0){\n        pull(i);\n        i >>= 1;\n    }\n}\n\nint find(int i, int v){\n    if(lo[i] == hi[i])  return lo[i];\n    return (h[mx[2*i]] >= v ? find(2*i, v) : find(2*i+1, v));\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &h[i]);\n    init(1, 1, N);\n\n    for(int i = 0; i < M; i++){\n        scanf(\"%d\", &k);\n        ans = h[mx[1]] < k ? 0 : find(1, k);\n        if(ans) update(ans, k);\n        printf(\"%d%c\", ans, (\" \\n\")[i==M-1]);\n    }\n}\n"
  },
  "1144": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Salary Queries.cpp",
    "summary": "Salary Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\n\nusing namespace std;\nusing namespace __gnu_pbds;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5;\n\nchar c;\nint N, Q, a, b, p[maxN+1];\ntree<pii, null_type, less<pii>, rb_tree_tag,\ntree_order_statistics_node_update> T;\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &p[i]);\n        T.insert({p[i], i});\n    }\n\n    for(int i = 0; i < Q; i++){\n        scanf(\" %c %d %d\", &c, &a, &b);\n        if(c == '!'){\n            T.erase({p[a], a});\n            T.insert({b, a});\n            p[a] = b;\n        } else if(c == '?'){\n            printf(\"%ld\\n\", T.order_of_key({b+1, 0}) - T.order_of_key({a, 0}));\n        }\n    }\n}\n"
  },
  "1145": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Increasing Subsequence.cpp",
    "summary": "Increasing Subsequence from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint N, a;\nmultiset<int> S;\nmultiset<int>::iterator it;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &a);\n        S.insert(a);\n        it = S.lower_bound(a);\n        it++;\n        if(it != S.end())\n            S.erase(it);\n    }\n    printf(\"%d\\n\", (int) S.size());\n}\n"
  },
  "1146": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Bitwise Operations/Counting Bits.cpp",
    "summary": "Counting Bits from the official CSES Bitwise Operations section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Bitwise Operations pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nll N;\nmap<ll,ll> dp;\n\nll f(ll a){\n    if(a == 0)  return 0;\n    if(dp[a])   return dp[a];\n    if(a&1)     return dp[a] = 2*f(a/2)+(a/2)+1;\n    else        return dp[a] = f(a/2)+f(a/2-1)+(a/2);\n}\n\nint main(){\n    scanf(\"%lld\", &N);\n    printf(\"%lld\\n\", f(N));\n}\n"
  },
  "1147": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Maximum Building I.cpp",
    "summary": "Maximum Building I from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1002;\n\nint N, M, best, h[maxN], l[maxN], r[maxN];\nchar S[maxN][maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < N; i++)\n        scanf(\" %s\", S[i]);\n\n    h[0] = h[M+1] = -1;\n    for(int i = 1; i <= N; i++){\n        for(int j = 1; j <= M; j++)\n            h[j] = (S[i-1][j-1] == '*' ? 0 : h[j]+1);\n\n        int smaller;\n        for(int j = 1; j <= M; j++){\n            smaller = j-1;\n            while(h[smaller] >= h[j])\n                smaller = l[smaller];\n            l[j] = smaller;\n        }\n        for(int j = M; j >= 1; j--){\n            smaller = j+1;\n            while(h[smaller] >= h[j])\n                smaller = r[smaller];\n            r[j] = smaller;\n        }\n\n        for(int j = 1; j <= M; j++){\n            int base = r[j]-l[j]-1;\n            best = max(best, base * h[j]);\n        }\n    }\n\n    printf(\"%d\\n\", best);\n}\n"
  },
  "1149": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Distinct Subsequences.cpp",
    "summary": "Distinct Subsequences from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 5e5+5;\nconst ll MOD = 1e9+7;\n\nint N;\nll tot, dp[26];\nchar S[maxN];\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n    for(int i = 0; i < N; i++){\n        int c = (int) (S[i] - 'a');\n        dp[c]++;\n        for(int j = 0; j < 26; j++)\n            if(j != c)\n                dp[c] = (dp[c] + dp[j]) % MOD;\n    }\n\n    for(int i = 0; i < 26; i++)\n        tot = (tot + dp[i]) % MOD;\n    printf(\"%lld\\n\", tot);\n}\n"
  },
  "1157": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Mex Grid Queries.cpp",
    "summary": "Mex Grid Queries from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint x, y;\n\nint main(){\n    scanf(\"%d %d\", &x, &y);\n    printf(\"%d\\n\", (x-1)^(y-1));\n}\n"
  },
  "1158": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Book Shop.cpp",
    "summary": "Book Shop from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1000;\nconst int maxX = 1e5;\n\nint N, X, h[maxN], s[maxN], dp[maxX+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n    for(int i = 0; i < N; i++)  scanf(\"%d\", &h[i]);\n    for(int i = 0; i < N; i++)  scanf(\"%d\", &s[i]);\n\n    fill(dp+1, dp+X+1, -1);\n    for(int i = 0; i < N; i++)\n        for(int j = X-h[i]; j >= 0; j--)\n            if(dp[j] != -1)\n                dp[j+h[i]] = max(dp[j+h[i]], dp[j]+s[i]);\n\n    for(int i = 1; i <= X; i++)\n        dp[i] = max(dp[i], dp[i-1]);\n    printf(\"%d\\n\", dp[X]);\n}\n"
  },
  "1159": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Book Shop II.cpp",
    "summary": "Book Shop II from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 100, maxK = 1000, maxX = 1e5+1;\n\nint N, X, h[maxN], s[maxN], k[maxN];\nll dp[maxX];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n    for(int i = 0; i < N; i++)  scanf(\"%d\", &h[i]);\n    for(int i = 0; i < N; i++)  scanf(\"%d\", &s[i]);\n    for(int i = 0; i < N; i++)  scanf(\"%d\", &k[i]);\n\n    fill(dp+1, dp+X+1, -1);\n    for(int i = 0; i < N; i++){\n        for(int b = 1; k[i] > 0; b++){\n            int amnt = min(b, k[i]);\n            k[i] -= b;\n            int price = amnt * h[i];\n            int pages = amnt * s[i];\n            for(int j = X; j >= price; j--)\n                if(dp[j-price] != -1)\n                    dp[j] = max(dp[j], dp[j-price] + pages);\n        }\n    }\n\n    for(int i = 1; i <= X; i++)\n        dp[i] = max(dp[i], dp[i-1]);\n    printf(\"%lld\\n\", dp[X]);\n}\n"
  },
  "1160": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Planets Queries II.cpp",
    "summary": "Planets Queries II from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1, logN = 20;\n\nbool vis[maxN];\nint N, Q, ds[maxN], d[maxN], comp[maxN], cyc[maxN], p[logN][maxN];\nvector<int> cycleSeeds, G[maxN];\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nvoid init_parents(){\n    for(int i = 1; i < logN; i++)\n        for(int j = 1; j <= N; j++)\n            p[i][j] = p[i-1][p[i-1][j]];\n}\n\nint travel(int u, int k){\n    int v = u;\n    for(int i = logN-1; i >= 0; i--)\n        if(k&(1<<i))\n            v = p[i][v];\n    return v;\n}\n\nvoid dfs(int u, int compID){\n    vis[u] = true;\n    comp[u] = compID;\n    for(int v : G[u]){\n        if(!vis[v]){\n            d[v] = d[u]+1;\n            dfs(v, compID);\n        } else cyc[u] = d[u]+1;\n        cyc[u] = max(cyc[u], cyc[v]);\n    }\n}\n\nint query(int a, int b){\n    if(a == b)  return 0;\n\n    // Start and end are on different components\n    if(comp[a] != comp[b])  return -1;\n\n    // Start is on cycle\n    if(cyc[a]){\n        if(!cyc[b]) return -1;\n        return (d[a]-d[b]+cyc[a]) % cyc[a];\n    }\n\n    // Start and end are on tree (must check if same tree)\n    if(!cyc[b]){\n        if(d[a] <= d[b])    return -1;\n        int dist = d[a]-d[b];\n        return (travel(a, dist) == b) ? dist : -1;\n    }\n\n    // Start is on tree and end is on cycle\n    int root = a;\n    for(int i = logN-1; i >= 0; i--){\n        int par = p[i][root];\n        if(!cyc[par])\n            root = par;\n    }\n    root = p[0][root];\n\n    return (d[a]-d[root]) + query(root, b);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 1, x; i <= N; i++){\n        scanf(\"%d\", &x);\n        p[0][i] = x;\n        G[x].push_back(i);\n        if(!merge(x, i))\n            cycleSeeds.push_back(x);\n    }\n\n    init_parents();\n    int compID = 1;\n    for(int seed : cycleSeeds)\n        dfs(seed, compID++);\n\n    for(int i = 0, a, b; i < Q; i++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%d\\n\", query(a, b));\n    }\n}\n"
  },
  "1161": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Stick Divisions.cpp",
    "summary": "Stick Divisions from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nint N, x, d;\nll sum;\npriority_queue<int, vector<int>, greater<int>> sticks;\n\nint main(){\n    scanf(\"%d %d\", &x, &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &d);\n        sticks.push(d);\n    }\n    while(sticks.size() > 1){\n        int a = sticks.top(); sticks.pop();\n        int b = sticks.top(); sticks.pop();\n        sticks.push(a+b);\n        sum += a + b;\n    }\n    printf(\"%lld\\n\", sum);\n}\n"
  },
  "1162": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Sorting Methods.cpp",
    "summary": "Sorting Methods from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+5;\n\nint N, x[maxN], ds[maxN];\nll bit[maxN], ans[4];\nset<int> S;\nset<int>::iterator it;\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nvoid update(int idx, int val){\n    for(int i = idx; i < maxN; i += -i&i)\n        bit[i] += val;\n}\n\nll query(int idx){\n    int sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += bit[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &x[i]);\n\n    int K = N;\n    ans[3] = N;\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 1; i <= N; i++){\n        ans[0] += (i-query(x[i])-1);\n        update(x[i], 1);\n\n        if(!merge(i, x[i]))\n            ans[1] += (-ds[find(i)]-1);\n\n        S.insert(x[i]);\n        it = S.lower_bound(x[i]);\n        if(++it != S.end())\n            S.erase(it);\n\n        if(x[N-i+1] == K){\n            K--;\n            ans[3]--;\n        }\n    }\n    ans[2] = N - (int) S.size();\n\n    for(int i = 0; i < 4; i++)\n        printf(\"%lld%c\", ans[i], (\" \\n\")[i==3]);\n}\n"
  },
  "1163": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Traffic Lights.cpp",
    "summary": "Traffic Lights from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nset<int> S;\nset<int>::iterator f, c, b;\nint N, X, a, best, ans[maxN];\nstruct light {int pos, id;} x[maxN+2];\n\nint main(){\n    scanf(\"%d %d\", &X, &N);\n    x[0] = {0, 0}; x[N+1] = {X, 1};\n    S.insert(0); S.insert(X);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &a);\n        x[i+1] = {a, i+2};\n        S.insert(a);\n    }\n\n    sort(x, x+maxN+2, [](light A, light B){\n        return A.pos < B.pos;\n    });\n    for(int i = 1; i <= maxN+1; i++)\n        best = max(best, x[i].pos - x[i-1].pos);\n\n    sort(x, x+maxN+2, [](light A, light B){\n        return A.id > B.id;\n    });\n    for(int i = 0; i < N; i++){\n        ans[N-i-1] = best;\n        c = S.find(x[i].pos);\n        f = next(c, 1);\n        b = next(c, -1);\n        best = max(best, *f - *b);\n        S.erase(c);\n    }\n\n    for(int i = 0; i < N; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1164": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Room Allocation.cpp",
    "summary": "Room Allocation from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nset<int> S;\nint N, a, b, rooms, ans[maxN+1];\nstruct query {int type, time, id;} queries[2*maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        S.insert(i+1);\n        scanf(\"%d %d\", &a, &b);\n        queries[2*i] = {0, a, i+1};\n        queries[2*i+1] = {1, b, i+1};\n    }\n\n    sort(queries, queries+2*N, [](query A, query B){\n        if(A.id == B.id)    return A.type < B.type;\n        return A.time == B.time ? A.type < B.type : A.time < B.time;\n    });\n\n    for(int i = 0; i < 2*N; i++){\n        if(queries[i].type == 0){\n            ans[queries[i].id] = *S.begin();\n            S.erase(S.begin());\n        } else if(queries[i].type == 1){\n            S.insert(ans[queries[i].id]);\n        }\n    }\n\n    for(int i = 1; i <= N; i++)\n        rooms = max(rooms, ans[i]);\n\n    printf(\"%d\\n\", rooms);\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1188": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Bit Inversions.cpp",
    "summary": "Bit Inversions from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\nconst int SIZE = 4*maxN;\n\nint N, M, mp[maxN], lo[SIZE], hi[SIZE], dp[3][SIZE];\nchar S[maxN];\n\nint len(int i){\n    return hi[i]-lo[i]+1;\n}\n\nint combine(int a, int b){\n    return ((a<0)^(b<0)) ? a : a+b;\n}\n\nbool allsame(int i){\n    return abs(dp[2][i]) == len(i);\n}\n\nvoid pull(int i){\n    dp[0][i] = (allsame(2*i) ? combine(dp[0][2*i], dp[0][2*i+1]) : dp[0][2*i]);\n    dp[1][i] = (allsame(2*i+1) ? combine(dp[1][2*i+1], dp[1][2*i]) : dp[1][2*i+1]);\n    dp[2][i] = max(abs(combine(dp[1][2*i], dp[0][2*i+1])), max(dp[2][2*i], dp[2][2*i+1]));\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        mp[l] = i;\n        dp[0][i] = dp[1][i] = (S[l-1] == '0' ? -1 : 1);\n        dp[2][i] = abs(dp[0][i]);\n        return;\n    }\n    int m = (l+r)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid update(int idx){\n    int i = mp[idx];\n    dp[0][i] *= -1;\n    dp[1][i] = dp[0][i];\n\n    i >>= 1;\n    while(i){\n        pull(i);\n        i >>= 1;\n    }\n}\n\nint query(){\n    return dp[2][1];\n}\n\nint main(){\n    scanf(\"%s %d\", S, &M);\n    N = (int) strlen(S);\n    init(1, 1, N);\n    for(int i = 0, x; i < M; i++){\n        scanf(\"%d\", &x);\n        update(x);\n        printf(\"%d%c\", query(), (\" \\n\")[i==M-1]);\n    }\n}\n"
  },
  "1189": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Food Division.cpp",
    "summary": "Food Division from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, A[maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)  scanf(\"%d\", &A[i]);\n    for(int i = 1, b; i <= N; i++){\n        scanf(\"%d\", &b);\n        A[i] += (A[i-1] - b);\n    }\n    sort(A+1, A+N+1);\n\n    ll ans = 0;\n    for(int i = 1; i <= N; i++)\n        ans += abs(A[i] - A[(N+1)/2]);\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1190": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Subarray Sum Queries.cpp",
    "summary": "Subarray Sum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int SIZE = 8e5;\n\nint N, Q, k, lo[SIZE], hi[SIZE], mp[SIZE];\nll x, sum[SIZE], dp[SIZE], dpl[SIZE], dpr[SIZE];\n\nvoid pull(int i){\n    dpl[i] = max(dpl[2*i], sum[2*i] + dpl[2*i+1]);\n    dpr[i] = max(dpr[2*i+1], sum[2*i+1] + dpr[2*i]);\n    dp[i] = max(dpr[2*i] + dpl[2*i+1], max(dp[2*i], dp[2*i+1]));\n    sum[i] = sum[2*i] + sum[2*i+1];\n}\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%lld\", &sum[i]);\n        dpl[i] = dpr[i] = dp[i] = sum[i];\n        mp[l] = i;\n        return;\n    }\n    int m = l+(r-l)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid update(int a, ll b){\n    a = mp[a];\n\n    dpl[a] = dpr[a] = dp[a] = sum[a] = b;\n    a >>= 1;\n    while(a > 0){\n        pull(a);\n        a >>= 1;\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n\n    build(1, 1, N);\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %lld\", &k, &x);\n        update(k, x);\n        printf(\"%lld\\n\", max(0LL, dp[1]));\n    }\n}\n"
  },
  "1191": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Cyclic Array.cpp",
    "summary": "Cyclic Array from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, last[maxN];\nll K, x[2*maxN];\n\nint main(){\n    scanf(\"%d %lld\", &N, &K);\n    for(int i = 0; i < N; i++){\n        scanf(\"%lld\", &x[i]);\n        x[i+N] = x[i];\n    }\n\n    int r = 0;\n    ll sum = 0;\n    for(int l = 0; l < N; l++){\n        while(r < l+N && sum + x[r] <= K){\n            sum += x[r];\n            r++;\n        }\n        last[l] = r % N;\n        sum -= x[l];\n    }\n\n    int opt = 0;\n    for(int i = 0; i < N; i++)\n        opt = last[opt];\n\n    int cnt = 1;\n    sum = x[opt];\n    for(int i = opt+1; i < N+opt; i++){\n        if(sum + x[i] <= K) sum += x[i];\n        else {\n            sum = x[i];\n            cnt++;\n        }\n    }\n\n    printf(\"%d\\n\", cnt);\n}\n"
  },
  "1192": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Counting Rooms.cpp",
    "summary": "Counting Rooms from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nchar c;\nint N, M, cnt;\nint h[] = {1, -1, 0, 0}, v[] = {0, 0, 1, -1};\nbool vis[1000][1000];\n\nvoid dfs(int x, int y){\n    vis[x][y] = true;\n    for(int i = 0; i < 4; i++){\n        int dx = x+h[i], dy = y+v[i];\n        if(0 <= dx && dx < N && 0 <= dy && dy < M && !vis[dx][dy])\n            dfs(dx, dy);\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < M; j++){\n            scanf(\" %c\", &c);\n            vis[i][j] = (c == '#');\n        }\n    }\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < M; j++){\n            if(!vis[i][j]){\n                dfs(i, j);\n                cnt++;\n            }\n        }\n    }\n    printf(\"%d\\n\", cnt);\n}\n"
  },
  "1193": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Labyrinth.cpp",
    "summary": "Labyrinth from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\n#define x first\n#define y second\n\nconst int h[] = {1, -1, 0, 0}, v[] = {0, 0, 1, -1};\n\nbool vis[1000][1000];\nchar c, par[1000][1000], ans[1000000];\nint N, M, sx, sy, ex, ey, dist[1000][1000];\nqueue<pii> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < M; j++){\n            scanf(\" %c\", &c);\n            if(c == '#')    vis[i][j] = true;\n            else if(c == 'A'){\n                sx = i; sy = j;\n            } else if(c == 'B'){\n                ex = i; ey = j;\n            }\n        }\n    }\n\n    vis[sx][sy] = true;\n    Q.push({sx, sy});\n    while(!Q.empty()){\n        pii P = Q.front(); Q.pop();\n        for(int i = 0; i < 4; i++){\n            int dx = P.x+h[i];\n            int dy = P.y+v[i];\n            if(0 <= dx && dx < N && 0 <= dy && dy < M && !vis[dx][dy]){\n                if(i == 0)      par[dx][dy] = 'D';\n                else if(i == 1) par[dx][dy] = 'U';\n                else if(i == 2) par[dx][dy] = 'R';\n                else if(i == 3) par[dx][dy] = 'L';\n                dist[dx][dy] = dist[P.x][P.y]+1;\n                vis[dx][dy] = true;\n                Q.push({dx, dy});\n            }\n        }\n    }\n\n    if(!vis[ex][ey]){\n        printf(\"NO\\n\");\n        return 0;\n    }\n\n    printf(\"YES\\n%d\\n\", dist[ex][ey]);\n    pii P = {ex, ey};\n    for(int i = dist[ex][ey]; i > 0; i--){\n        ans[i] = par[P.x][P.y];\n        if(ans[i] == 'D')       P = {P.x-1, P.y};\n        else if(ans[i] == 'U')  P = {P.x+1, P.y};\n        else if(ans[i] == 'R')  P = {P.x, P.y-1};\n        else if(ans[i] == 'L')  P = {P.x, P.y+1};\n    }\n    for(int i = 1; i <= dist[ex][ey]; i++)\n        printf(\"%c\", ans[i]);\n    printf(\"\\n\");\n}\n"
  },
  "1194": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Monsters.cpp",
    "summary": "Monsters from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1000;\nconst int INF = 0x3f3f3f3f;\n\nint h[] = {1, -1, 0, 0};\nint v[] = {0, 0, 1, -1};\nstruct point { int x, y; };\n\nint N, M, sx, sy;\nbool vis[maxN][maxN];\nchar ans[maxN*maxN], c[maxN][maxN], p[maxN][maxN];\nint d1[maxN][maxN], d2[maxN][maxN];\nqueue<point> Q;\n\nbool inbounds(int x, int y){\n    return 0 <= x && x < N && 0 <= y && y < M;\n}\n\nvoid printsolution(int x, int y){\n    int D = d2[x][y];\n    printf(\"YES\\n%d\\n\", D);\n    for(int i = D-1; i >= 0; i--){\n        ans[i] = p[x][y];\n        if(ans[i] == 'D')       x--;\n        else if(ans[i] == 'U')  x++;\n        else if(ans[i] == 'R')  y--;\n        else if(ans[i] == 'L')  y++;\n    }\n    for(int i = 0; i < D; i++)\n        printf(\"%c\", ans[i]);\n    printf(\"\\n\");\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < M; j++){\n            scanf(\" %c\", &c[i][j]);\n            if(c[i][j] == '#')  vis[i][j] = true;\n            else if(c[i][j] == 'M'){\n                vis[i][j] = true;\n                Q.push({i, j});\n            } else if(c[i][j] == 'A'){\n                sx = i; sy = j;\n            }\n        }\n    }\n\n    while(!Q.empty()){\n        point P = Q.front(); Q.pop();\n        for(int i = 0; i < 4; i++){\n            int x = P.x + h[i];\n            int y = P.y + v[i];\n            if(inbounds(x, y) && !vis[x][y]){\n                d1[x][y] = d1[P.x][P.y] + 1;\n                vis[x][y] = true;\n                Q.push({x, y});\n            }\n        }\n    }\n\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < M; j++){\n            if(!vis[i][j])  d1[i][j] = INF;\n            vis[i][j] = (c[i][j] == '#');\n        }\n    }\n\n    vis[sx][sy] = true;\n    Q.push({sx, sy});\n    while(!Q.empty()){\n        point P = Q.front(); Q.pop();\n        for(int i = 0; i < 4; i++){\n            int x = P.x + h[i];\n            int y = P.y + v[i];\n            if(inbounds(x, y) && !vis[x][y] && d2[P.x][P.y]+1 < d1[x][y]){\n                if(i == 0)      p[x][y] = 'D';\n                else if(i == 1) p[x][y] = 'U';\n                else if(i == 2) p[x][y] = 'R';\n                else if(i == 3) p[x][y] = 'L';\n                d2[x][y] = d2[P.x][P.y] + 1;\n                vis[x][y] = true;\n                Q.push({x, y});\n            }\n        }\n    }\n\n    for(int i = 0; i < N; i++){\n        if(c[i][0] != '#' && c[i][0] != 'M' && vis[i][0]){\n            printsolution(i, 0);\n            return 0;\n        } else if(c[i][M-1] != '#' && c[i][M-1] != 'M' && vis[i][M-1]){\n            printsolution(i, M-1);\n            return 0;\n        }\n    }\n\n    for(int i = 0; i < M; i++){\n        if(c[0][i] != '#' && c[0][i] != 'M' && vis[0][i]){\n            printsolution(0, i);\n            return 0;\n        } else if(c[N-1][i] != '#' && c[N-1][i] != 'M' && vis[N-1][i]){\n            printsolution(N-1, i);\n            return 0;\n        }\n    }\n\n    printf(\"NO\\n\");\n}\n"
  },
  "1195": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Flight Discount.cpp",
    "summary": "Flight Discount from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,ll> edge;\ntypedef tuple<ll,int,int> node;\nconst int maxN = 2e5+1;\n\nint N, M, a, b;\nll c, dist[2][maxN];\nvector<edge> G[maxN];\npriority_queue<node, vector<node>, greater<node>> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    memset(dist, 0x3f, sizeof(dist));\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        G[a].push_back({b, c});\n    }\n\n    dist[0][1] = dist[1][1] = 0;\n    Q.push({0, 1, 1});\n    while(!Q.empty()){\n        ll d = get<0>(Q.top());\n        int u = get<1>(Q.top());\n        int coupon = get<2>(Q.top());\n        Q.pop();\n\n        if(dist[!coupon][u] < d)    continue;\n\n        for(edge e : G[u]){\n            int v = e.first;\n            ll w = e.second;\n\n            if(coupon){\n                if(dist[0][v] > d + w){\n                    dist[0][v] = d + w;\n                    Q.push({d+w, v, 1});\n                }\n                if(dist[1][v] > d + w/2){\n                    dist[1][v] = d + w/2;\n                    Q.push({d+w/2, v, 0});\n                }\n            } else {\n                if(dist[1][v] > d + w){\n                    dist[1][v] = d + w;\n                    Q.push({d+w, v, 0});\n                }\n            }\n        }\n    }\n\n    printf(\"%lld\\n\", min(dist[0][N], dist[1][N]));\n}\n"
  },
  "1196": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Flight Routes.cpp",
    "summary": "Flight Routes from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,ll> edge;\ntypedef pair<ll,int> node;\nconst int maxN = 2e5+1;\n\nint N, M, K, cnt[maxN];\nvector<edge> G[maxN];\npriority_queue<node, vector<node>, greater<node>> Q;\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n    for(int i = 0, a, b, c; i < M; i++){\n        scanf(\"%d %d %d\", &a, &b, &c);\n        G[a].push_back({b, c});\n    }\n\n    Q.push({0, 1});\n    while(!Q.empty()){\n        ll d = get<0>(Q.top());\n        int u = get<1>(Q.top());\n        Q.pop();\n\n        cnt[u]++;\n        if(u == N){\n            printf(\"%lld%c\", d, (\" \\n\")[cnt[u]==K]);\n            if(cnt[u] == K) return 0;\n        }\n\n        if(cnt[u] <= K){\n            for(edge e : G[u]){\n                int v = e.first;\n                ll w = e.second;\n                Q.push({d+w, v});\n            }\n        }\n    }\n}\n"
  },
  "1197": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Cycle Finding.cpp",
    "summary": "Cycle Finding from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2501;\nconst int maxM = 5001;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nstruct Edge {\n    int a, b; ll c;\n} edges[maxM];\n\nint N, M, ptr, p[maxN];\nll dp[maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        ll c;\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        edges[i] = {a, b, c};\n    }\n\n    ptr = -1;\n    fill(dp+2, dp+N+1, INF);\n    for(int iter = 0; iter < N && ptr; iter++){\n        ptr = 0;\n        for(int i = 0; i < M; i++){\n            int u = edges[i].a;\n            int v = edges[i].b;\n            ll w = edges[i].c;\n\n            if(dp[v] > dp[u]+w){\n                dp[v] = dp[u]+w;\n                p[v] = u;\n                ptr = v;\n            }\n        }\n    }\n\n    if(!ptr){\n        printf(\"NO\\n\");\n        return 0;\n    }\n\n    for(int i = 0; i < N; i++)\n        ptr = p[ptr];\n\n    vector<int> cycle;\n    for(int v = ptr;; v = p[v]){\n        cycle.push_back(v);\n        if(v == ptr && (int) cycle.size() > 1)\n            break;\n    }\n    reverse(cycle.begin(), cycle.end());\n\n    printf(\"YES\\n\");\n    int K = (int) cycle.size();\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", cycle[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "1202": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Investigation.cpp",
    "summary": "Investigation from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,ll> edge;\ntypedef pair<ll,int> node;\nconst int maxN = 1e5+1;\nconst ll MOD = 1e9+7;\nconst ll INF = 0x3f3f3f3f3f3f;\n\nint N, M, a, b, minR[maxN], maxR[maxN];\nll c, dist[maxN], ways[maxN];\nvector<edge> G[maxN];\n\nstruct Comparator {\n    bool operator() (int x, int y) const {\n        return dist[x] == dist[y] ? x < y : dist[x] < dist[y];\n    }\n};\nset<int, Comparator> PQ;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    memset(dist, 0x3f, sizeof(dist));\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        G[a].push_back({b, c});\n    }\n\n    PQ.insert(1);\n    ways[1] = 1;\n    dist[1] = 0;\n    while(!PQ.empty()){\n        int u = *PQ.begin();\n        ll d = dist[u];\n        PQ.erase(PQ.begin());\n\n        for(edge e : G[u]){\n            int v = e.first;\n            ll w = e.second;\n            if(d + w <= dist[v]){\n                if(dist[v] != INF)  PQ.erase(v);\n                if(d + w == dist[v]){\n                    ways[v] = (ways[u] + ways[v]) % MOD;\n                    minR[v] = min(minR[v], minR[u]+1);\n                    maxR[v] = max(maxR[v], maxR[u]+1);\n                }\n                if(d + w < dist[v]){\n                    dist[v] = d+w;\n                    ways[v] = ways[u];\n                    minR[v] = minR[u]+1;\n                    maxR[v] = maxR[u]+1;\n                }\n                PQ.insert(v);\n            }\n        }\n    }\n\n    printf(\"%lld %lld %d %d\\n\", dist[N], ways[N], minR[N], maxR[N]);\n}\n"
  },
  "1203": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Visiting Cities.cpp",
    "summary": "Visiting Cities from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,ll> edge;\ntypedef pair<ll,int> node;\nconst int maxN = 1e5+1;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nmt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());\nuniform_int_distribution<ll> distrib((ll) 1e9, (ll) 2e9);\nconst ll MOD1 = distrib(rng);\nconst ll MOD2 = distrib(rng);\n\nint N, M;\nll dist[2][maxN], ways[2][2][maxN];\nvector<edge> G[2][maxN];\nvector<int> ans;\n\nvoid init(){\n    for(int t = 0; t < 2; t++)\n        for(int i = 1; i <= N; i++)\n            dist[t][i] = INF;\n}\n\nvoid dijkstra(int type, int source){\n    priority_queue<node, vector<node>, greater<node>> Q;\n    dist[type][source] = 0;\n    ways[type][0][source] = 1;\n    ways[type][1][source] = 1;\n    Q.push({0, source});\n    while(!Q.empty()){\n        int u = Q.top().second;\n        ll d = Q.top().first;\n        Q.pop();\n\n        if(d > dist[type][u])   continue;\n        for(edge e : G[type][u]){\n            int v = e.first;\n            ll w = e.second;\n            if(dist[type][v] > d+w){\n                ways[type][0][v] = ways[type][0][u];\n                ways[type][1][v] = ways[type][1][u];\n                dist[type][v] = d+w;\n                Q.push({d+w, v});\n            } else if(dist[type][v] == d+w){\n                ways[type][0][v] += ways[type][0][u];\n                ways[type][0][v] %= MOD1;\n                ways[type][1][v] += ways[type][1][u];\n                ways[type][1][v] %= MOD2;\n            }\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b, c; i < M; i++){\n        scanf(\"%d %d %d\", &a, &b, &c);\n        G[0][a].push_back({b, c});\n        G[1][b].push_back({a, c});\n    }\n    init();\n    dijkstra(0, 1);\n    dijkstra(1, N);\n\n    ll tot1 = ways[0][0][N], tot2 = ways[0][1][N];\n    for(int u = 1; u <= N; u++){\n        ll ways1 = ways[0][0][u] * ways[1][0][u] % MOD1;\n        ll ways2 = ways[0][1][u] * ways[1][1][u] % MOD2;\n        if(ways1 == tot1 && ways2 == tot2 && dist[0][u] + dist[1][u] == dist[0][N])\n            ans.push_back(u);\n    }\n\n    int K = (int) ans.size();\n    printf(\"%d\\n\", K);\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "1617": {
    "difficulty": "Easy",
    "summary": "Count binary strings of length n modulo 1e9+7.",
    "crux": "Each position has two independent choices, so the answer is 2^n modulo MOD.",
    "explanation": [
      "The count doubles when one more bit is appended. Fast exponentiation computes the result safely for large n.",
      "Repeated multiplication n times also passes for CSES limits here, but binary exponentiation is the reusable pattern."
    ],
    "timeComplexity": "O(log n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst long long MOD = 1000000007;\n\nlong long modpow(long long a, long long e) {\n    long long res = 1;\n    while (e) {\n        if (e & 1) res = res * a % MOD;\n        a = a * a % MOD;\n        e >>= 1;\n    }\n    return res;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long n;\n    cin >> n;\n    cout << modpow(2, n) << '\\n';\n    return 0;\n}"
  },
  "1618": {
    "difficulty": "Easy",
    "summary": "Count trailing zeroes in n!.",
    "crux": "Each trailing zero needs a factor 10, and factors of 5 are rarer than factors of 2.",
    "explanation": [
      "Count how many multiples of 5, 25, 125, and so on appear in 1..n. Higher powers contribute extra factors.",
      "This gives the answer directly without constructing the factorial."
    ],
    "timeComplexity": "O(log n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long n;\n    cin >> n;\n\n    long long ans = 0;\n    for (long long p = 5; p <= n; p *= 5) ans += n / p;\n\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1619": {
    "difficulty": "Easy",
    "summary": "Find the maximum number of customers simultaneously inside a restaurant.",
    "crux": "Turn arrivals into +1 events and departures into -1 events, then sweep in time order.",
    "explanation": [
      "The answer changes only at event times. Sorting all events gives the chronological occupancy.",
      "Process departures before arrivals at the same time, because a customer leaving at t is not inside together with one arriving at t."
    ],
    "timeComplexity": "O(n log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<pair<int, int>> events;\n    for (int i = 0; i < n; ++i) {\n        int a, b;\n        cin >> a >> b;\n        events.push_back({a, 1});\n        events.push_back({b, -1});\n    }\n    sort(events.begin(), events.end());\n\n    int cur = 0, best = 0;\n    for (auto [time, delta] : events) {\n        cur += delta;\n        best = max(best, cur);\n    }\n    cout << best << '\\n';\n    return 0;\n}"
  },
  "1620": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Factory Machines.cpp",
    "summary": "Factory Machines from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N;\nll T, cnt, k[maxN];\n\nbool check(ll t){\n    cnt = 0;\n    for(int i = 0; i < N; i++){\n        cnt += t/k[i];\n        if(cnt >= T)\n            return true;\n    }\n    return false;\n}\n\nint main(){\n    scanf(\"%d %lld\", &N, &T);\n    for(int i = 0; i < N; i++)\n        scanf(\"%lld\", &k[i]);\n\n    ll lo = 0, hi = 1e18;\n    while(lo <= hi){\n        ll mid = lo + (hi-lo)/2;\n        if(check(mid))  hi = mid-1;\n        else            lo = mid+1;\n    }\n    printf(\"%lld\\n\", lo);\n}\n"
  },
  "1621": {
    "difficulty": "Easy",
    "summary": "Count how many distinct integers appear in the array.",
    "crux": "Sorting groups equal values together, so only changes between neighbors matter.",
    "explanation": [
      "A set also works, but sorting is direct and memory-light. After sorting, the first element starts one group and every different next value starts another.",
      "The count of groups is exactly the number of distinct values."
    ],
    "timeComplexity": "O(n log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int& x : a) cin >> x;\n\n    sort(a.begin(), a.end());\n    int ans = 0;\n    for (int i = 0; i < n; ++i) {\n        if (i == 0 || a[i] != a[i - 1]) ++ans;\n    }\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1622": {
    "difficulty": "Easy",
    "summary": "Generate all distinct permutations of the given string in lexicographic order.",
    "crux": "Sort first, then use next_permutation to skip duplicates naturally.",
    "explanation": [
      "Starting from the sorted string makes the sequence lexicographic. C++ next_permutation treats equal characters correctly, so duplicate permutations are not emitted.",
      "Collecting the results is fine because n is small."
    ],
    "timeComplexity": "O(m * n), where m is the number of distinct permutations.",
    "memoryComplexity": "O(m * n) for stored output.",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string s;\n    cin >> s;\n    sort(s.begin(), s.end());\n\n    vector<string> ans;\n    do {\n        ans.push_back(s);\n    } while (next_permutation(s.begin(), s.end()));\n\n    cout << ans.size() << '\\n';\n    for (const string& t : ans) cout << t << '\\n';\n    return 0;\n}"
  },
  "1623": {
    "difficulty": "Easy",
    "summary": "Split apple weights into two groups so the absolute difference of their sums is minimized.",
    "crux": "n is small, so enumerate every subset and compare its sum against the total.",
    "explanation": [
      "A greedy split can fail because one local choice can block a better balance later. With n up to 20, all 2^n subsets are practical.",
      "For each subset sum s, the other group has total-s, so the difference is |total-2s|."
    ],
    "timeComplexity": "O(n 2^n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    long long total = 0;\n    for (long long& x : a) {\n        cin >> x;\n        total += x;\n    }\n\n    long long best = total;\n    for (int mask = 0; mask < (1 << n); ++mask) {\n        long long sum = 0;\n        for (int i = 0; i < n; ++i) {\n            if (mask & (1 << i)) sum += a[i];\n        }\n        best = min(best, llabs(total - 2 * sum));\n    }\n\n    cout << best << '\\n';\n    return 0;\n}"
  },
  "1624": {
    "difficulty": "Easy",
    "summary": "Count ways to place eight queens on an 8x8 board with blocked squares.",
    "crux": "Backtrack by rows and track used columns and diagonals.",
    "explanation": [
      "One queen must be placed in each row. Once a column or diagonal is occupied, any later queen using it is invalid.",
      "The board is only 8x8, so row-by-row backtracking is short and clean."
    ],
    "timeComplexity": "O(8!).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<string> board(8);\nbool col[8], diag1[15], diag2[15];\nint ans = 0;\n\nvoid dfs(int r) {\n    if (r == 8) {\n        ++ans;\n        return;\n    }\n    for (int c = 0; c < 8; ++c) {\n        if (board[r][c] == '*') continue;\n        if (col[c] || diag1[r + c] || diag2[r - c + 7]) continue;\n        col[c] = diag1[r + c] = diag2[r - c + 7] = true;\n        dfs(r + 1);\n        col[c] = diag1[r + c] = diag2[r - c + 7] = false;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    for (string& row : board) cin >> row;\n    dfs(0);\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1625": {
    "difficulty": "Medium",
    "summary": "Count valid paths from the top-left to the bottom-left of a 7x7 grid that follow a 48-character direction pattern.",
    "crux": "Backtracking is enough only with pruning: stop when the path splits the unvisited grid into disconnected parts.",
    "explanation": [
      "A raw DFS over four choices is too large. The key pruning rule is to reject states where movement is blocked vertically but open horizontally, or blocked horizontally but open vertically.",
      "Reaching the target too early is also invalid, because all 49 cells must be visited exactly once."
    ],
    "timeComplexity": "Backtracking with pruning; fast enough for the fixed 7x7 board.",
    "memoryComplexity": "O(49).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nstring pattern;\nbool used[7][7];\nint answer = 0;\n\nconst int dr[4] = {1, -1, 0, 0};\nconst int dc[4] = {0, 0, 1, -1};\nconst char dir[4] = {'D', 'U', 'R', 'L'};\n\nbool inside(int r, int c) {\n    return 0 <= r && r < 7 && 0 <= c && c < 7;\n}\n\nbool blocked(int r, int c) {\n    return !inside(r, c) || used[r][c];\n}\n\nvoid dfs(int r, int c, int step) {\n    if (r == 6 && c == 0) {\n        answer += (step == 48);\n        return;\n    }\n    if (step == 48) return;\n\n    if (blocked(r - 1, c) && blocked(r + 1, c) && !blocked(r, c - 1) && !blocked(r, c + 1)) return;\n    if (blocked(r, c - 1) && blocked(r, c + 1) && !blocked(r - 1, c) && !blocked(r + 1, c)) return;\n\n    used[r][c] = true;\n    for (int move = 0; move < 4; ++move) {\n        if (pattern[step] != '?' && pattern[step] != dir[move]) continue;\n        int nr = r + dr[move];\n        int nc = c + dc[move];\n        if (inside(nr, nc) && !used[nr][nc]) dfs(nr, nc, step + 1);\n    }\n    used[r][c] = false;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> pattern;\n    dfs(0, 0, 0);\n    cout << answer << '\\n';\n    return 0;\n}"
  },
  "1628": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Meet in the Middle.cpp",
    "summary": "Meet in the Middle from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 40;\n\nint N, t[maxN];\nll x, sum, cnt;\nunordered_map<ll,int> freq;\n\nint main(){\n    scanf(\"%d %lld\", &N, &x);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &t[i]);\n    sort(t, t+N);\n\n    if(N == 1){\n        printf(\"%d\\n\", x == t[0]);\n        return 0;\n    }\n\n    freq.reserve(1<<(N/2-1));\n    for(int i = 0; i < (1<<(N/2-1)); i++){\n        sum = 0;\n        for(int j = 0; j < N/2-1; j++)\n            if(i&(1<<j))\n                sum += t[j];\n        freq[sum]++;\n    }\n\n    for(int i = 0; i < (1<<((N+1)/2+1)); i++){\n        sum = 0;\n        for(int j = 0; j < (N+1)/2+1; j++)\n            if(i&(1<<j))\n                sum += t[N/2-1+j];\n        if(freq.find(x-sum) != freq.end())\n            cnt += freq[x-sum];\n    }\n\n    printf(\"%lld\\n\", cnt);\n}\n"
  },
  "1629": {
    "difficulty": "Easy",
    "summary": "Choose the maximum number of non-overlapping movies.",
    "crux": "Always take the movie that ends earliest among the remaining compatible movies.",
    "explanation": [
      "Ending earlier leaves the most room for future movies. Sorting by ending time makes this greedy choice one sweep.",
      "A movie can be watched if its start time is at least the end time of the last chosen movie."
    ],
    "timeComplexity": "O(n log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<pair<int, int>> movies(n);\n    for (auto& [end, start] : movies) cin >> start >> end;\n    sort(movies.begin(), movies.end());\n\n    int ans = 0, lastEnd = 0;\n    for (auto [end, start] : movies) {\n        if (start >= lastEnd) {\n            ++ans;\n            lastEnd = end;\n        }\n    }\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1630": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Tasks and Deadlines.cpp",
    "summary": "Tasks and Deadlines from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, a, d;\nlong long timer, reward;\nstruct task {int a, d;} tasks[maxN];\n\nint main (){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d %d\", &a, &d);\n        tasks[i] = {a, d};\n    }\n\n    sort(tasks, tasks+N, [](task x, task y){\n        return x.a == y.a ? x.d < y.d : x.a < y.a;\n    });\n\n    for(int i = 0; i < N; i++){\n        timer += tasks[i].a;\n        reward += (tasks[i].d - timer);\n    }\n    printf(\"%lld\\n\", reward);\n}\n"
  },
  "1631": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Reading Books.cpp",
    "summary": "Reading Books from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nint N;\nll t, mx, sum;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%lld\", &t);\n        mx = max(mx, t);\n        sum += t;\n    }\n    printf(\"%lld\\n\", max(sum, 2*mx));\n}\n"
  },
  "1632": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Movie Festival II.cpp",
    "summary": "Movie Festival II from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5, SIZE = 5e6;\nconst int INF = 0x3f3f3f3f;\n\nint N, K, ans, A[maxN], B[maxN], lo[SIZE], hi[SIZE], d[SIZE], mx[SIZE];\nstruct Movie { int t, id, type; } movies[2*maxN];\nmap<int,int> mp;\n\nvoid push(int i){\n    if(d[i]){\n        d[2*i] += d[i];\n        d[2*i+1] += d[i];\n        d[i] = 0;\n    }\n}\n\nvoid pull(int i){\n    mx[i] = max(mx[2*i]+d[2*i], mx[2*i+1]+d[2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r)  return;\n    int m = l+(r-l)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid increment(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        d[i]++; return;\n    }\n    push(i);\n    increment(2*i, l, r);\n    increment(2*i+1, l, r);\n    pull(i);\n}\n\nint maximum(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return -INF;\n    if(l <= lo[i] && hi[i] <= r)    return mx[i]+d[i];\n\n    push(i);\n    int lmax = maximum(2*i, l, r);\n    int rmax = maximum(2*i+1, l, r);\n    pull(i);\n\n    return max(lmax, rmax);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d %d\", &A[i], &B[i]);\n        movies[2*i] = {A[i], i, 0};\n        movies[2*i+1] = {B[i], i, 1};\n    }\n    sort(movies, movies+2*N, [](Movie a, Movie b){\n        return a.t == b.t ? A[a.id] > A[b.id] : a.t < b.t;\n    });\n\n    for(int i = 0; i < 2*N; i++)\n        mp[movies[i].t] = 2*i+1;\n\n    init(1, 1, 4*N);\n    for(int i = 0; i < 2*N; i++){\n        if(movies[i].type == 1){\n            int id = movies[i].id;\n            int a = mp[A[id]];\n            int b = mp[B[id]];\n\n            if(maximum(1, a, b) < K){\n                increment(1, a, b-1);\n                ans++;\n            }\n        }\n    }\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "1633": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Dice Combinations.cpp",
    "summary": "Dice Combinations from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6;\nconst int MOD = 1e9+7;\n\nint N, dp[maxN+1];\n\nint main(){\n    scanf(\"%d\", &N);\n\n    dp[0] = 1;\n    for(int i = 1; i <= N; i++)\n        for(int j = 1; j <= 6 && i-j >= 0; j++)\n            dp[i] = (dp[i] + dp[i-j]) % MOD;\n\n    printf(\"%d\\n\", dp[N]);\n}\n"
  },
  "1634": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Minimizing Coins.cpp",
    "summary": "Minimizing Coins from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxX = 1e6;\nconst int INF = 0x3f3f3f3f;\n\nint N, X, c, dp[maxX+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n    fill(dp+1, dp+X+1, INF);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &c);\n        for(int j = 0; j <= X-c; j++)\n            if(dp[j] != INF)\n                dp[j+c] = min(dp[j+c], dp[j]+1);\n    }\n    printf(\"%d\\n\", dp[X] == INF ? -1 : dp[X]);\n}\n"
  },
  "1635": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Coin Combinations I.cpp",
    "summary": "Coin Combinations I from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 100;\nconst int maxX = 1e6;\nconst ll MOD = 1e9+7;\n\nint N, X, c[maxN];\nll dp[maxX+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &c[i]);\n\n    dp[0] = 1;\n    for(int i = 0; i < X; i++)\n        if(dp[i] != 0)\n            for(int j = 0; j < N; j++)\n                if(i+c[j] <= X)\n                    dp[i+c[j]] = (dp[i+c[j]] + dp[i]) % MOD;\n\n    printf(\"%lld\\n\", dp[X]);\n}\n"
  },
  "1636": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Coin Combinations II.cpp",
    "summary": "Coin Combinations II from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxX = 1e6;\nconst ll MOD = 1e9+7;\n\nint N, X, c;\nll dp[maxX+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n\n    dp[0] = 1;\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &c);\n        for(int j = 0; j <= X-c; j++)\n            dp[j+c] = (dp[j+c] + dp[j]) % MOD;\n    }\n\n    printf(\"%lld\\n\", dp[X]);\n}\n"
  },
  "1637": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Removing Digits.cpp",
    "summary": "Removing Digits from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6;\nconst int INF = 0x3f3f3f3f;\n\nint N, dp[maxN+1];\n\nint main(){\n    scanf(\"%d\", &N);\n    fill(dp+1, dp+N+1, INF);\n\n    for(int i = 1; i <= N; i++){\n        int d = i;\n        while(d > 0){\n            if(d%10 != 0)\n                dp[i] = min(dp[i], dp[i-(d%10)]+1);\n            d /= 10;\n        }\n    }\n\n    printf(\"%d\\n\", dp[N]);\n}\n"
  },
  "1638": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Grid Paths I.cpp",
    "summary": "Grid Paths I from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1000;\nconst ll MOD = 1e9+7;\n\nint N;\nchar c[maxN+1][maxN+1];\nll dp[maxN+1][maxN+1];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        for(int j = 1; j <= N; j++)\n            scanf(\" %c\", &c[i][j]);\n\n    dp[1][1] = (c[1][1] == '.');\n    for(int i = 1; i <= N; i++){\n        for(int j = 1; j <= N; j++){\n            if(c[i][j] == '.'){\n                if(c[i-1][j] == '.')    dp[i][j] += dp[i-1][j];\n                if(c[i][j-1] == '.')    dp[i][j] += dp[i][j-1];\n                dp[i][j] %= MOD;\n            }\n        }\n    }\n\n    printf(\"%lld\\n\", dp[N][N]);\n}\n"
  },
  "1639": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Edit Distance.cpp",
    "summary": "Edit Distance from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 5e3+5;\n\nint N, M, dp[maxN][maxN];\nchar a[maxN], b[maxN];\n\nint main(){\n    scanf(\"%s %s\", a, b);\n    N = (int) strlen(a);\n    M = (int) strlen(b);\n\n    memset(dp, 0x3f, sizeof(dp));\n    for(int i = 0; i <= N; i++){\n        for(int j = 0; j <= M; j++){\n            if(i == 0)      dp[i][j] = j;\n            else if(j == 0) dp[i][j] = i;\n            else if(a[i-1] == b[j-1])   dp[i][j] = dp[i-1][j-1];\n            else dp[i][j] = 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});\n        }\n    }\n\n    printf(\"%d\\n\", dp[N][M]);\n}\n"
  },
  "1640": {
    "difficulty": "Easy",
    "summary": "Find two distinct array positions whose values sum to x.",
    "crux": "Store seen values with their indices and look for the complement before inserting the current value.",
    "explanation": [
      "For each value a[i], a valid earlier partner must be x-a[i]. A hash map gives that lookup in expected constant time.",
      "Checking before insertion prevents using the same index twice."
    ],
    "timeComplexity": "O(n) expected.",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    cin >> n >> x;\n    unordered_map<int, int> seen;\n    for (int i = 1; i <= n; ++i) {\n        int v;\n        cin >> v;\n        auto it = seen.find(x - v);\n        if (it != seen.end()) {\n            cout << it->second << ' ' << i << '\\n';\n            return 0;\n        }\n        seen[v] = i;\n    }\n    cout << \"IMPOSSIBLE\\n\";\n    return 0;\n}"
  },
  "1641": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Sum of Three Values.cpp",
    "summary": "Sum of Three Values from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 5000;\n\nint N, X, v, r;\npii a[maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &v);\n        a[i] = {v, i+1};\n    }\n\n    sort(a, a+N);\n    for(int i = 0; i < N; i++){\n        v = X - a[i].first;\n        r = N-1;\n        for(int l = i+1; l < r; l++){\n            while(l+1 < r && a[l].first + a[r].first > v)   r--;\n            if(a[l].first + a[r].first == v){\n                printf(\"%d %d %d\\n\", a[i].second, a[l].second, a[r].second);\n                return 0;\n            }\n        }\n    }\n    printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "1642": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Sum of Four Values.cpp",
    "summary": "Sum of Four Values from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,int> pii;\nconst int maxN = 1001;\n\nint N;\nll X, a[maxN];\nunordered_map<ll,vector<pii>> mp;\n\nint main(){\n    scanf(\"%d %lld\", &N, &X);\n    mp.reserve(maxN*maxN);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &a[i]);\n        for(int j = 1; j < i; j++){\n            ll psum = a[i] + a[j];\n            if(psum >= X)   continue;\n            if(mp.find(X-psum) != mp.end()){\n                for(pii P : mp[X-psum]){\n                    if(P.first != j && P.second != j && P.first != i && P.second != i){\n                        printf(\"%d %d %d %d\\n\", P.first, P.second, j, i);\n                        return 0;\n                    }\n                }\n            } else mp[psum].push_back({j, i});\n        }\n    }\n    printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "1643": {
    "difficulty": "Easy",
    "summary": "Find the maximum sum of a nonempty contiguous subarray.",
    "crux": "Kadane's algorithm keeps the best subarray ending at the current position.",
    "explanation": [
      "A subarray ending at x either starts at x or extends the previous best ending subarray.",
      "Taking the maximum of those two choices at each step also handles all-negative arrays correctly."
    ],
    "timeComplexity": "O(n).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    long long best = LLONG_MIN, cur = 0;\n    for (int i = 0; i < n; ++i) {\n        long long x;\n        cin >> x;\n        cur = max(x, cur + x);\n        best = max(best, cur);\n    }\n    cout << best << '\\n';\n    return 0;\n}"
  },
  "1644": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Maximum Subarray Sum II.cpp",
    "summary": "Maximum Subarray Sum II from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, A, B;\nll pre[maxN];\nmultiset<ll> S;\n\nint main(){\n    scanf(\"%d %d %d\", &N, &A, &B);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &pre[i]);\n        pre[i] += pre[i-1];\n    }\n\n    for(int i = A; i <= B; i++)\n        S.insert(pre[i]);\n\n    ll best = *S.rbegin();\n    for(int i = 1; i+A <= N; i++){\n        S.erase(pre[i+A-1]);\n        S.insert(pre[min(i+B, N)]);\n        best = max(best, *S.rbegin()-pre[i]);\n    }\n\n    printf(\"%lld\\n\", best);\n}\n"
  },
  "1645": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Nearest Smaller Values.cpp",
    "summary": "Nearest Smaller Values from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, x[maxN], ds[maxN];\n\nint main(){\n    scanf(\"%d \", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &x[i]);\n        int k = i-1;\n        while(x[k] >= x[i])\n            k = ds[k];\n        ds[i] = k;\n        printf(\"%d%c\", ds[i], (\" \\n\")[i==N]);\n    }\n}\n"
  },
  "1646": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Static Range Sum Queries.cpp",
    "summary": "Static Range Sum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N, Q, a, b;\nll x[maxN+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &x[i]);\n        x[i] += x[i-1];\n    }\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%lld\\n\", x[b]-x[a-1]);\n    }\n}\n"
  },
  "1647": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Static Range Minimum Queries.cpp",
    "summary": "Static Range Minimum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\nconst int logN = 19;\n\nint N, Q, a, b, l, k, x[maxN][logN];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &x[i][0]);\n\n    for(int i = 1; i < logN; i++)\n        for(int j = 0; j <= N-(1<<i); j++)\n            x[j][i] = min(x[j][i-1], x[j+(1<<(i-1))][i-1]);\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        a--; b--;\n        l = b-a+1;\n        k = log2(l);\n        printf(\"%d\\n\", min(x[a][k], x[b-(1<<k)+1][k]));\n    }\n}\n"
  },
  "1648": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Dynamic Range Sum Queries.cpp",
    "summary": "Dynamic Range Sum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N, Q, t, a, b;\nll x[maxN+1], ds[maxN+1];\n\nvoid update(int idx, ll val){\n    ll diff = val - x[idx];\n    for(int i = idx; i <= N; i += -i&i)\n        ds[i] += diff;\n    x[idx] = val;\n}\n\nll query(int idx){\n    ll sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &x[0]);\n        update(i, x[0]);\n    }\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d %d\", &t, &a, &b);\n        if(t == 1)  update(a, b);\n        else        printf(\"%lld\\n\", query(b)-query(a-1));\n    }\n}\n"
  },
  "1649": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Dynamic Range Minimum Queries.cpp",
    "summary": "Dynamic Range Minimum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5, SIZE = 4*maxN;\nconst int INF = 0x3f3f3f3f;\n\nint N, Q, t, a, b, lo[SIZE], hi[SIZE], mn[SIZE];\n\nvoid push(int i){\n\n}\n\nvoid pull(int i){\n    mn[i] = min(mn[2*i], mn[2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%d\", &mn[i]);\n        return;\n    }\n    int m = l+(r-l)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid assign(int i, int l, int r, int v){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        mn[i] = v; return;\n    }\n\n    push(i);\n    assign(2*i, l, r, v);\n    assign(2*i+1, l, r, v);\n    pull(i);\n}\n\nint minimum(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return INF;\n    if(l <= lo[i] && hi[i] <= r)    return mn[i];\n\n    push(i);\n    int lmin = minimum(2*i, l, r);\n    int rmin = minimum(2*i+1, l, r);\n    pull(i);\n\n    return min(lmin, rmin);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n\n    init(1, 1, N);\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d %d\", &t, &a, &b);\n        if(t == 1)      assign(1, a, a, b);\n        else if(t == 2) printf(\"%d\\n\", minimum(1, a, b));\n    }\n}\n"
  },
  "1650": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Range Xor Queries.cpp",
    "summary": "Range Xor Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N, Q, a, b;\nll x[maxN+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &x[i]);\n        x[i] ^= x[i-1];\n    }\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%lld\\n\", x[b]^x[a-1]);\n    }\n}\n"
  },
  "1651": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Range Update Queries.cpp",
    "summary": "Range Update Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, Q, t, a, b, k;\nll x, ds[maxN];\n\nvoid update(int idx, ll val){\n    for(int i = idx; i <= N; i += -i&i)\n        ds[i] += val;\n}\n\nll query(int idx){\n    ll sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &x);\n        update(i, x);\n        update(i+1, -x);\n    }\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d\", &t);\n        if(t == 1){\n            scanf(\"%d %d %lld\", &a, &b, &x);\n            update(b+1, -x);\n            update(a, x);\n        } else if(t == 2){\n            scanf(\"%d\", &k);\n            printf(\"%lld\\n\", query(k));\n        }\n    }\n}\n"
  },
  "1652": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Forest Queries.cpp",
    "summary": "Forest Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1001;\n\nchar c;\nint N, Q, a[maxN][maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        for(int j = 1; j <= N; j++){\n            scanf(\" %c\", &c);\n            a[i][j] = a[i-1][j]+a[i][j-1]-a[i-1][j-1];\n            if(c == '*')    a[i][j]++;\n        }\n    }\n    for(int q = 0; q < Q; q++){\n        int x1, y1, x2, y2;\n        scanf(\"%d %d %d %d\", &x1, &y1, &x2, &y2);\n        printf(\"%d\\n\", a[x2][y2]-a[x2][y1-1]-a[x1-1][y2]+a[x1-1][y1-1]);\n    }\n}\n"
  },
  "1653": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Elevator Rides.cpp",
    "summary": "Elevator Rides from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\ntypedef long long ll;\nconst int maxN = 20;\nconst int INF = maxN+1;\n\nint N;\npii dp[1<<maxN];\nll X, w[maxN];\n\nint main(){\n    scanf(\"%d %lld\", &N, &X);\n    for(int i = 0; i < N; i++)\n        scanf(\"%lld\", &w[i]);\n\n    dp[0] = {1, 0};\n    for(int mask = 1; mask < (1<<N); mask++){\n        dp[mask] = {INF, 0};\n        for(int i = 0; i < N; i++){\n            if(mask&(1<<i)){\n                pii can = dp[mask^(1<<i)];\n                if(can.second + w[i] <= X){\n                    can.second += w[i];\n                } else {\n                    can.first++;\n                    can.second = w[i];\n                }\n                dp[mask] = min(dp[mask], can);\n            }\n        }\n    }\n\n    printf(\"%d\\n\", dp[(1<<N)-1].first);\n}\n"
  },
  "1655": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Bitwise Operations/Maximum Xor Subarray.cpp",
    "summary": "Maximum Xor Subarray from the official CSES Bitwise Operations section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Bitwise Operations pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nstruct Node {\n    Node *c[2];\n};\n\nint N, xum, best;\nNode *root;\n\nvoid update(int x){\n    Node *cur = root;\n    for(int i = 30; i >= 0; i--){\n        if(x&(1<<i)){\n            if(!cur->c[1])  cur->c[1] = new Node();\n            cur = cur->c[1];\n        } else {\n            if(!cur->c[0])  cur->c[0] = new Node();\n            cur = cur->c[0];\n        }\n    }\n}\n\nint query(int x){\n    int res = 0;\n    Node *cur = root;\n    for(int i = 30; i >= 0; i--){\n        if(x&(1<<i)){\n            if(cur->c[0]){\n                res += (1<<i);\n                cur = cur->c[0];\n            } else cur = cur->c[1];\n        } else {\n            if(cur->c[1]){\n                res += (1<<i);\n                cur = cur->c[1];\n            } else cur = cur->c[0];\n        }\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    root = new Node();\n    update(0);\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        xum ^= x;\n        update(xum);\n        best = max(best, query(xum));\n    }\n    printf(\"%d\\n\", best);\n}\n"
  },
  "1660": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Subarray Sums I.cpp",
    "summary": "Subarray Sums I from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, x, l, sum, cnt, a[maxN+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &x);\n    for(int r = 1; r <= N; r++){\n        scanf(\"%d\", &a[r]);\n        sum += a[r];\n        while(sum > x)\n            sum -= a[l++];\n        if(sum == x)    cnt++;\n    }\n    printf(\"%d\\n\", cnt);\n}\n"
  },
  "1661": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Subarray Sums II.cpp",
    "summary": "Subarray Sums II from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nint N;\nll X, a, cnt, pre;\nmap<ll,int> freq;\n\nint main(){\n    scanf(\"%d %lld\", &N, &X);\n    freq[0] = 1;\n    for(int i = 0; i < N; i++){\n        scanf(\"%lld\", &a);\n        pre += a;\n        cnt += freq[pre-X];\n        freq[pre]++;\n    }\n    printf(\"%lld\\n\", cnt);\n}\n"
  },
  "1662": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Subarray Divisibility.cpp",
    "summary": "Subarray Divisibility from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N, pre, a, freq[maxN];\nll cnt;\n\nint mod(int x){\n    return (x % N + N) % N;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    freq[0] = 1;\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &a);\n        pre = mod(pre+a);\n        cnt += freq[pre];\n        freq[pre]++;\n    }\n    printf(\"%lld\\n\", cnt);\n}\n"
  },
  "1664": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Movie Festival Queries.cpp",
    "summary": "Movie Festival Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int logN = 17, maxT = 1e6;\n\nint N, Q, dp[maxT+1][logN+1];\nvector<int> movies[maxT+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 0, a, b; i < N; i++){\n        scanf(\"%d %d\", &a, &b);\n        movies[a].push_back(b);\n    }\n\n    priority_queue<int, vector<int>, greater<int>> ends;\n    for(int t = maxT; t >= 0; t--){\n        for(int b : movies[t])\n            ends.push(b);\n\n        dp[t][0] = ends.empty() ? maxT+1 : ends.top();\n    }\n    for(int k = 1; k <= logN; k++)\n        for(int t = 0; t <= maxT; t++)\n            dp[t][k] = dp[t][k-1] > maxT ? maxT+1 : dp[dp[t][k-1]][k-1];\n\n    for(int q = 0, a, b; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        int ans = 0;\n        for(int k = logN; k >= 0; k--){\n            if(dp[a][k] <= b){\n                a = dp[a][k];\n                ans += (1<<k);\n            }\n        }\n        printf(\"%d\\n\", ans);\n    }\n}\n"
  },
  "1665": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Coding Company.cpp",
    "summary": "Coding Company from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 101, maxX = 5e3+1;\nconst ll MOD = 1e9+7;\n\nint N, X, t[maxN];\nll dp[maxN][maxN][maxX];\n\nint main(){\n    scanf(\"%d %d\", &N, &X);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &t[i]);\n    sort(t+1, t+N+1);\n    t[0] = t[1];\n\n    dp[0][0][0] = 1;\n    for(int i = 1; i <= N; i++){\n        for(int j = N; j >= 0; j--){\n            for(int k = X; k >= 0; k--){\n                ll cnt = dp[i-1][j][k];\n                int newk = k + j * (t[i]-t[i-1]);\n                if(newk > X)    continue;\n\n                dp[i][j][newk] = (dp[i][j][newk] + (j+1) * cnt) % MOD;\n                if(j != N)  dp[i][j+1][newk] = (dp[i][j+1][newk] + cnt) % MOD;\n                if(j != 0)  dp[i][j-1][newk] = (dp[i][j-1][newk] + j * cnt) % MOD;\n            }\n        }\n    }\n\n    ll tot = 0;\n    for(int i = 0; i <= X; i++)\n        tot = (tot + dp[N][0][i]) % MOD;\n    printf(\"%lld\\n\", tot);\n}\n"
  },
  "1666": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Building Roads.cpp",
    "summary": "Building Roads from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\n\nint N, M, a, b, ds[100001];\nvector<pii> ans;\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++) ds[i] = -1;\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        merge(a, b);\n    }\n\n    for(int i = 1; i < N; i++)\n        if(merge(i, i+1))\n            ans.push_back({i, i+1});\n\n    printf(\"%d\\n\", (int) ans.size());\n    for(pii P : ans)\n        printf(\"%d %d\\n\", P.first, P.second);\n}\n"
  },
  "1667": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Message Route.cpp",
    "summary": "Message Route from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, K, a, b, p[maxN], dist[maxN];\nbool vis[maxN];\nvector<int> G[maxN];\nqueue<int> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    Q.push(1);\n    vis[1] = true;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        for(int v : G[u]){\n            if(!vis[v]){\n                dist[v] = dist[u]+1;\n                vis[v] = true;\n                p[v] = u;\n                Q.push(v);\n            }\n        }\n    }\n\n    if(!vis[N]){\n        printf(\"IMPOSSIBLE\\n\");\n        return 0;\n    }\n\n    int u = N;\n    K = dist[N];\n    vector<int> ans(K+1);\n    for(int i = K; i >= 0; i--){\n        ans[i] = u;\n        u = p[u];\n    }\n\n    printf(\"%d\\n\", K+1);\n    for(int i = 0; i <= K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K]);\n}\n"
  },
  "1668": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Building Teams.cpp",
    "summary": "Building Teams from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, a, b;\nbool possible, vis[maxN], team[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u, int p = 0){\n    for(int v : G[u]){\n        if(v != p){\n            if(!vis[v]){\n                team[v] = !team[u];\n                vis[v] = true;\n                dfs(v, u);\n            } else\n                if(team[v] == team[u])\n                    possible = false;\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    possible = true;\n    for(int i = 1; i <= N; i++){\n        if(!vis[i]){\n            vis[i] = true;\n            dfs(i);\n        }\n    }\n\n    if(!possible)\n        printf(\"IMPOSSIBLE\\n\");\n    else\n        for(int i = 1; i <= N; i++)\n            printf(\"%d%c\", (team[i] ? 1 : 2), (\" \\n\")[i==N]);\n}\n"
  },
  "1669": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Round Trip.cpp",
    "summary": "Round Trip from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, a, b, p[maxN], ds[maxN];\nvector<int> ans, G[maxN];\n\nvoid dfs(int u){\n    for(int v : G[u]){\n        if(v != p[u]){\n            p[v] = u;\n            dfs(v);\n        }\n    }\n}\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        if(!merge(a, b)){\n            dfs(a);\n\n            int u = b;\n            while(u != 0){\n                ans.push_back(u);\n                u = p[u];\n            }\n\n            int K = ans.size();\n            printf(\"%d\\n\", K+1);\n            for(int j = 0; j < K; j++)\n                printf(\"%d \", ans[j]);\n            printf(\"%d\\n\", b);\n\n            return 0;\n        } else {\n            G[a].push_back(b);\n            G[b].push_back(a);\n        }\n    }\n    printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "1670": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Swap Game.cpp",
    "summary": "Swap Game from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nconst int N = 9;\nconst int x[] = {0, 1, 2, 3, 4, 5, 1, 2, 4, 5, 7, 8};\nconst int y[] = {3, 4, 5, 6, 7, 8, 0, 1, 3, 4, 6, 7};\n\nunordered_map<string,int> dist;\nqueue<string> Q;\nstring perm;\n\nvoid init(){\n    perm = \"123456789\";\n\n    dist[perm] = 1;\n    Q.push(perm);\n    while(!Q.empty()){\n        perm = Q.front(); Q.pop();\n        int d = dist[perm];\n        for(int i = 0; i < 12; i++){\n            swap(perm[x[i]], perm[y[i]]);\n            if(!dist[perm]){\n                dist[perm] = d+1;\n                Q.push(perm);\n            }\n            swap(perm[x[i]], perm[y[i]]);\n        }\n    }\n}\n\nint main(){\n    init();\n    for(int i = 0; i < N; i++)\n        scanf(\" %c\", &perm[i]);\n    printf(\"%d\\n\", dist[perm]-1);\n}\n"
  },
  "1671": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Shortest Routes I.cpp",
    "summary": "Shortest Routes I from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5;\n\nstruct Edge { int v; ll w; };\nstruct Node {\n    int id; ll dist;\n    friend bool operator<(const Node &a, const Node &b){\n        return a.dist > b.dist;\n    }\n};\n\nint N, M, a, b;\nll dist[maxN+1], c;\nvector<Edge> G[maxN+1];\npriority_queue<Node> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        G[a].push_back({b, c});\n    }\n\n    memset(dist, 0x3f, sizeof(dist));\n    dist[1] = 0;\n    Q.push({1, 0});\n    while(!Q.empty()){\n        ll d = Q.top().dist;\n        int u = Q.top().id;\n        Q.pop();\n\n        if(d > dist[u]) continue;\n\n        for(Edge e : G[u]){\n            if(dist[e.v] > d+e.w){\n                dist[e.v] = d+e.w;\n                Q.push({e.v, d+e.w});\n            }\n        }\n    }\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%lld%c\", dist[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1672": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Shortest Routes II.cpp",
    "summary": "Shortest Routes II from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 500;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nint N, M, Q, a, b;\nll dist[maxN+1][maxN+1], c;\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &Q);\n    memset(dist, 0x3f, sizeof(dist));\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        dist[a][b] = min(dist[a][b], c);\n        dist[b][a] = min(dist[b][a], c);\n    }\n\n    for(int i = 1; i <= N; i++) dist[i][i] = 0;\n    for(int k = 1; k <= N; k++)\n        for(int i = 1; i <= N; i++)\n            for(int j = 1; j <= N; j++)\n                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%lld\\n\", (dist[a][b] >= INF ? -1 : dist[a][b]));\n    }\n}\n"
  },
  "1673": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/High Score.cpp",
    "summary": "High Score from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2501;\nconst int maxM = 5001;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nstruct Edge {\n    int a, b; ll c;\n} edges[maxM];\n\nint N, M;\nll dp[maxN];\nbool vis[maxN], visR[maxN];\nvector<int> G[maxN], GR[maxN];\n\nvoid dfs(int u){\n    vis[u] = true;\n    for(int v : G[u])\n        if(!vis[v])\n            dfs(v);\n}\n\nvoid dfsR(int u){\n    visR[u] = true;\n    for(int v : GR[u])\n        if(!visR[v])\n            dfsR(v);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        ll c;\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        edges[i] = {a, b, -c};\n        G[a].push_back(b);\n        GR[b].push_back(a);\n    }\n    dfs(1); dfsR(N);\n\n    fill(dp+2, dp+N+1, INF);\n    bool improvement = true;\n    for(int iter = 0; iter < N && improvement; iter++){\n        improvement = false;\n        for(int i = 0; i < M; i++){\n            int u = edges[i].a;\n            int v = edges[i].b;\n            ll w = edges[i].c;\n\n            if(dp[v] > dp[u]+w){\n                dp[v] = dp[u]+w;\n                improvement = true;\n\n                if(iter == N-1 && vis[v] && visR[v]){\n                    printf(\"-1\\n\");\n                    return 0;\n                }\n            }\n        }\n    }\n\n    printf(\"%lld\\n\", -dp[N]);\n}\n"
  },
  "1674": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Subordinates.cpp",
    "summary": "Subordinates from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, p[maxN+1], sz[maxN+1];\nvector<int> G[maxN+1];\n\nvoid dfs(int u){\n    sz[u] = 1;\n    for(int v : G[u]){\n        dfs(v);\n        sz[u] += sz[v];\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 2; i <= N; i++){\n        scanf(\"%d\", &p[i]);\n        G[p[i]].push_back(i);\n    }\n\n    dfs(1);\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", sz[i]-1, (\" \\n\")[i==N]);\n}\n"
  },
  "1675": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Road Reparation.cpp",
    "summary": "Road Reparation from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n#define f first\n#define s second\ntypedef pair<int,int> pii;\ntypedef pair<int,pii> edge;\nconst int maxN = 1e5+1;\nconst int maxM = 2e5+1;\n\nint N, M, a, b, c, ds[maxN];\nlong long sum;\nedge edges[maxM];\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %d\", &a, &b, &c);\n        edges[i] = {c, {a, b}};\n    }\n    sort(edges, edges+M);\n\n    for(int i = 0; i < M; i++){\n        edge e = edges[i];\n        if(merge(e.s.f, e.s.s)){\n            sum += e.f;\n            N--;\n        }\n    }\n\n    if(N == 1)  printf(\"%lld\\n\", sum);\n    else        printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "1676": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Road Construction.cpp",
    "summary": "Road Construction from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5;\n\nint N, M, a, b, components, largest, ds[maxN+1];\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    fill(ds+1, ds+N+1, -1);\n\n    components = N;\n    largest = 1;\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        if(merge(a, b)){\n            components--;\n            largest = max(largest, -ds[find(a)]);\n        }\n        printf(\"%d %d\\n\", components, largest);\n    }\n}\n"
  },
  "1677": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Network Breakdown.cpp",
    "summary": "Network Breakdown from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\nconst int maxM = 2e5;\ntypedef pair<int,int> pii;\n\nint N, M, K, a, b, cnt, ds[maxN], ans[maxM];\npii edges[maxM], queries[maxM];\nset<pii> S;\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        if(b > a)   swap(a, b);\n        edges[i] = {a, b};\n    }\n    for(int i = 0; i < K; i++){\n        scanf(\"%d %d\", &a, &b);\n        if(b > a)   swap(a, b);\n        queries[i] = {a, b};\n        S.insert({a, b});\n    }\n\n    cnt = N;\n    for(int i = 0; i < M; i++)\n        if(S.find(edges[i]) == S.end())\n            if(merge(edges[i].first, edges[i].second))\n                cnt--;\n\n    for(int i = K-1; i >= 0; i--){\n        ans[i] = cnt;\n        if(merge(queries[i].first, queries[i].second))\n            cnt--;\n    }\n\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "1678": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Round Trip II.cpp",
    "summary": "Round Trip II from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, start, finish, p[maxN], vis[maxN];\nvector<int> ans, G[maxN];\n\nvoid dfs(int u){\n    vis[u] = 1;\n    for(int v : G[u]){\n        if(vis[v] == 0){\n            p[v] = u;\n            dfs(v);\n            if(start)\n                return;\n        } else if(vis[v] == 1){\n            finish = u;\n            start = v;\n            return;\n        }\n    }\n    vis[u] = 2;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n    }\n\n    for(int i = 1; i <= N && !start; i++)\n        if(vis[i] == 0)\n            dfs(i);\n\n    if(!start){\n        printf(\"IMPOSSIBLE\\n\");\n        return 0;\n    }\n\n    ans.push_back(start);\n    for(int u = finish; u != start; u = p[u])\n        ans.push_back(u);\n    ans.push_back(start);\n    reverse(ans.begin(), ans.end());\n\n    int K = (int) ans.size();\n    printf(\"%d\\n\", K);\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "1679": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Course Schedule.cpp",
    "summary": "Course Schedule from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, a, b, cnt, in[maxN];\nvector<int> ans, G[maxN];\nqueue<int> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        in[b]++;\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(in[i] == 0)\n            Q.push(i);\n\n    cnt = N;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        ans.push_back(u);\n        cnt--;\n\n        for(int v : G[u]){\n            in[v]--;\n            if(in[v] == 0)\n                Q.push(v);\n        }\n    }\n\n    if(cnt)\n        printf(\"IMPOSSIBLE\\n\");\n    else\n        for(int i = 0; i < N; i++)\n            printf(\"%d%c\", ans[i], (\" \\n\")[i==N-1]);\n}\n"
  },
  "1680": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Longest Flight Route.cpp",
    "summary": "Longest Flight Route from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nbool vis[maxN];\nint N, M, K, a, b, in[maxN], p[maxN], l[maxN], ans[maxN];\nvector<int> G[maxN];\nqueue<int> Q;\n\nvoid dfs(int u, int par = 0){\n    vis[u] = true;\n    for(int v : G[u])\n        if(v != par && !vis[v])\n            dfs(v, u);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        in[b]++;\n    }\n\n    dfs(1);\n    if(!vis[N]){\n        printf(\"IMPOSSIBLE\\n\");\n        return 0;\n    }\n\n    fill(l+2, l+maxN, -1);\n    for(int i = 1; i <= N; i++)\n        if(in[i] == 0)\n            Q.push(i);\n\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        for(int v : G[u]){\n            if(l[u] != -1 && l[v] < l[u]+1){\n                l[v] = l[u] + 1;\n                p[v] = u;\n            }\n            in[v]--;\n            if(in[v] == 0)\n                Q.push(v);\n        }\n    }\n\n    K = l[N] - l[1];\n    printf(\"%d\\n\", K+1);\n    for(int i = K, u = N; i >= 0; i--){\n        ans[i] = u;\n        u = p[u];\n    }\n    for(int i = 0; i <= K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K]);\n}\n"
  },
  "1681": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Game Routes.cpp",
    "summary": "Game Routes from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+1;\nconst ll MOD = 1e9+7;\n\nint N, M, a, b, cnt, in[maxN];\nll dp[maxN];\nvector<int> G[maxN];\nqueue<int> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        in[b]++;\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(in[i] == 0)\n            Q.push(i);\n\n    dp[1] = 1;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        for(int v : G[u]){\n            dp[v] = (dp[v] + dp[u]) % MOD;\n            in[v]--;\n            if(in[v] == 0)\n                Q.push(v);\n        }\n    }\n\n    printf(\"%lld\\n\", dp[N]);\n}\n"
  },
  "1682": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Flight Routes Check.cpp",
    "summary": "Flight Routes Check from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, M, a, b;\nbool vis1[maxN], vis2[maxN];\nvector<int> G1[maxN], G2[maxN];\n\nvoid dfs1(int u = 1, int p = 0){\n    vis1[u] = true;\n    for(int v : G1[u])\n        if(v != p && !vis1[v])\n            dfs1(v, u);\n}\n\nvoid dfs2(int u = 1, int p = 0){\n    vis2[u] = true;\n    for(int v : G2[u])\n        if(v != p && !vis2[v])\n            dfs2(v, u);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G1[a].push_back(b);\n        G2[b].push_back(a);\n    }\n    dfs1();\n    dfs2();\n    for(int i = 1; i <= N; i++){\n        if(!vis1[i] || !vis2[i]){\n            printf(\"NO\\n\");\n            if(!vis1[i])    printf(\"1 %d\\n\", i);\n            else            printf(\"%d 1\\n\", i);\n            return 0;\n        }\n    }\n    printf(\"YES\\n\");\n}\n"
  },
  "1683": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Planets and Kingdoms.cpp",
    "summary": "Planets and Kingdoms from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nbool vis[maxN];\nint N, M, rt[maxN];\nvector<int> ord, comp, G[maxN], GR[maxN];\n\nvoid dfs1(int u){\n    vis[u] = true;\n    for(int v : G[u])\n        if(!vis[v])\n            dfs1(v);\n    ord.push_back(u);\n}\n\nvoid dfs2(int u){\n    vis[u] = true;\n    comp.push_back(u);\n    for(int v : GR[u])\n        if(!vis[v])\n            dfs2(v);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        GR[b].push_back(a);\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(!vis[i])\n            dfs1(i);\n\n    int K = 0;\n    fill(vis+1, vis+N+1, false);\n    reverse(ord.begin(), ord.end());\n    for(int u : ord){\n        if(!vis[u]){\n            dfs2(u);\n            K++;\n            for(int v : comp)\n                rt[v] = K;\n            comp.clear();\n        }\n    }\n\n    printf(\"%d\\n\", K);\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", rt[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1684": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Giant Pizza.cpp",
    "summary": "Giant Pizza from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nbool vis[maxN];\nchar ans[maxN];\nint N, M, K, in[maxN], rt[maxN];\nvector<int> ord, comp, G[maxN], GR[maxN], C[maxN], SCC[maxN];\n\nint flip(int x){\n    return (x&1 ? x+1 : x-1);\n}\n\nvoid add_edge(char c1, int a, char c2, int b){\n    a = 2*a - (c1 == '-');\n    b = 2*b - (c2 == '-');\n    G[flip(a)].push_back(b);\n    G[flip(b)].push_back(a);\n    GR[a].push_back(flip(b));\n    GR[b].push_back(flip(a));\n}\n\nvoid dfs1(int u){\n    vis[u] = true;\n    for(int v : G[u])\n        if(!vis[v])\n            dfs1(v);\n    ord.push_back(u);\n}\n\nvoid dfs2(int u){\n    vis[u] = true;\n    comp.push_back(u);\n    for(int v : GR[u])\n        if(!vis[v])\n            dfs2(v);\n}\n\nint main(){\n    scanf(\"%d %d\", &M, &N);\n    for(int i = 0, a, b; i < M; i++){\n        char c1, c2;\n        scanf(\" %c %d %c %d\", &c1, &a, &c2, &b);\n        add_edge(c1, a, c2, b);\n    }\n\n    for(int i = 1; i <= 2*N; i++)\n        if(!vis[i])\n            dfs1(i);\n\n    fill(vis+1, vis+2*N+1, false);\n    reverse(ord.begin(), ord.end());\n    for(int u : ord){\n        if(!vis[u]){\n            dfs2(u);\n            K++;\n            for(int v : comp){\n                rt[v] = K;\n                C[K].push_back(v);\n            }\n            comp.clear();\n        }\n    }\n\n    // Impossible iff x and not(x) belong to same SCC\n    for(int i = 1; i <= N; i++){\n        if(rt[2*i] == rt[2*i-1]){\n            printf(\"IMPOSSIBLE\\n\");\n            return 0;\n        }\n    }\n\n    for(int u = 1; u <= 2*N; u++){\n        for(int v : G[u]){\n            if(rt[u] != rt[v]){\n                SCC[rt[u]].push_back(rt[v]);\n                in[rt[v]]++;\n            }\n        }\n    }\n\n    queue<int> Q;\n    ord.clear();\n    for(int u = 1; u <= K; u++){\n        if(in[u] == 0){\n            ord.push_back(u);\n            Q.push(u);\n        }\n    }\n\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        for(int v : SCC[u]){\n            in[v]--;\n            if(in[v] == 0){\n                ord.push_back(v);\n                Q.push(v);\n            }\n        }\n    }\n\n    fill(vis+1, vis+N+1, false);\n    reverse(ord.begin(), ord.end());\n    for(int k : ord){\n        for(int u : C[k]){\n            int i = (u+1)/2;\n            if(!vis[i]){\n                ans[i] = (u&1 ? '-' : '+');\n                vis[i] = true;\n            }\n        }\n    }\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%c%c\", ans[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1686": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Coin Collector.cpp",
    "summary": "Coin Collector from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+1;\n\nbool vis[maxN];\nint N, M, K, rt[maxN];\nll k[maxN], ck[maxN], dp[maxN];\nvector<int> ord, comp, G[maxN], GR[maxN], SCC[maxN];\n\nvoid dfs1(int u){\n    vis[u] = true;\n    for(int v : G[u])\n        if(!vis[v])\n            dfs1(v);\n    ord.push_back(u);\n}\n\nvoid dfs2(int u){\n    vis[u] = true;\n    comp.push_back(u);\n    for(int v : GR[u])\n        if(!vis[v])\n            dfs2(v);\n}\n\nvoid dfs3(int u){\n    vis[u] = true;\n    dp[u] = ck[u];\n    for(int v : SCC[u]){\n        if(!vis[v])\n            dfs3(v);\n        dp[u] = max(dp[u], dp[v]+ck[u]);\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &k[i]);\n\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        GR[b].push_back(a);\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(!vis[i])\n            dfs1(i);\n\n    fill(vis+1, vis+N+1, false);\n    reverse(ord.begin(), ord.end());\n    for(int u : ord){\n        if(!vis[u]){\n            dfs2(u);\n            K++;\n            for(int v : comp){\n                ck[K] += k[v];\n                rt[v] = K;\n            }\n            comp.clear();\n        }\n    }\n\n    for(int u = 1; u <= N; u++)\n        for(int v : G[u])\n            if(rt[v] != rt[u])\n                SCC[rt[u]].push_back(rt[v]);\n\n    fill(vis+1, vis+K+1, false);\n    for(int i = 1; i <= K; i++)\n        if(!vis[i])\n            dfs3(i);\n\n    ll best = 0;\n    for(int i = 1; i <= K; i++)\n        best = max(best, dp[i]);\n    printf(\"%lld\\n\", best);\n}\n"
  },
  "1687": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Company Queries I.cpp",
    "summary": "Company Queries I from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\nconst int logK = 20;\n\nint N, Q, x, k, p[maxN][logK];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 2; i <= N; i++)\n        scanf(\"%d\", &p[i][0]);\n    for(int j = 1; j < logK; j++)\n        for(int i = 1; i <= N; i++)\n            p[i][j] = p[p[i][j-1]][j-1];\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &x, &k);\n        for(int i = 0; i < logK; i++)\n            if(k&(1<<i))\n                x = p[x][i];\n        printf(\"%d\\n\", x ? x : -1);\n    }\n}\n"
  },
  "1688": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Company Queries II.cpp",
    "summary": "Company Queries II from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\nconst int logN = 20;\n\nint N, Q, e, a, b, p[maxN][logN];\nint timer, in[maxN], out[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u = 1, int par = 1){\n    in[u] = ++timer;\n    p[u][0] = par;\n    for(int i = 1; i < logN; i++)\n        p[u][i] = p[p[u][i-1]][i-1];\n    for(int v : G[u])\n        if(v != par)\n            dfs(v, u);\n    out[u] = ++timer;\n}\n\nbool ancestor(int u, int v){\n    return in[u] <= in[v] && out[u] >= out[v];\n}\n\nint lca(int u, int v){\n    if(ancestor(u, v))  return u;\n    if(ancestor(v, u))  return v;\n    for(int i = logN-1; i >= 0; i--)\n        if(!ancestor(p[u][i], v))\n            u = p[u][i];\n    return p[u][0];\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 2; i <= N; i++){\n        scanf(\"%d\", &e);\n        G[e].push_back(i);\n        G[i].push_back(e);\n    }\n\n    dfs();\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%d\\n\", lca(a, b));\n    }\n}\n"
  },
  "1689": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Knights Tour.cpp",
    "summary": "Knight's Tour from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef array<int,3> triple;\nconst int N = 8;\nconst int h[] = {-2, -1, 1, 2, 2, 1, -1, -2};\nconst int v[] = {1, 2, 2, 1, -1, -2, -2, -1};\n\nbool vis[N][N];\nint ans[N][N], deg[N][N];\n\nbool inBounds(int x, int y){\n    return 0 <= x && x < N && 0 <= y && y < N;\n}\n\nvoid init(){\n    for(int x = 0; x < N; x++){\n        for(int y = 0; y < N; y++){\n            for(int i = 0; i < N; i++){\n                int dx = x + h[i];\n                int dy = y + v[i];\n                if(inBounds(dx, dy))\n                    deg[x][y]++;\n            }\n        }\n    }\n}\n\nvoid mark(int id, int x, int y){\n    ans[x][y] = id;\n    vis[x][y] = true;\n    for(int i = 0; i < N; i++){\n        int dx = x + h[i];\n        int dy = y + v[i];\n        if(inBounds(dx, dy) && !vis[dx][dy])\n            deg[dx][dy]--;\n    }\n}\n\nvoid unmark(int x, int y){\n    ans[x][y] = -1;\n    vis[x][y] = false;\n    for(int i = 0; i < N; i++){\n        int dx = x + h[i];\n        int dy = y + v[i];\n        if(inBounds(dx, dy) && !vis[dx][dy])\n            deg[dx][dy]++;\n    }\n}\n\nbool solve(int id, int x, int y){\n    mark(id, x, y);\n    if(id >= 64)    return true;\n\n    vector<triple> options;\n    for(int i = 0; i < N; i++){\n        int dx = x + h[i];\n        int dy = y + v[i];\n        if(inBounds(dx, dy) && !vis[dx][dy])\n            options.push_back({deg[dx][dy], dx, dy});\n    }\n    sort(options.begin(), options.end());\n\n    for(triple T : options)\n        if(solve(id+1, T[1], T[2]))\n            return true;\n\n    unmark(x, y);\n    return false;\n}\n\nint main(){\n    init();\n    int x, y;\n    scanf(\"%d %d\", &x, &y);\n    assert(solve(1, y-1, x-1));\n\n    for(int i = 0; i < N; i++)\n        for(int j = 0; j < N; j++)\n            printf(\"%d%c\", ans[i][j], (\" \\n\")[j==N-1]);\n}\n"
  },
  "1690": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Hamiltonian Flights.cpp",
    "summary": "Hamiltonian Flights from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,int> pii;\nconst int maxN = 20;\nconst int SIZE = 1<<maxN;\nconst ll MOD = 1e9+7;\n\nint N, M;\nbool inqueue[maxN][SIZE];\nll dp[maxN][SIZE];\nvector<int> G[maxN];\nqueue<pii> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a-1].push_back(b-1);\n    }\n\n    dp[0][1] = 1;\n    Q.push({0, 1});\n    inqueue[0][1] = true;\n    while(!Q.empty()){\n        int u = Q.front().first;\n        int mask = Q.front().second;\n        Q.pop();\n\n        if(u != N-1){\n            for(int v : G[u]){\n                int newMask = mask|(1<<v);\n                if((mask&(1<<v)) == 0){\n                    dp[v][newMask] += dp[u][mask];\n                    dp[v][newMask] %= MOD;\n                    if(!inqueue[v][newMask]){\n                        Q.push({v, newMask});\n                        inqueue[v][newMask] = true;\n                    }\n                }\n            }\n        }\n    }\n\n    printf(\"%lld\\n\", dp[N-1][(1<<N)-1]);\n}\n"
  },
  "1691": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Mail Delivery.cpp",
    "summary": "Mail Delivery from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 1e5+1;\nconst int maxM = 2e5+1;\n\nint N, M, deg[maxN];\nbool tour_exists, used[maxM];\nvector<pii> G[maxN];\nvector<int> tour;\nstack<int> S;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back({b, i});\n        G[b].push_back({a, i});\n        deg[a]++; deg[b]++;\n    }\n\n    tour_exists = true;\n    for(int i = 1; i <= N; i++)\n        if(deg[i]&1)\n            tour_exists = false;\n\n    if(!tour_exists){\n        printf(\"IMPOSSIBLE\\n\");\n        return 0;\n    }\n\n    S.push(1);\n    while(!S.empty()){\n        int u = S.top();\n        if(deg[u]){\n            while(!G[u].empty()){\n                int v = G[u].back().first;\n                int id = G[u].back().second;\n                G[u].pop_back();\n\n                if(!used[id]){\n                    deg[u]--; deg[v]--;\n                    used[id] = true;\n                    S.push(v);\n                    break;\n                }\n            }\n        } else {\n            tour.push_back(u);\n            S.pop();\n        }\n    }\n\n    // Should be M+1 nodes in the Euler tour\n    // If not, it means the graph was not connected\n    if((int) tour.size() != M+1)\n        printf(\"IMPOSSIBLE\\n\");\n    else\n        for(int i = 0; i <= M; i++)\n            printf(\"%d%c\", tour[i], (\" \\n\")[i==M]);\n}\n"
  },
  "1692": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/De Bruijn Sequence.cpp",
    "summary": "De Bruijn Sequence from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 15;\nconst int SIZE = (1<<maxN)+maxN;\n\nchar ans[SIZE];\nint N, ansptr;\nvector<int> G[SIZE];\nstack<int> S;\n\nvoid init(){\n    for(int u = 0; u < 1<<(N-1); u++){\n        int v = (u<<1)%(1<<(N-1));\n        G[u].push_back(v);\n        G[u].push_back(v|1);\n    }\n}\n\nvoid solve(){\n    S.push(0);\n    while(!S.empty()){\n        int u = S.top();\n        if(!G[u].empty()){\n            int v = G[u].back();\n            G[u].pop_back();\n            S.push(v);\n        } else {\n            ans[ansptr++] = (char) (u&1) + '0';\n            S.pop();\n        }\n    }\n    for(int i = 0; i < N-2; i++)\n        ans[ansptr++] = '0';\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    if(N == 1){\n        printf(\"01\");\n        return 0;\n    }\n\n    init();\n    solve();\n    for(int i = 0; i < ansptr; i++)\n        printf(\"%c\", ans[i]);\n}\n"
  },
  "1693": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Teleporters Path.cpp",
    "summary": "Teleporters Path from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nbool vis[maxN];\nint N, M, in[maxN];\nvector<int> tour, G[maxN];\nstack<int> S;\n\nvoid dfs(int u = 1, int p = -1){\n    vis[u] = true;\n    for(int v : G[u])\n        if(v != p && !vis[v])\n            dfs(v, u);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        in[b]++;\n    }\n\n    dfs();\n    bool exists = vis[N];\n    exists &= (in[1]+1 == (int) G[1].size());\n    exists &= (in[N]-1 == (int) G[N].size());\n    for(int i = 2; i < N; i++){\n        exists &= (in[i] == (int) G[i].size());\n        if(!vis[i]) exists &= (in[i] == 0 && G[i].size() == 0);\n    }\n\n    if(!exists){\n        printf(\"IMPOSSIBLE\\n\");\n        return 0;\n    }\n\n    S.push(1);\n    while(!S.empty()){\n        int u = S.top();\n        if(!G[u].empty()){\n            int v = G[u].back();\n            G[u].pop_back();\n            S.push(v);\n        } else {\n            tour.push_back(u);\n            S.pop();\n        }\n    }\n\n    reverse(tour.begin(), tour.end());\n    for(int i = 0; i < M+1; i++)\n        printf(\"%d%c\", tour[i], (\" \\n\")[i==M]);\n}\n"
  },
  "1694": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Download Speed.cpp",
    "summary": "Download Speed from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,ll> pil;\nconst int maxN = 501;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nint N, M, p[maxN];\nll cap[maxN][maxN];\nvector<int> G[maxN];\n\nll bfs(int s = 1, int t = N){\n    fill(p+1, p+N+1, -1);\n    p[s] = -2;\n\n    queue<pil> Q;\n    Q.push({s, INF});\n    while(!Q.empty()){\n        int u = Q.front().first;\n        ll f = Q.front().second;\n        Q.pop();\n\n        for(int v : G[u]){\n            if(p[v] == -1 && cap[u][v]){\n                p[v] = u;\n                ll aug = min(f, cap[u][v]);\n                if(v == t)  return aug;\n                Q.push({v, aug});\n            }\n        }\n    }\n\n    return 0;\n}\n\nll maxflow(int s = 1, int t = N){\n    ll flow = 0, aug = 0;\n    while(aug = bfs()){\n        flow += aug;\n        int u = t;\n        while(u != s){\n            int v = p[u];\n            cap[v][u] -= aug;\n            cap[u][v] += aug;\n            u = v;\n        }\n    }\n    return flow;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        ll c;\n        scanf(\"%d %d %lld\", &a, &b, &c);\n        G[a].push_back(b);\n        G[b].push_back(a);\n        cap[a][b] += c;\n    }\n    printf(\"%lld\\n\", maxflow());\n}\n"
  },
  "1695": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Police Chase.cpp",
    "summary": "Police Chase from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 501;\nconst int INF = 0x3f3f3f3f;\n\nint N, M, p[maxN], cap[maxN][maxN];\nbool vis[maxN];\nvector<int> G[maxN];\n\nint bfs(int s = 1, int t = N){\n    fill(p+1, p+N+1, -1);\n    p[s] = -2;\n\n    queue<pii> Q;\n    Q.push({s, INF});\n    while(!Q.empty()){\n        int u = Q.front().first;\n        int f = Q.front().second;\n        Q.pop();\n\n        for(int v : G[u]){\n            if(p[v] == -1 && cap[u][v]){\n                p[v] = u;\n                int aug = min(f, cap[u][v]);\n                if(v == t)  return aug;\n                Q.push({v, aug});\n            }\n        }\n    }\n\n    return 0;\n}\n\nvoid dfs(int u = 1){\n    vis[u] = true;\n    for(int v : G[u])\n        if(!vis[v] && cap[u][v])\n            dfs(v);\n}\n\nint maxflow(int s = 1, int t = N){\n    int flow = 0, aug = 0;\n    while(aug = bfs()){\n        flow += aug;\n        int u = t;\n        while(u != s){\n            int v = p[u];\n            cap[v][u] -= aug;\n            cap[u][v] += aug;\n            u = v;\n        }\n    }\n    return flow;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n        cap[a][b]++;\n        cap[b][a]++;\n    }\n    printf(\"%d\\n\", maxflow());\n\n    dfs();\n    for(int u = 1; u <= N; u++){\n        if(!vis[u]) continue;\n        for(int v : G[u])\n            if(!vis[v])\n                printf(\"%d %d\\n\", u, v);\n    }\n}\n"
  },
  "1696": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/School Dance.cpp",
    "summary": "School Dance from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 505;\n\nbool used[maxN];\nint N, M, K, cnt, mt[maxN];\nvector<int> G[maxN];\nvector<pii> pairs;\n\nbool kuhns(int u){\n    if(used[u]) return false;\n\n    used[u] = true;\n    for(int v : G[u]){\n        if(!mt[v] || kuhns(mt[v])){\n            mt[v] = u;\n            return true;\n        }\n    }\n\n    return false;\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n    for(int i = 0, a, b; i < K; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[b].push_back(a);\n    }\n\n    for(int i = 1; i <= M; i++){\n        fill(used+1, used+N+1, false);\n        kuhns(i);\n    }\n\n    cnt = 0;\n    for(int i = 1; i <= N; i++){\n        if(mt[i]){\n            pairs.push_back({i, mt[i]});\n            cnt++;\n        }\n    }\n\n    printf(\"%d\\n\", cnt);\n    for(pii P : pairs)\n        printf(\"%d %d\\n\", P.first, P.second);\n}\n"
  },
  "1697": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Construction Problems/Chess Tournament.cpp",
    "summary": "Chess Tournament from the official CSES Construction Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Construction Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\n\nusing namespace std;\nusing namespace __gnu_pbds;\ntypedef pair<int,int> pii;\n\nint N, K;\nvector<pii> added, ans;\ntree<pii, null_type, less<pii>, rb_tree_tag,\ntree_order_statistics_node_update> T;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1, x; i <= N; i++){\n        scanf(\"%d\", &x);\n        T.insert({x, i});\n    }\n\n    for(int i = N-1; i >= 0; i--){\n        pii P = *T.find_by_order(i);\n        T.erase(T.find_by_order(i));\n        int degu = P.first;\n        int u = P.second;\n\n        added.clear();\n        for(int j = 1; j <= degu; j++){\n            if(i-j < 0 || (*T.find_by_order(i-j)).first == 0){\n                printf(\"IMPOSSIBLE\\n\");\n                return 0;\n            }\n\n            pii Q = *T.find_by_order(i-j);\n            T.erase(T.find_by_order(i-j));\n            int degv = Q.first;\n            int v = Q.second;\n\n            ans.push_back({min(u, v), max(u, v)});\n            added.push_back({degv-1, v});\n        }\n\n        for(pii Q : added)\n            T.insert({Q.first, Q.second});\n    }\n\n    sort(ans.begin(), ans.end());\n    K = (int) ans.size();\n    printf(\"%d\\n\", K);\n    for(int i = 0; i < K; i++)\n        printf(\"%d %d\\n\", ans[i].first, ans[i].second);\n}\n"
  },
  "1698": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Swap Round Sorting.cpp",
    "summary": "Swap Round Sorting from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+1;\n\nbool vis[maxN];\nint N, a[maxN];\nvector<int> cycle;\nvector<pii> ans;\n\nbool zero_rounds(){\n    for(int i = 1; i <= N; i++)\n        if(a[i] != i)\n            return false;\n\n    printf(\"0\\n\");\n    return true;\n}\n\nbool one_round(bool second = false){\n    for(int i = 1; i <= N; i++){\n        if(a[i] != i){\n            if(i != a[a[i]])    { ans.clear(); return false; }\n            else if(i < a[i])   ans.push_back({i, a[i]});\n        }\n    }\n\n    if(!second) printf(\"1\\n\");\n    printf(\"%d\\n\", (int) ans.size());\n    for(pii p : ans){\n        printf(\"%d %d\\n\", p.first, p.second);\n        swap(a[p.first], a[p.second]);\n    }\n    return true;\n}\n\nvoid dfs(int u){\n    vis[u] = true;\n    cycle.push_back(u);\n    if(!vis[a[u]])  dfs(a[u]);\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &a[i]);\n\n    if(!zero_rounds() && !one_round()){\n        printf(\"2\\n\");\n\n        for(int i = 1; i <= N; i++){\n            if(!vis[i]){\n                dfs(i);\n                int K = (int) cycle.size();\n                for(int u = 0; u < K/2; u++){\n                    ans.push_back({cycle[u], cycle[K-u-1]});\n                    swap(a[cycle[u]], a[cycle[K-u-1]]);\n                }\n                cycle.clear();\n            }\n        }\n\n        printf(\"%d\\n\", (int) ans.size());\n        for(pii p : ans)\n            printf(\"%d %d\\n\", p.first, p.second);\n\n        ans.clear();\n        one_round(true);\n    }\n}\n"
  },
  "1699": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Flight Route Requests.cpp",
    "summary": "Flight Route Requests from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, ds[maxN], vis[maxN];\nvector<int> G[maxN], CC[maxN];\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nbool dfs(int u){\n    vis[u] = -1;\n    bool hascycle = false;\n    for(int v : G[u]){\n        if(vis[v] == -1)        return true;\n        else if(vis[v] == 0)    hascycle |= dfs(v);\n    }\n    vis[u] = 1;\n    return hascycle;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        merge(a, b);\n    }\n\n    int K = 0;\n    unordered_map<int,int> getID;\n    for(int u = 1; u <= N; u++){\n        int rep = find(u);\n        if(!getID[rep])\n            getID[rep] = ++K;\n        CC[getID[rep]].push_back(u);\n    }\n\n    int ans = 0;\n    for(int k = 1; k <= K; k++){\n        int sz = (int) CC[k].size();\n        bool hascycle = false;\n        for(int u : CC[k])\n            if(!hascycle && vis[u] == 0)\n                hascycle |= dfs(u);\n        ans += (hascycle ? sz : sz-1);\n    }\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "1700": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Tree Isomorphism I.cpp",
    "summary": "Tree Isomorphism I from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, treeID, name[2][maxN];\nvector<int> G[2][maxN];\nmap<vector<int>,int> mp;\n\nvoid reset(){\n    for(int t = 0; t < 2; t++)\n        for(int i = 1; i <= N; i++)\n            G[t][i].clear();\n}\n\nvoid dfs(int t, int u, int p){\n    vector<int> childNames;\n    for(int v : G[t][u]){\n        if(v != p){\n            dfs(t, v, u);\n            childNames.push_back(name[t][v]);\n        }\n    }\n    sort(childNames.begin(), childNames.end());\n    if(!mp[childNames]) mp[childNames] = ++treeID;\n    name[t][u] = mp[childNames];\n}\n\nvoid solve_case(){\n    scanf(\"%d\", &N);\n    reset();\n    for(int t = 0; t < 2; t++){\n        for(int i = 0, a, b; i < N-1; i++){\n            scanf(\"%d %d\", &a, &b);\n            G[t][a].push_back(b);\n            G[t][b].push_back(a);\n        }\n        dfs(t, 1, -1);\n    }\n    printf(\"%s\\n\", name[0][1] == name[1][1] ? \"YES\" : \"NO\");\n}\n\nint main(){\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        solve_case();\n    }\n}\n"
  },
  "1701": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Tree Isomorphism II.cpp",
    "summary": "Tree Isomorphism II from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, treeID, sz[2][maxN], name[2][maxN];\nvector<int> centroids[2], G[2][maxN];\nmap<vector<int>,int> mp;\n\nvoid reset(){\n    mp.clear();\n    treeID = 0;\n    for(int t = 0; t < 2; t++){\n        centroids[t].clear();\n        for(int i = 1; i <= N; i++){\n            sz[t][i] = name[t][i] = 0;\n            G[t][i].clear();\n        }\n    }\n}\n\nvoid dfs1(int t, int u, int p){\n    sz[t][u] = 1;\n    bool is_centroid = true;\n    for(int v : G[t][u]){\n        if(v != p){\n            dfs1(t, v, u);\n            sz[t][u] += sz[t][v];\n            if(sz[t][v] > N/2)  is_centroid = false;\n        }\n    }\n    if(N-sz[t][u] > N/2)    is_centroid = false;\n    if(is_centroid)         centroids[t].push_back(u);\n}\n\nvoid dfs2(int t, int u, int p){\n    vector<int> childNames;\n    for(int v : G[t][u]){\n        if(v != p){\n            dfs2(t, v, u);\n            childNames.push_back(name[t][v]);\n        }\n    }\n    sort(childNames.begin(), childNames.end());\n    if(!mp[childNames]) mp[childNames] = ++treeID;\n    name[t][u] = mp[childNames];\n}\n\nvoid solve_case(){\n    scanf(\"%d\", &N);\n    reset();\n\n    for(int t = 0; t < 2; t++){\n        for(int i = 0, a, b; i < N-1; i++){\n            scanf(\"%d %d\", &a, &b);\n            G[t][a].push_back(b);\n            G[t][b].push_back(a);\n        }\n        dfs1(t, 1, -1);\n    }\n\n    for(int root1 : centroids[0]){\n        for(int root2 : centroids[1]){\n            dfs2(0, root1, -1);\n            dfs2(1, root2, -1);\n            if(name[0][root1] == name[1][root2]){\n                printf(\"YES\\n\");\n                return;\n            }\n        }\n    }\n    printf(\"NO\\n\");\n}\n\nint main(){\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        solve_case();\n    }\n}\n"
  },
  "1702": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Tree Traversals.cpp",
    "summary": "Tree Traversals from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+5;\n\nint N, timer, A[maxN], B[maxN], C[maxN], idx[maxN];\nint L[maxN], R[maxN];\n\nint solve(int l1 = 0, int r1 = N-1, int l2 = 0, int r2 = N-1){\n    if(l1 > r1 || l2 > r2)  return 0;\n    int root = A[l1];\n    int m2 = idx[root];\n    int len = m2-l2;\n    L[root] = solve(l1+1, l1+len, l2, m2-1);\n    R[root] = solve(l1+len+1, r1, m2+1, r2);\n    return root;\n}\n\nvoid dfs(int u){\n    if(L[u])    dfs(L[u]);\n    if(R[u])    dfs(R[u]);\n    C[timer++] = u;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)  scanf(\"%d\", &A[i]);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &B[i]);\n        idx[B[i]] = i;\n    }\n\n    int root = solve();\n    dfs(root);\n    for(int i = 0; i < N; i++)\n        printf(\"%d%c\", C[i], (\" \\n\")[i==N-1]);\n}\n"
  },
  "1703": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Critical Cities.cpp",
    "summary": "Critical Cities from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, p[maxN], sdom[maxN], idom[maxN], label[maxN];\nint timer, tin[maxN], inv[maxN], dsu[maxN];\nvector<int> ans, G[maxN], GR[maxN], DT[maxN], bucket[maxN];\n\nvoid dfs(int u = 1){\n    tin[u] = ++timer;\n    inv[timer] = u;\n    label[timer] = sdom[timer] = dsu[timer] = timer;\n    for(int v : G[u]){\n        if(!tin[v]){\n            dfs(v);\n            p[tin[v]] = tin[u];\n        }\n        GR[tin[v]].push_back(tin[u]);\n    }\n}\n\nint find(int u, bool x = false){\n    if(u == dsu[u]) return x ? -1 : u;\n    int v = find(dsu[u], true);\n    if(v < 0)   return u;\n\n    if(sdom[label[dsu[u]]] < sdom[label[u]])\n        label[u] = label[dsu[u]];\n\n    dsu[u] = v;\n    return x ? v : label[u];\n}\n\nvoid build_dominator_tree(){\n    dfs();\n\n    for(int u = N; u > 0; u--){\n        for(int v : GR[u])\n            sdom[u] = min(sdom[u], sdom[find(v)]);\n        if(u > 1)   bucket[sdom[u]].push_back(u);\n        for(int v : bucket[u])\n            idom[v] = (sdom[find(v)] == sdom[v] ? sdom[v] : find(v));\n        if(u > 1)   dsu[u] = p[u];\n    }\n\n    for(int u = 2; u <= N; u++){\n        if(idom[u] != sdom[u])\n            idom[u] = idom[idom[u]];\n        DT[inv[u]].push_back(inv[idom[u]]);\n        DT[inv[idom[u]]].push_back(inv[u]);\n    }\n}\n\nbool dfs_dominator_tree(int u = 1, int p = -1){\n    bool good = (u == N);\n    for(int v : DT[u])\n        if(v != p)\n            good |= dfs_dominator_tree(v, u);\n    if(good)    ans.push_back(u);\n    return good;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n    }\n\n    build_dominator_tree();\n    dfs_dominator_tree();\n\n    sort(ans.begin(), ans.end());\n    int K = (int) ans.size();\n    printf(\"%d\\n\", K);\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "1704": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Network Renovation.cpp",
    "summary": "Network Renovation from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, K;\nvector<int> leaves, G[maxN];\n\nvoid dfs(int u = 1, int p = -1){\n    if((int) G[u].size() == 1)  leaves.push_back(u);\n    for(int v : G[u])\n        if(v != p)\n            dfs(v, u);\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, a, b; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n\n    int K = (int) leaves.size();\n    printf(\"%d\\n\", (K+1)/2);\n    for(int i = 0; i < (K+1)/2; i++)\n        printf(\"%d %d\\n\", leaves[i], leaves[i+K/2]);\n}\n"
  },
  "1706": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/School Excursion.cpp",
    "summary": "School Excursion from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\n\nint N, M, a, b, ds[maxN];\nmultiset<int> sizes;\nbitset<maxN> dp;\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    fill(ds+1, ds+N+1, -1);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        merge(a, b);\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(find(i) == i)\n            sizes.insert(-ds[i]);\n\n    dp[0] = 1;\n    for(int sz : sizes)\n        dp |= (dp<<sz);\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d\", dp[i] ? 1 : 0);\n    printf(\"\\n\");\n}\n"
  },
  "1707": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Graph Girth.cpp",
    "summary": "Graph Girth from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2501;\n\nbool vis[maxN];\nint N, M, best, p[maxN], dist[maxN];\nvector<int> G[maxN];\n\nvoid reset(){\n    fill(vis+1, vis+N+1, false);\n    fill(dist+1, dist+N+1, 0);\n    fill(p+1, p+N+1, 0);\n}\n\nvoid bfs(int start){\n    queue<int> Q;\n    Q.push(start);\n    vis[start] = true;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        for(int v : G[u]){\n            if(!vis[v]){\n                dist[v] = dist[u]+1;\n                vis[v] = true;\n                p[v] = u;\n                Q.push(v);\n            } else if(v != u[p]){\n                best = min(best, dist[u]+dist[v]+1);\n            }\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    best = N+1;\n    for(int start = 1; start <= N; start++){\n        reset();\n        bfs(start);\n    }\n\n    printf(\"%d\\n\", best == N+1 ? -1 : best);\n}\n"
  },
  "1709": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Coin Grid.cpp",
    "summary": "Coin Grid from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 105;\n\nchar S[maxN];\nbool used[maxN], inZ[2][maxN];\nint N, cnt, mt[maxN];\nvector<int> G[maxN];\n\nbool kuhns(int u){\n    if(used[u]) return false;\n\n    used[u] = true;\n    for(int v : G[u]){\n        if(!mt[v] || kuhns(mt[v])){\n            mt[v] = u;\n            return true;\n        }\n    }\n\n    return false;\n}\n\nvoid dfs(int t, int u){\n    inZ[t][u] = true;\n    if(t == 0 && !inZ[1][mt[u]]){\n        dfs(1, mt[u]);\n    } else if(t == 1){\n        for(int v : G[u])\n            if(!inZ[0][v])\n                dfs(0, v);\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\" %s\", S);\n        for(int j = 1; j <= N; j++)\n            if(S[j-1] == 'o')\n                G[j].push_back(i);\n    }\n\n    for(int i = 1; i <= N; i++){\n        kuhns(i);\n        fill(used+1, used+N+1, false);\n    }\n\n    cnt = 0;\n    for(int i = 1; i <= N; i++){\n        if(mt[i]){\n            cnt++;\n            used[mt[i]] = true;\n        }\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(!used[i])\n            dfs(1, i);\n\n    printf(\"%d\\n\", cnt);\n    for(int i = 1; i <= N; i++)\n        if(inZ[0][i])\n            printf(\"1 %d\\n\", i);\n    for(int i = 1; i <= N; i++)\n        if(!inZ[1][i])\n            printf(\"2 %d\\n\", i);\n}\n"
  },
  "1711": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Distinct Routes.cpp",
    "summary": "Distinct Routes from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 501, maxM = 1001;\nconst int INF = 0x3f3f3f3f;\n\nint N, M, p[maxN], cap[maxN][maxN];\nbool vis[maxM];\nvector<int> path, F[maxN];\nvector<pii> G[maxN];\n\nint bfs(int s = 1, int t = N){\n    fill(p+1, p+N+1, -1);\n    p[s] = -2;\n\n    queue<pii> Q;\n    Q.push({s, INF});\n    while(!Q.empty()){\n        int u = Q.front().first;\n        int f = Q.front().second;\n        Q.pop();\n\n        for(int v : F[u]){\n            if(p[v] == -1 && cap[u][v]){\n                p[v] = u;\n                int aug = min(f, cap[u][v]);\n                if(v == t)  return aug;\n                Q.push({v, aug});\n            }\n        }\n    }\n\n    return 0;\n}\n\nvoid dfs(int u = 1){\n    path.push_back(u);\n    if(u == N)  return;\n    for(pii e : G[u]){\n        int v = e.first;\n        int id = e.second;\n        if(cap[u][v] == 0 && !vis[id]){\n            vis[id] = true;\n            dfs(v);\n            return;\n        }\n    }\n}\n\nint maxflow(int s = 1, int t = N){\n    int flow = 0, aug = 0;\n    while(aug = bfs()){\n        flow += aug;\n        int u = t;\n        while(u != s){\n            int v = p[u];\n            cap[v][u] -= aug;\n            cap[u][v] += aug;\n            u = v;\n        }\n    }\n    return flow;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back({b, i});\n        F[a].push_back(b);\n        F[b].push_back(a);\n        cap[a][b]++;\n    }\n\n    int K = maxflow();\n    printf(\"%d\\n\", K);\n    for(int k = 0; k < K; k++){\n        path.clear();\n\n        dfs();\n        int sz = (int) path.size();\n        printf(\"%d\\n\", sz);\n        for(int i = 0; i < sz; i++)\n            printf(\"%d%c\", path[i], (\" \\n\")[i==sz-1]);\n    }\n}\n"
  },
  "1712": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Exponentiation II.cpp",
    "summary": "Exponentiation II from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nint N;\nll A, B, C;\n\nll fastpow(ll a, ll b, ll mod){\n    ll res = 1;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % mod;\n        a = (a * a) % mod;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%lld %lld %lld\", &A, &B, &C);\n        printf(\"%lld\\n\", fastpow(A, fastpow(B, C, MOD-1), MOD));\n    }\n}\n"
  },
  "1713": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Counting Divisors.cpp",
    "summary": "Counting Divisors from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxX = 1e6;\n\nint N, x, d[maxX+1];\n\nvoid init(){\n    for(int i = 1; i <= maxX; i++)\n        for(int j = i; j <= maxX; j += i)\n            d[j]++;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n\n    init();\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &x);\n        printf(\"%d\\n\", d[x]);\n    }\n}\n"
  },
  "1715": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Creating Strings II.cpp",
    "summary": "Creating Strings II from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6+5;\nconst ll MOD = 1e9+7;\n\nint N, freq[26];\nchar S[maxN];\nll fact[maxN], inv[maxN];\n\nll inverse(ll x){\n    ll res = 1;\n    ll expo = MOD-2;\n    while(expo > 0){\n        if(expo&1)\n            res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        expo >>= 1;\n    }\n    return res;\n}\n\nvoid init(){\n    fact[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fact[i] = i * fact[i-1] % MOD;\n        inv[i] = inverse(fact[i]);\n    }\n}\n\nint main(){\n    scanf(\"%s\", S);\n    N = (int) strlen(S);\n    init();\n\n    for(int i = 0; i < N; i++)\n        freq[(int) (S[i]-'a')]++;\n\n    ll ans = fact[N];\n    for(int i = 0; i < 26; i++)\n        ans = ans * inv[freq[i]] % MOD;\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1716": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Distributing Apples.cpp",
    "summary": "Distributing Apples from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e6;\nconst ll MOD = 1e9+7;\n\nint N, M;\nll fact[maxN], inv[maxN];\n\nll inverse(ll x){\n    ll res = 1;\n    ll expo = MOD-2;\n    while(expo > 0){\n        if(expo&1)\n            res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        expo >>= 1;\n    }\n    return res;\n}\n\nvoid init(){\n    fact[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fact[i] = i * fact[i-1] % MOD;\n        inv[i] = inverse(fact[i]);\n    }\n}\n\nll choose(int n, int k){\n    return fact[n] * inv[k] % MOD * inv[n-k] % MOD;\n}\n\nint main(){\n    init();\n    scanf(\"%d %d\", &N, &M);\n    printf(\"%lld\\n\", choose(N+M-1, M));\n}\n"
  },
  "1717": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Christmas Party.cpp",
    "summary": "Christmas Party from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6;\nconst ll MOD = 1e9+7;\n\nint N;\nll dp[maxN+1];\n\nvoid init(){\n    dp[2] = 1;\n    for(int i = 3; i <= maxN; i++)\n        dp[i] = (i-1) * (dp[i-1] + dp[i-2]) % MOD;\n}\n\nint main(){\n    init();\n    scanf(\"%d\", &N);\n    printf(\"%lld\\n\", dp[N]);\n}\n"
  },
  "1722": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Fibonacci Numbers.cpp",
    "summary": "Fibonacci Numbers from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nll N, x[2][2], y[2][2];\n\nvoid mult(ll A[2][2], ll B[2][2]){\n    ll C[2][2];\n    memset(C, 0, sizeof(C));\n    for(int i = 0; i < 2; i++){\n        for(int j = 0; j < 2; j++){\n            for(int k = 0; k < 2; k++){\n                C[i][j] += A[i][k] * B[k][j];\n                C[i][j] %= MOD;\n            }\n        }\n    }\n    for(int i = 0; i < 2; i++)\n        for(int j = 0; j < 2; j++)\n            A[i][j] = C[i][j];\n}\n\nint main(){\n    x[0][1] = x[1][0] = x[1][1] = y[0][0] = y[1][1] = 1;\n\n    scanf(\"%lld\", &N);\n    while(N){\n        if(N&1)\n            mult(y, x);\n        mult(x, x);\n        N >>= 1;\n    }\n\n    printf(\"%lld\\n\", y[0][1]);\n}\n"
  },
  "1723": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Graph Paths I.cpp",
    "summary": "Graph Paths I from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 100;\nconst ll MOD = 1e9+7;\n\nint N, M, K, a, b;\nll X[maxN][maxN], Y[maxN][maxN];\n\nvoid mult(ll A[maxN][maxN], ll B[maxN][maxN]){\n    ll C[N][N];\n    memset(C, 0, sizeof(C));\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < N; j++){\n            for(int k = 0; k < N; k++){\n                C[i][j] += A[i][k] * B[k][j];\n                C[i][j] %= MOD;\n            }\n        }\n    }\n    for(int i = 0; i < N; i++)\n        for(int j = 0; j < N; j++)\n            A[i][j] = C[i][j];\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        X[a-1][b-1]++;\n    }\n    for(int i = 0; i < N; i++)\n        Y[i][i] = 1;\n\n    while(K){\n        if(K&1)\n            mult(Y, X);\n        mult(X, X);\n        K >>= 1;\n    }\n\n    printf(\"%lld\\n\", Y[0][N-1]);\n}\n"
  },
  "1724": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Graph Paths II.cpp",
    "summary": "Graph Paths II from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef unsigned long long ull;\nconst int maxN = 100;\nconst ull INF = 1e19;\n\nint N, M, K, a, b;\null c, X[maxN][maxN], Y[maxN][maxN];\n\nvoid combine(ull A[maxN][maxN], ull B[maxN][maxN]){\n    ull C[maxN][maxN];\n    for(int i = 0; i < N; i++)\n        for(int j = 0; j < N; j++)\n            C[i][j] = INF;\n\n    for(int i = 0; i < N; i++)\n        for(int j = 0; j < N; j++)\n            for(int k = 0; k < N; k++)\n                if(A[i][k] != INF && B[k][j] != INF)\n                    C[i][j] = min(C[i][j], A[i][k] + B[k][j]);\n\n    for(int i = 0; i < N; i++)\n        for(int j = 0; j < N; j++)\n            A[i][j] = C[i][j];\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n\n    for(int i = 0; i < N; i++){\n        for(int j = 0; j < N; j++)\n            X[i][j] = Y[i][j] = INF;\n        Y[i][i] = 0;\n    }\n\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %llu\", &a, &b, &c);\n        X[a-1][b-1] = min(X[a-1][b-1], c);\n    }\n\n    while(K){\n        if(K&1)\n            combine(Y, X);\n        combine(X, X);\n        K >>= 1;\n    }\n\n    if(Y[0][N-1] == INF)    printf(\"-1\\n\");\n    else                    printf(\"%llu\\n\", Y[0][N-1]);\n}\n"
  },
  "1725": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Dice Probability.cpp",
    "summary": "Dice Probability from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 100;\n\nint N, a, b;\ndouble sum, dp[maxN+1][6*maxN+1];\n\nint main(){\n    scanf(\"%d %d %d\", &N, &a, &b);\n    dp[0][0] = 1;\n    for(int i = 1; i <= N; i++)\n        for(int j = 1; j <= 6*maxN; j++)\n            for(int k = 1; k <= 6; k++)\n                if(j-k >= 0)\n                    dp[i][j] += dp[i-1][j-k]/6;\n    for(int i = a; i <= b; i++)\n        sum += dp[N][i];\n    printf(\"%.6f\\n\", sum);\n}\n"
  },
  "1726": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Moving Robots.cpp",
    "summary": "Moving Robots from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxK = 101;\nconst int N = 8, SZ = N*N;\n\nint K;\ndouble expected, ans[SZ], dp[maxK][SZ];\n\nint main(){\n    scanf(\"%d\", &K);\n    for(int i = 0; i < SZ; i++)\n        ans[i] = 1.0;\n\n    for(int start = 0; start < SZ; start++){\n        memset(dp, 0, sizeof(dp));\n        dp[0][start] = 1.0;\n\n        for(int k = 0; k < K; k++){\n            for(int u = 0; u < SZ; u++){\n                vector<int> V;\n                if(N <= u)          V.push_back(u-N);\n                if(u < N*(N-1))     V.push_back(u+N);\n                if(u % N != 0)      V.push_back(u-1);\n                if(u % N != N-1)    V.push_back(u+1);\n\n                for(int v : V)\n                    dp[k+1][v] += (dp[k][u] / V.size());\n            }\n        }\n\n        for(int u = 0; u < SZ; u++)\n            ans[u] *= (1 - dp[K][u]);\n    }\n\n    for(int i = 0; i < SZ; i++)\n        expected += ans[i];\n    printf(\"%.6f\\n\", expected);\n}\n"
  },
  "1727": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Candy Lottery.cpp",
    "summary": "Candy Lottery from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint N, K;\ndouble ans, a, b;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 1; i <= K; i++){\n        a = b = 1.0;\n        for(int j = 1; j <= N; j++){\n            a *= (double) i / K;\n            b *= (double) (i-1) / K;\n        }\n        ans += (a-b) * i;\n    }\n    printf(\"%.6f\\n\", ans);\n}\n"
  },
  "1728": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Inversion Probability.cpp",
    "summary": "Inversion Probability from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 101;\n\nint N, r[maxN];\nlong double ans;\n\nint f(int x){\n    return x * (x-1) / 2;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &r[i]);\n        for(int j = 0; j < i; j++){\n            int tot = (r[j] <= r[i]) ? f(r[j]) : (f(r[i]) + (r[j]-r[i]) * r[i]);\n            ans += (long double) tot / (r[i] * r[j]);\n        }\n    }\n    printf(\"%.6Lf\\n\", ans);\n}\n"
  },
  "1729": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Stick Game.cpp",
    "summary": "Stick Game from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6;\nconst int maxK = 100;\n\nint N, K, p[maxK];\nbool dp[maxN+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < K; i++)\n        scanf(\"%d\", &p[i]);\n\n    for(int i = 1; i <= N; i++){\n        for(int j = 0; j < K; j++)\n            if(i-p[j] >= 0 && !dp[i-p[j]])\n                dp[i] = true;\n        printf(\"%c\", (\"LW\")[dp[i]]);\n    }\n}\n"
  },
  "1730": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Nim Game I.cpp",
    "summary": "Nim Game I from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint T, N, x, xum;\n\nint main(){\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        scanf(\"%d\", &N);\n        xum = 0;\n        for(int i = 0; i < N; i++){\n            scanf(\"%d\", &x);\n            xum ^= x;\n        }\n        printf(\"%s\\n\", (xum ? \"first\" : \"second\"));\n    }\n}\n"
  },
  "1731": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Word Combinations.cpp",
    "summary": "Word Combinations from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 5005, K = 26;\nconst ll MOD = 1e9+7;\n\nstruct Node {\n    int next[K];\n    bool leaf = false;\n    Node(){ fill(next, next+K, -1); }\n};\n\nint N, M;\nll dp[maxN];\nchar S[maxN], word[maxN];\nvector<Node> trie(1);\n\nvoid add_word(){\n    scanf(\" %s\", word);\n    int v = 0;\n    M = (int) strlen(word);\n    for(int i = 0; i < M; i++){\n        int c = (int) (word[i] - 'a');\n        if(trie[v].next[c] == -1){\n            trie[v].next[c] = trie.size();\n            trie.emplace_back();\n        }\n        v = trie[v].next[c];\n    }\n    trie[v].leaf = true;\n}\n\nint main(){\n    scanf(\" %s %d\", S, &N);\n    for(int i = 0; i < N; i++)\n        add_word();\n\n    M = (int) strlen(S);\n    dp[M] = 1;\n    for(int i = M-1; i >= 0; i--){\n        int v = 0;\n        for(int j = i; j < M; j++){\n            int c = (int) (S[j] - 'a');\n            if(trie[v].next[c] == -1)   break;\n            v = trie[v].next[c];\n\n            if(trie[v].leaf)\n                dp[i] = (dp[i] + dp[j+1]) % MOD;\n        }\n    }\n    printf(\"%lld\\n\", dp[0]);\n}\n"
  },
  "1732": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Finding Borders.cpp",
    "summary": "Finding Borders from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\nconst ll p1 = 31;\nconst ll p2 = 37;\nconst int maxN = 1e6+5;\n\nint N;\nll pow1[maxN], pow2[maxN], ph1, ph2, sh1, sh2;\nchar S[maxN];\n\nint main(){\n    scanf(\"%s\", S);\n    N = (int) strlen(S);\n\n    pow1[0] = pow2[0] = 1;\n    for(int i = 1; i < N; i++){\n        pow1[i] = (pow1[i-1] * p1) % MOD;\n        pow2[i] = (pow2[i-1] * p2) % MOD;\n    }\n\n    for(int i = 0; i < N-1; i++){\n        int l = (S[i] - 'a' + 1);\n        int r = (S[N-i-1] - 'a' + 1);\n\n        ph1 = (ph1 + l * pow1[i]) % MOD;\n        ph2 = (ph2 + l * pow2[i]) % MOD;\n        sh1 = (sh1 * p1 + r) % MOD;\n        sh2 = (sh2 * p2 + r) % MOD;\n\n        if(ph1 == sh1 && ph2 == sh2)\n            printf(\"%d \", i+1);\n    }\n}\n"
  },
  "1733": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Finding Periods.cpp",
    "summary": "Finding Periods from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\nconst ll p1 = 31, p2 = 37;\nconst int maxN = 1e6+5;\n\nint N;\nchar S[maxN];\nll pow1[maxN], pow2[maxN], h1[maxN], h2[maxN];\n\nvoid init(){\n    pow1[0] = pow2[0] = 1;\n    h1[0] = h2[0] = (int) (S[0] - 'a' + 1);\n    for(int i = 1; i < maxN; i++){\n        int c = (int) (S[i] - 'a' + 1);\n        pow1[i] = (pow1[i-1] * p1) % MOD;\n        pow2[i] = (pow2[i-1] * p2) % MOD;\n        h1[i] = (h1[i-1] * p1 + c) % MOD;\n        h2[i] = (h2[i-1] * p2 + c) % MOD;\n    }\n}\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n    init();\n\n    for(int len = 1; len <= N; len++){\n        ll hash1 = h1[len-1], hash2 = h2[len-1];\n        for(int i = 0; i < (N/len)-1; i++){\n            hash1 = (hash1 * pow1[len] + h1[len-1]) % MOD;\n            hash2 = (hash2 * pow2[len] + h2[len-1]) % MOD;\n        }\n        hash1 = (hash1 * pow1[N%len] + h1[N%len-1]) % MOD;\n        hash2 = (hash2 * pow2[N%len] + h2[N%len-1]) % MOD;\n        if(hash1 == h1[N-1] && hash2 == h2[N-1])    printf(\"%d \", len);\n    }\n}\n"
  },
  "1734": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Distinct Values Queries.cpp",
    "summary": "Distinct Values Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef array<int,3> triple;\nconst int maxN = 2e5+1;\n\nint N, Q, a, b, x[maxN], ptr[maxN], ds[maxN], ans[maxN];\ntriple queries[maxN];\nmap<int,int> mp;\nset<int> S;\n\nvoid update(int idx, int val){\n    for(int i = idx; i <= N; i += -i&i)\n        ds[i] += val;\n}\n\nint query(int idx){\n    int sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &x[i]);\n\n    for(int i = N; i > 0; i--){\n        if(mp[x[i]])\n            ptr[i] = mp[x[i]];\n        mp[x[i]] = i;\n    }\n\n    for(int i = 1; i <= N; i++){\n        if(S.count(x[i]) == 0)\n            update(i, 1);\n        S.insert(x[i]);\n    }\n\n    for(int i = 0; i < Q; i++){\n        scanf(\"%d %d\", &a, &b);\n        queries[i] = {a, b, i};\n    }\n    sort(queries, queries+Q);\n\n    int l = 1;\n    for(int q = 0; q < Q; q++){\n        while(l < queries[q][0]){\n            if(ptr[l])\n                update(ptr[l], 1);\n            l++;\n        }\n        ans[queries[q][2]] = query(queries[q][1]) - query(queries[q][0]-1);\n    }\n\n    for(int q = 0; q < Q; q++)\n        printf(\"%d\\n\", ans[q]);\n}\n"
  },
  "1735": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Range Updates and Sums.cpp",
    "summary": "Range Updates and Sums from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\n\nint N, Q, t, a, b, lo[4*maxN], hi[4*maxN];\nll x, del[4*maxN], ass[4*maxN], sum[4*maxN];\n\nint len(int i){\n    return hi[i]-lo[i]+1;\n}\n\nvoid increment(int i, ll v){\n    del[i] += v;\n    sum[i] += len(i) * v;\n}\n\nvoid assign(int i, ll v){\n    ass[i] = v;\n    del[i] = 0;\n    sum[i] = len(i) * v;\n}\n\nvoid push(int i){\n    if(ass[i]){\n        assign(2*i, ass[i]);\n        assign(2*i+1, ass[i]);\n        ass[i] = 0;\n    }\n    if(del[i]){\n        increment(2*i, del[i]);\n        increment(2*i+1, del[i]);\n        del[i] = 0;\n    }\n}\n\nvoid pull(int i){\n    sum[i] = sum[2*i] + sum[2*i+1];\n}\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%lld\", &sum[i]);\n        return;\n    }\n    int m = l+(r-l)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid increment(int i, int l, int r, ll v){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        increment(i, v); return;\n    }\n\n    push(i);\n    increment(2*i, l, r, v);\n    increment(2*i+1, l, r, v);\n    pull(i);\n}\n\nvoid assign(int i, int l, int r, ll v){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        assign(i, v); return;\n    }\n\n    push(i);\n    assign(2*i, l, r, v);\n    assign(2*i+1, l, r, v);\n    pull(i);\n}\n\nll query(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])  return 0;\n    if(l <= lo[i] && hi[i] <= r){\n        return sum[i];\n    }\n\n    push(i);\n    ll lsum = query(2*i, l, r);\n    ll rsum = query(2*i+1, l, r);\n    pull(i);\n\n    return lsum + rsum;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n\n    build(1, 1, N);\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d %d\", &t, &a, &b);\n        if(t == 1){\n            scanf(\"%lld\", &x);\n            increment(1, a, b, x);\n        } else if(t == 2){\n            scanf(\"%lld\", &x);\n            assign(1, a, b, x);\n        } else if(t == 3){\n            printf(\"%lld\\n\", query(1, a, b));\n        }\n    }\n}\n"
  },
  "1736": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Polynomial Queries.cpp",
    "summary": "Polynomial Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int SIZE = 8e5;\n\nint N, Q, t, a, b, lo[SIZE], hi[SIZE];\nll d1[SIZE], d2[SIZE], s1[SIZE], s2[SIZE];\n\nint len(int i){\n    return hi[i]-lo[i]+1;\n}\n\nll sigma(int i){\n    return ((ll) hi[i] * (hi[i]+1))/2 - ((ll) lo[i] * (lo[i]-1))/2;\n}\n\nvoid push(int i){\n    if(d1[i]){\n        d1[2*i] += d1[i];\n        d1[2*i+1] += d1[i];\n        d1[i] = 0;\n    }\n    if(d2[i]){\n        d2[2*i] += d2[i];\n        d2[2*i+1] += d2[i];\n        d2[i] = 0;\n    }\n}\n\nvoid pull(int i){\n    ll l1 = s1[2*i] + (d1[2*i] * len(2*i));\n    ll r1 = s1[2*i+1] + (d1[2*i+1] * len(2*i+1));\n    s1[i] = l1 + r1;\n    ll l2 = s2[2*i] + (d2[2*i] * sigma(2*i));\n    ll r2 = s2[2*i+1] + (d2[2*i+1] * sigma(2*i+1));\n    s2[i] = l2 + r2;\n}\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%lld\", &s1[i]);\n        return;\n    }\n    int m = l+(r-l)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid increment(int type, int i, int l, int r, ll v){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        if(type == 1)   d1[i] += v;\n        if(type == 2)   d2[i] += v;\n        return;\n    }\n\n    push(i);\n    increment(type, 2*i, l, r, v);\n    increment(type, 2*i+1, l, r, v);\n    pull(i);\n}\n\nll sum(int type, int i, int l, int r){\n    if(l > hi[i] || r < lo[i])  return 0;\n    if(l <= lo[i] && hi[i] <= r){\n        if(type == 1)   return s1[i] + (d1[i] * len(i));\n        if(type == 2)   return s2[i] + (d2[i] * sigma(i));\n        return 0;\n    }\n\n    push(i);\n    ll lsum = sum(type, 2*i, l, r);\n    ll rsum = sum(type, 2*i+1, l, r);\n    pull(i);\n\n    return lsum + rsum;\n}\n\nvoid update(int l, int r){\n    increment(1, 1, l, r, -l+1);\n    increment(2, 1, l, r, 1);\n}\n\nll query(int l, int r){\n    return sum(1, 1, l, r) + sum(2, 1, l, r);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n\n    build(1, 1, N);\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d %d\", &t, &a, &b);\n        if(t == 1)      update(a, b);\n        else if(t == 2) printf(\"%lld\\n\", query(a, b));\n    }\n}\n"
  },
  "1737": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Range Queries and Copies.cpp",
    "summary": "Range Queries and Copies from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nstruct Node {\n    Node *l, *r;\n    int lo, hi;\n    ll sum;\n    Node(int low, int high, int val) : l(nullptr), r(nullptr), lo(low), hi(high), sum(val) {}\n    Node(Node *left, Node *right) : l(left), r(right), sum(0) {\n        if(left){\n            sum += left->sum;\n            lo = left->lo;\n        }\n        if(right){\n            sum += right->sum;\n            hi = right->hi;\n        }\n    }\n};\n\nint N, Q, type, k, a, b, x, cnt, t[maxN];\nNode* seg[maxN];\n\nNode* build(int l, int r){\n    if(l == r)  return new Node(l, r, t[l]);\n    int m = (l+r)/2;\n    return new Node(build(l, m), build(m+1, r));\n}\n\nNode* update(Node* node, int idx, int val){\n    if(node->lo == node->hi)    return new Node(idx, idx, val);\n    int m = (node->lo+node->hi)/2;\n    if(idx <= m)    return new Node(update(node->l, idx, val), node->r);\n    else            return new Node(node->l, update(node->r, idx, val));\n}\n\nll query(Node* node, int l, int r){\n    if(l > node->hi || r < node->lo)    return 0;\n    if(l <= node->lo && node->hi <= r)  return node->sum;\n    return query(node->l, l, r) + query(node->r, l, r);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &t[i]);\n\n    cnt = 1;\n    seg[cnt++] = build(1, N);\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &type, &k);\n        if(type == 1){\n            scanf(\"%d %d\", &a, &x);\n            seg[k] = update(seg[k], a, x);\n        } else if(type == 2){\n            scanf(\"%d %d\", &a, &b);\n            printf(\"%lld\\n\", query(seg[k], a, b));\n        } else if(type == 3){\n            seg[cnt++] = new Node(seg[k]->l, seg[k]->r);\n        }\n    }\n}\n"
  },
  "1739": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Forest Queries II.cpp",
    "summary": "Forest Queries II from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1000;\n\nint N, Q;\nchar c[maxN+1][maxN+1];\nll ds[maxN+1][maxN+1];\n\nvoid update(int x, int y, ll val){\n    for(int i = x; i <= N; i += -i&i)\n        for(int j = y; j <= N; j += -j&j)\n            ds[i][j] += val;\n}\n\nll query(int x, int y){\n    ll sum = 0;\n    for(int i = x; i > 0; i -= -i&i)\n        for(int j = y; j > 0; j -= -j&j)\n            sum += ds[i][j];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        for(int j = 1; j <= N; j++){\n            scanf(\" %c\", &c[i][j]);\n            if(c[i][j] == '*')\n                update(i, j, 1);\n        }\n    }\n    for(int q = 0, t, x1, y1, x2, y2; q < Q; q++){\n        scanf(\"%d %d %d\", &t, &x1, &y1);\n        if(t == 1){\n            if(c[x1][y1] == '*'){\n                update(x1, y1, -1);\n                c[x1][y1] = '.';\n            } else if(c[x1][y1] == '.'){\n                update(x1, y1, 1);\n                c[x1][y1] = '*';\n            }\n        } else if(t == 2){\n            scanf(\"%d %d\", &x2, &y2);\n            printf(\"%lld\\n\", query(x2, y2)-query(x2,y1-1)-query(x1-1,y2)+query(x1-1,y1-1));\n        }\n    }\n}\n"
  },
  "1740": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Intersection Points.cpp",
    "summary": "Intersection Points from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+1;\nconst int maxX = 1e6+5;\nconst int SIZE = 2*maxX;\n\nstruct Operation {\n    int type, y, a, b;\n};\n\nint N, ds[SIZE];\nvector<Operation> ops;\n\nvoid update(int idx, int val){\n    for(int i = idx; i < SIZE; i += -i&i)\n        ds[i] += val;\n}\n\nint query(int idx){\n    int sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, a, b, c, d; i < N; i++){\n        scanf(\"%d %d %d %d\", &a, &b, &c, &d);\n        if(a == c){\n            // Vertical\n            ops.push_back({2, b, a+maxX, -1});\n            ops.push_back({3, d, a+maxX, -1});\n        } else {\n            // Horizontal\n            ops.push_back({1, b, a+maxX, c+maxX});\n        }\n    }\n    sort(ops.begin(), ops.end(), [](Operation A, Operation B){\n        return A.y < B.y;\n    });\n\n    ll ans = 0;\n    for(Operation O : ops){\n        if(O.type == 1)         ans += query(O.b) - query(O.a-1);\n        else if(O.type == 2)    update(O.a, 1);\n        else if(O.type == 3)    update(O.a, -1);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1741": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Area of Rectangles.cpp",
    "summary": "Area of Rectangles from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef array<int,4> Operation;\nconst int maxN = 1e5;\nconst int SZ = 9e6;\n\nint N, lo[SZ], hi[SZ];\nll area, delta[SZ], score[SZ];\nOperation op[2*maxN];\n\nint len(int i){\n    return hi[i]-lo[i]+1;\n}\n\nvoid pull(int i){\n    if(lo[i] == hi[i])  score[i] = (delta[i] > 0 ? 1 : 0);\n    else                score[i] = (delta[i] > 0 ? len(i) : score[2*i] + score[2*i+1]);\n}\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r)  return;\n    int m = l+(r-l)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n}\n\nvoid increment(int i, int l, int r, ll val){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        delta[i] += val;\n        pull(i);\n        return;\n    }\n    increment(2*i, l, r, val);\n    increment(2*i+1, l, r, val);\n    pull(i);\n}\n\nll query(){\n    return score[1];\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, a, b, c, d; i < N; i++){\n        scanf(\"%d %d %d %d\", &a, &b, &c, &d);\n        op[2*i] = {1, b, a+1, c};\n        op[2*i+1] = {-1, d, a+1, c};\n    }\n    sort(op, op+2*N, [](Operation A, Operation B){\n       return (A[1] == B[1] ? A[0] < B[0] : A[1] < B[1]);\n    });\n\n    build(1, -1e6-5, 1e6+5);\n    int lst = -1e6;\n    for(int i = 0; i < 2*N; i++){\n        int t = op[i][0], y = op[i][1], x1 = op[i][2], x2 = op[i][3];\n        area += (y-lst) * query();\n        increment(1, x1, x2, t);\n        lst = y;\n    }\n\n    printf(\"%lld\\n\", area);\n}\n"
  },
  "1743": {
    "difficulty": "Medium",
    "summary": "Reorder uppercase letters so no two adjacent characters are equal, or print -1 if it cannot be done.",
    "crux": "At every position choose a character that leaves the remaining multiset feasible; the largest remaining count must stay within half of the remaining length.",
    "explanation": [
      "A character appearing more than ceil(n/2) times makes the task impossible. During construction, each tentative choice must preserve that condition for the suffix.",
      "Trying letters in order after temporarily removing one gives a simple greedy implementation. The alphabet is fixed at 26, so the feasibility check is cheap."
    ],
    "timeComplexity": "O(26^2 n).",
    "memoryComplexity": "O(1) besides the output string.",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nbool feasible(const array<int, 26>& cnt, int previous) {\n    int total = 0, largest = 0;\n    for (int x : cnt) {\n        total += x;\n        largest = max(largest, x);\n    }\n    if (total == 0) return true;\n    if (previous != -1 && cnt[previous] > (total + 1) / 2) return false;\n    return largest <= (total + 1) / 2;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string s;\n    cin >> s;\n\n    array<int, 26> cnt{};\n    for (char c : s) ++cnt[c - 'A'];\n\n    string ans;\n    int last = -1;\n    for (int pos = 0; pos < (int)s.size(); ++pos) {\n        bool placed = false;\n        for (int c = 0; c < 26; ++c) {\n            if (cnt[c] == 0 || c == last) continue;\n            --cnt[c];\n            if (feasible(cnt, c)) {\n                ans.push_back(char('A' + c));\n                last = c;\n                placed = true;\n                break;\n            }\n            ++cnt[c];\n        }\n        if (!placed) {\n            cout << -1 << '\\n';\n            return 0;\n        }\n    }\n\n    cout << ans << '\\n';\n    return 0;\n}"
  },
  "1744": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Rectangle Cutting.cpp",
    "summary": "Rectangle Cutting from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int INF = 0x3f3f3f3f;\n\nint A, B, dp[501][501];\n\nint solve(int a, int b){\n    if(a > b)   swap(a, b);\n    if(dp[a][b] != INF)     return dp[a][b];\n    if(a == b)              return dp[a][b] = 0;\n    if(a == 1 || b == 1)    return dp[a][b] = (a == 1 ? b-1 : a-1);\n    for(int i = 1; i < a; i++)\n        dp[a][b] = min(dp[a][b], solve(i, b) + solve(a-i, b) + 1);\n    for(int i = 1; i < b; i++)\n        dp[a][b] = min(dp[a][b], solve(a, i) + solve(a, b-i) + 1);\n    return dp[a][b];\n}\n\nint main(){\n    memset(dp, 0x3f, sizeof(dp));\n    scanf(\"%d %d\", &A, &B);\n    printf(\"%d\\n\", solve(A, B));\n}\n"
  },
  "1745": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Money Sums.cpp",
    "summary": "Money Sums from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxX = 1e5;\n\nint N, x, cnt, largest;\nbool dp[maxX+1];\n\nint main(){\n    scanf(\"%d\", &N);\n\n    dp[0] = true;\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &x);\n        for(int j = maxX-x; j >= 0; j--)\n            if(dp[j])\n                dp[j+x] = true;\n    }\n\n    for(int i = 1; i <= maxX; i++){\n        if(dp[i]){\n            largest = i;\n            cnt++;\n        }\n    }\n\n    printf(\"%d\\n\", cnt++);\n    for(int i = 1; i <= maxX; i++)\n        if(dp[i])\n            printf(\"%d%c\", i, (\" \\n\")[i==largest]);\n}\n"
  },
  "1746": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Array Description.cpp",
    "summary": "Array Description from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5;\nconst int maxM = 100;\nconst ll MOD = 1e9+7;\n\nint N, M, x[maxN+1];\nll ans, dp[maxN+1][maxM+1];\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &x[i]);\n\n    if(x[1])\n        dp[1][x[1]] = 1;\n    else\n        for(int i = 1; i <= M; i++)\n            dp[1][i] = 1;\n\n    for(int i = 2; i <= N; i++){\n        for(int j = 1; j <= M; j++){\n            dp[i][j] = dp[i-1][j];\n            if(j != 1)  dp[i][j] += dp[i-1][j-1];\n            if(j != M)  dp[i][j] += dp[i-1][j+1];\n            dp[i][j] %= MOD;\n        }\n\n        if(x[i])\n            for(int j = 0; j <= M; j++)\n                if(j != x[i])\n                    dp[i][j] = 0;\n    }\n\n    for(int i= 1; i <= M; i++)\n        ans = (ans + dp[N][i]) % MOD;\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1747": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Pyramid Array.cpp",
    "summary": "Pyramid Array from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+1;\n\nint N, ds[maxN];\npii X[maxN];\n\nvoid update(int idx){\n    for(int i = idx; i <= N; i += -i&i) ds[i]++;\n}\n\nint query(int idx){\n    int cnt = 0;\n    for(int i = idx; i; i -= -i&i)\n        cnt += ds[i];\n    return cnt;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        X[i] = {x, i+1};\n    }\n    sort(X, X+N, [](pii a, pii b){\n        return a.first > b.first;\n    });\n\n    long long ans = 0;\n    for(int k = 0; k < N; k++){\n        int idx = X[k].second;\n        int l = query(idx);\n        ans += min(l, k-l);\n        update(idx);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1748": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Increasing Subsequence II.cpp",
    "summary": "Increasing Subsequence II from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+5;\nconst ll MOD = 1e9+7;\n\nint N;\nll ans, ds[maxN];\nstruct Operation { int x, idx; } ops[maxN];\n\nvoid update(int idx, ll val){\n    for(int i = idx; i < maxN; i += -i&i)\n        ds[i] = (ds[i] + val) % MOD;\n}\n\nll query(int idx){\n    ll sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum = (sum + ds[i]) % MOD;\n    return sum;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        ops[i] = {x, i+1};\n    }\n    sort(ops, ops+N, [](Operation A, Operation B){\n        return A.x == B.x ? B.idx < A.idx : A.x < B.x;\n    });\n\n    for(int i = 0; i < N; i++){\n        int idx = ops[i].idx;\n        ll amnt = query(idx)+1;\n        ans = (ans + amnt) % MOD;\n        update(idx, amnt);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "1749": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/List Removals.cpp",
    "summary": "List Removals from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\n\nusing namespace std;\nusing namespace __gnu_pbds;\nconst int maxN = 2e5;\n\nint N, p, x[maxN+1];\ntree<int, null_type, less<int>, rb_tree_tag,\ntree_order_statistics_node_update> T;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &x[i]);\n        T.insert(i);\n    }\n\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &p);\n        printf(\"%d%c\", x[*T.find_by_order(p-1)], (\" \\n\")[i==N-1]);\n        T.erase(T.find_by_order(p-1));\n    }\n}\n"
  },
  "1750": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Planets Queries I.cpp",
    "summary": "Planets Queries I from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\nconst int logK = 31;\n\nint N, Q, x, k, p[maxN][logK];\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &p[i][0]);\n    for(int j = 1; j < logK; j++)\n        for(int i = 1; i <= N; i++)\n            p[i][j] = p[p[i][j-1]][j-1];\n\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &x, &k);\n        for(int i = 0; i < logK; i++)\n            if(k&(1<<i))\n                x = p[x][i];\n        printf(\"%d\\n\", x);\n    }\n}\n"
  },
  "1751": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Graph Algorithms/Planets Cycles.cpp",
    "summary": "Planets Cycles from the official CSES Graph Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Graph Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nbool vis[maxN];\nint N, t[maxN], in[maxN], ans[maxN];\nvector<int> G[maxN];\nqueue<int> Q;\n\nvoid dfs1(int u){\n    for(int v : G[u]){\n        if(!vis[v]){\n            ans[v] = ans[u]+1;\n            vis[v] = true;\n            dfs1(v);\n        }\n    }\n}\n\nvoid dfs2(int u, int d = 1){\n    vis[u] = true;\n    int v = t[u];\n    if(vis[v]){\n        ans[u] = d;\n    } else {\n        dfs2(v, d+1);\n        ans[u] = ans[v];\n    }\n    dfs1(u);\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &t[i]);\n        G[t[i]].push_back(i);\n        in[t[i]]++;\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(in[i] == 0)\n            Q.push(i);\n\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        int v = t[u];\n        in[v]--;\n        if(in[v] == 0)\n            Q.push(v);\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(in[i] && !vis[i])\n            dfs2(i);\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==N]);\n}\n"
  },
  "1752": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Creating Offices.cpp",
    "summary": "Creating Offices from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1, logN = 20;\nconst int INF = 0x3f3f3f3f;\n\nint N, D, ct[maxN], sz[maxN], best[maxN];\nint timer, p[maxN][logN], d[maxN], in[maxN], out[maxN];\nbool vis[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u = 1, int par = 1){\n    in[u] = ++timer;\n    d[u] = d[par]+1;\n    p[u][0] = par;\n    for(int i = 1; i < logN; i++)\n        p[u][i] = p[p[u][i-1]][i-1];\n    for(int v : G[u])\n        if(v != par)\n            dfs(v, u);\n    out[u] = ++timer;\n}\n\nbool ancestor(int u, int v){\n    return in[u] <= in[v] && out[u] >= out[v];\n}\n\nint lca(int u, int v){\n    if(ancestor(u, v))  return u;\n    if(ancestor(v, u))  return v;\n    for(int i = logN-1; i >= 0; i--)\n        if(!ancestor(p[u][i], v))\n            u = p[u][i];\n    return p[u][0];\n}\n\nint dist(int u, int v){\n    return d[u] + d[v] - 2*d[lca(u, v)];\n}\n\nint find_size(int u, int p = -1){\n    if(vis[u])  return 0;\n\n    sz[u] = 1;\n    for(int v : G[u])\n        if(v != p)\n            sz[u] += find_size(v, u);\n\n    return sz[u];\n}\n\nint find_centroid(int u, int p, int n){\n    for(int v : G[u])\n        if(v != p)\n            if(!vis[v] && sz[v] > n/2)\n                return find_centroid(v, u, n);\n\n    return u;\n}\n\nvoid build_centroid_tree(int u = 1, int p = -1){\n    find_size(u);\n\n    int c = find_centroid(u, -1, sz[u]);\n    vis[c] = true;\n    ct[c] = p;\n\n    for(int v : G[c])\n        if(!vis[v])\n            build_centroid_tree(v, c);\n}\n\nvoid update(int u){\n    best[u] = 0;\n    int v = u;\n    while(ct[v] != -1){\n        v = ct[v];\n        best[v] = min(best[v], dist(u, v));\n    }\n}\n\nint query(int u){\n    int ans = best[u];\n    int v = u;\n    while(ct[v] != -1){\n        v = ct[v];\n        ans = min(ans, best[v] + dist(u, v));\n    }\n    return ans;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &D);\n    for(int i = 0, a, b; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n    build_centroid_tree();\n    fill(best+1, best+N+1, INF);\n\n    vector<int> order(N);\n    for(int i = 0; i < N; i++)\n        order[i] = i+1;\n    sort(order.begin(), order.end(), [](int a, int b){\n        return d[a] == d[b] ? a < b : d[a] > d[b];\n    });\n\n    vector<int> ans;\n    for(int u : order){\n        int dist_to_office = query(u);\n        if(dist_to_office >= D){\n            ans.push_back(u);\n            update(u);\n        }\n    }\n\n    sort(ans.begin(), ans.end());\n    int K = (int) ans.size();\n    printf(\"%d\\n\", K);\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "1753": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/String Matching.cpp",
    "summary": "String Matching from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6+5, numP = 3;\nconst ll MOD = 1e9+7;\nconst ll prime[numP] = {31, 37, 43};\n\nint N, M, cnt;\nll sh[numP], th[numP], pw[numP][maxN];\nchar S[maxN], T[maxN];\n\nbool hashes_equal(){\n    for(int p = 0; p < numP; p++)\n        if(sh[p] != th[p])\n            return false;\n    return true;\n}\n\nint main(){\n    scanf(\"%s %s\", S, T);\n    N = (int) strlen(S); M = (int) strlen(T);\n\n    if(M > N){\n        printf(\"0\\n\");\n        return 0;\n    }\n\n    for(int p = 0; p < numP; p++){\n        pw[p][0] = 1;\n        for(int i = 1; i < maxN; i++)\n            pw[p][i] = (pw[p][i-1] * prime[p]) % MOD;\n    }\n\n    for(int i = 0; i < M; i++){\n        for(int p = 0; p < numP; p++){\n            sh[p] = (sh[p] + (S[i] - 'a' + 1) * pw[p][M-i-1]) % MOD;\n            th[p] = (th[p] + (T[i] - 'a' + 1) * pw[p][M-i-1]) % MOD;\n        }\n    }\n\n    if(hashes_equal())  cnt++;\n    for(int i = M; i < N; i++){\n        for(int p = 0; p < numP; p++){\n            sh[p] = (sh[p] * prime[p] - (S[i-M] - 'a' + 1) * pw[p][M]) % MOD;\n            sh[p] = (sh[p] + (S[i] - 'a' + 1) + MOD) % MOD;\n        }\n        if(hashes_equal())  cnt++;\n    }\n    printf(\"%d\\n\", cnt);\n}\n"
  },
  "1754": {
    "difficulty": "Easy",
    "summary": "Given two coin piles, decide if both can be emptied using moves that remove 2 from one pile and 1 from the other.",
    "crux": "The total must be divisible by 3, and the larger pile cannot exceed twice the smaller pile.",
    "explanation": [
      "Every move removes exactly three coins, so divisibility by 3 is necessary. Also, the larger pile can shrink at most twice as fast as the smaller one.",
      "Those conditions are sufficient: the required counts of the two move types become nonnegative integers."
    ],
    "timeComplexity": "O(1) per test.",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int t;\n    cin >> t;\n    while (t--) {\n        long long a, b;\n        cin >> a >> b;\n        if ((a + b) % 3 == 0 && max(a, b) <= 2 * min(a, b)) {\n            cout << \"YES\\n\";\n        } else {\n            cout << \"NO\\n\";\n        }\n    }\n    return 0;\n}"
  },
  "1755": {
    "difficulty": "Easy",
    "summary": "Rearrange a string into a palindrome if possible.",
    "crux": "A palindrome can have at most one character with odd frequency.",
    "explanation": [
      "Build the left half using floor(count/2) copies of every character. If one odd-count character exists, put it in the middle.",
      "The right half is the reverse of the left half, which guarantees symmetry."
    ],
    "timeComplexity": "O(n + alphabet).",
    "memoryComplexity": "O(alphabet).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string s;\n    cin >> s;\n\n    vector<int> cnt(26);\n    for (char c : s) cnt[c - 'A']++;\n\n    int odd = 0, mid = -1;\n    for (int i = 0; i < 26; ++i) {\n        if (cnt[i] % 2) {\n            ++odd;\n            mid = i;\n        }\n    }\n\n    if (odd > 1) {\n        cout << \"NO SOLUTION\\n\";\n        return 0;\n    }\n\n    string left;\n    for (int i = 0; i < 26; ++i) {\n        left.append(cnt[i] / 2, char('A' + i));\n    }\n\n    string right = left;\n    reverse(right.begin(), right.end());\n\n    cout << left;\n    if (mid != -1) cout << char('A' + mid);\n    cout << right << '\\n';\n    return 0;\n}"
  },
  "1756": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Acyclic Graph Edges.cpp",
    "summary": "Acyclic Graph Edges from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nint N, M, a, b;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        printf(\"%d %d\\n\", min(a, b), max(a, b));\n    }\n}\n"
  },
  "1757": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Course Schedule II.cpp",
    "summary": "Course Schedule II from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, M, a, b, idx, in[maxN], ans[maxN];\nvector<int> G[maxN];\npriority_queue<int> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[b].push_back(a);\n        in[a]++;\n    }\n\n    for(int i = 1; i <= N; i++)\n        if(in[i] == 0)\n            Q.push(i);\n\n    idx = N;\n    while(!Q.empty()){\n        int u = Q.top(); Q.pop();\n        ans[idx--] = u;\n        for(int v : G[u]){\n            in[v]--;\n            if(in[v] == 0)\n                Q.push(v);\n        }\n    }\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==N]);\n}\n"
  },
  "2064": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Bracket Sequences I.cpp",
    "summary": "Bracket Sequences I from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nll N, numerator, denominator;\n\nll fastpow(ll a, ll b){\n    ll res = 1;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nll inverse(ll a){\n    return fastpow(a, MOD-2);\n}\n\nint main(){\n    scanf(\"%lld\", &N);\n    if(N&1) printf(\"0\\n\");\n    else {\n        numerator = 1;\n        for(int i = 1; i <= N; i++)\n            numerator = (numerator * i) % MOD;\n\n        denominator = 1;\n        for(int i = 1; i <= N/2; i++)\n            denominator = (denominator * i) % MOD;\n        denominator = (denominator * denominator) % MOD;\n        denominator = (denominator * (N/2+1)) % MOD;\n\n        printf(\"%lld\\n\", (numerator*inverse(denominator))%MOD);\n    }\n}\n"
  },
  "2072": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Cut and Paste.cpp",
    "summary": "Cut and Paste from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nmt19937 rng(chrono::steady_clock::now().time_since_epoch().count());\nuniform_int_distribution<int> dist(1, (int) 2e9);\n\nstruct Node {\n    char ch;\n    int prior, sz;\n    Node *l, *r;\n\n    Node(){}\n    Node(char c, int p){\n        prior = p;\n        ch = c;\n        sz = 1;\n        l = r = nullptr;\n    }\n};\n\nint N, M, a, b;\nchar S[maxN];\nNode *root;\n\nint sz(Node *t){ return t ? t->sz : 0; }\n\nvoid pull(Node *t){\n    if(!t)  return;\n    t->sz = sz(t->l) + sz(t->r) + 1;\n}\n\nvoid push(Node *t){\n    if(!t)  return;\n}\n\nNode* merge(Node *x, Node *y){\n    if(!x || !y)    return x ? x : y;\n\n    push(x); push(y);\n    if(x->prior < y->prior){\n        x->r = merge(x->r, y);\n        pull(x);\n        return x;\n    } else {\n        y->l = merge(x, y->l);\n        pull(y);\n        return y;\n    }\n}\n\npair<Node*,Node*> split(Node *x, int k){\n    if(!x)  return {nullptr, nullptr};\n\n    pair<Node*,Node*> y = {nullptr, nullptr};\n    push(x);\n    if(k <= sz(x->l)){\n        y = split(x->l, k);\n        x->l = y.second;\n        pull(x);\n        y.second = x;\n    } else {\n        y = split(x->r, k-sz(x->l)-1);\n        x->r = y.first;\n        pull(x);\n        y.first = x;\n    }\n    return y;\n}\n\nvoid heapify(Node *t){\n    if(!t)  return;\n\n    Node *mx = t;\n    if(t->l && t->l->prior > mx->prior) mx = t->l;\n    if(t->r && t->r->prior > mx->prior) mx = t->r;\n    if(mx != t){\n        swap(t->prior, mx->prior);\n        heapify(mx);\n    }\n}\n\nNode* build(int x, int k){\n    if(k == 0)  return nullptr;\n\n    int mid = k/2;\n    Node *t = new Node(S[x+mid], dist(rng));\n    t->l = build(x, mid);\n    t->r = build(x+mid+1, k-mid-1);\n    heapify(t);\n    pull(t);\n    return t;\n}\n\nvoid cut(int x, int k){\n    pair<Node*,Node*> y, z;\n    y = split(root, x-1);\n    z = split(y.second, k);\n    y.second = merge(z.second, z.first);\n    root = merge(y.first, y.second);\n}\n\nvoid print(Node *t){\n    if(!t)  return;\n    push(t);\n    print(t->l);\n    printf(\"%c\", t->ch);\n    print(t->r);\n}\n\nint main(){\n    scanf(\"%d %d %s\", &N, &M, S);\n    root = build(0, N);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        int len = (b-a+1);\n        cut(a, len);\n    }\n    print(root);\n}\n"
  },
  "2073": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Substring Reversals.cpp",
    "summary": "Substring Reversals from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nmt19937 rng(chrono::steady_clock::now().time_since_epoch().count());\nuniform_int_distribution<int> dist(1, (int) 2e9);\n\nstruct Node {\n    bool rev;\n    char ch;\n    int prior, sz;\n    Node *l, *r;\n\n    Node(){}\n    Node(char c, int p){\n        prior = p;\n        ch = c;\n        sz = 1;\n        l = r = nullptr;\n    }\n};\n\nint N, M, a, b;\nchar S[maxN];\nNode *root;\n\nint sz(Node *t){ return t ? t->sz : 0; }\n\nvoid flip(Node *t){\n    if(!t)  return;\n    t->rev ^= true;\n}\n\nvoid pull(Node *t){\n    if(!t)  return;\n    t->sz = sz(t->l) + sz(t->r) + 1;\n}\n\nvoid push(Node *t){\n    if(!t)  return;\n    if(t->rev){\n        swap(t->l, t->r);\n        flip(t->l); flip(t->r);\n        t->rev = false;\n    }\n}\n\nNode* merge(Node *x, Node *y){\n    if(!x || !y)    return x ? x : y;\n\n    push(x); push(y);\n    if(x->prior < y->prior){\n        x->r = merge(x->r, y);\n        pull(x);\n        return x;\n    } else {\n        y->l = merge(x, y->l);\n        pull(y);\n        return y;\n    }\n}\n\npair<Node*,Node*> split(Node *x, int k){\n    if(!x)  return {nullptr, nullptr};\n\n    pair<Node*,Node*> y = {nullptr, nullptr};\n    push(x);\n    if(k <= sz(x->l)){\n        y = split(x->l, k);\n        x->l = y.second;\n        pull(x);\n        y.second = x;\n    } else {\n        y = split(x->r, k-sz(x->l)-1);\n        x->r = y.first;\n        pull(x);\n        y.first = x;\n    }\n    return y;\n}\n\nvoid heapify(Node *t){\n    if(!t)  return;\n\n    Node *mx = t;\n    if(t->l && t->l->prior > mx->prior) mx = t->l;\n    if(t->r && t->r->prior > mx->prior) mx = t->r;\n    if(mx != t){\n        swap(t->prior, mx->prior);\n        heapify(mx);\n    }\n}\n\nNode* build(int x, int k){\n    if(k == 0)  return nullptr;\n\n    int mid = k/2;\n    Node *t = new Node(S[x+mid], dist(rng));\n    t->l = build(x, mid);\n    t->r = build(x+mid+1, k-mid-1);\n    heapify(t);\n    pull(t);\n    return t;\n}\n\nvoid reverse(int x, int k){\n    pair<Node*,Node*> y, z;\n    y = split(root, x-1);\n    z = split(y.second, k);\n    flip(z.first);\n    y.second = merge(z.first, z.second);\n    root = merge(y.first, y.second);\n}\n\nvoid print(Node *t){\n    if(!t)  return;\n    push(t);\n    print(t->l);\n    printf(\"%c\", t->ch);\n    print(t->r);\n}\n\nint main(){\n    scanf(\"%d %d %s\", &N, &M, S);\n    root = build(0, N);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        int len = (b-a+1);\n        reverse(a, len);\n    }\n    print(root);\n}\n"
  },
  "2074": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Reversals and Sums.cpp",
    "summary": "Reversals and Sums from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nmt19937 rng(chrono::steady_clock::now().time_since_epoch().count());\nuniform_int_distribution<int> dist(1, (int) 2e9);\n\nstruct Node {\n    bool rev;\n    int prior, sz;\n    ll val, sum;\n    Node *l, *r;\n\n    Node(){}\n    Node(ll v, int p){\n        prior = p;\n        sum = val = v;\n        sz = 1;\n        l = r = nullptr;\n    }\n};\n\nint N, M, type, a, b;\nll val[maxN];\nNode *root;\n\nint sz(Node *t){ return t ? t->sz : 0; }\nll sum(Node *t){ return t ? t->sum : 0; }\n\nvoid flip(Node *t){\n    if(!t)  return;\n    t->rev ^= true;\n}\n\nvoid pull(Node *t){\n    if(!t)  return;\n    t->sz = sz(t->l) + sz(t->r) + 1;\n    t->sum = sum(t->l) + sum(t->r) + t->val;\n}\n\nvoid push(Node *t){\n    if(!t)  return;\n    if(t->rev){\n        swap(t->l, t->r);\n        flip(t->l); flip(t->r);\n        t->rev = false;\n    }\n}\n\nNode* merge(Node *x, Node *y){\n    if(!x || !y)    return x ? x : y;\n\n    push(x); push(y);\n    if(x->prior < y->prior){\n        x->r = merge(x->r, y);\n        pull(x);\n        return x;\n    } else {\n        y->l = merge(x, y->l);\n        pull(y);\n        return y;\n    }\n}\n\npair<Node*,Node*> split(Node *x, int k){\n    if(!x)  return {nullptr, nullptr};\n\n    pair<Node*,Node*> y = {nullptr, nullptr};\n    push(x);\n    if(k <= sz(x->l)){\n        y = split(x->l, k);\n        x->l = y.second;\n        pull(x);\n        y.second = x;\n    } else {\n        y = split(x->r, k-sz(x->l)-1);\n        x->r = y.first;\n        pull(x);\n        y.first = x;\n    }\n    return y;\n}\n\nvoid heapify(Node *t){\n    if(!t)  return;\n\n    Node *mx = t;\n    if(t->l && t->l->prior > mx->prior) mx = t->l;\n    if(t->r && t->r->prior > mx->prior) mx = t->r;\n    if(mx != t){\n        swap(t->prior, mx->prior);\n        heapify(mx);\n    }\n}\n\nNode* build(int x, int k){\n    if(k == 0)  return nullptr;\n\n    int mid = k/2;\n    Node *t = new Node(val[x+mid], dist(rng));\n    t->l = build(x, mid);\n    t->r = build(x+mid+1, k-mid-1);\n    heapify(t);\n    pull(t);\n    return t;\n}\n\nvoid reverse(int x, int k){\n    pair<Node*,Node*> y, z;\n    y = split(root, x-1);\n    z = split(y.second, k);\n    flip(z.first);\n    y.second = merge(z.first, z.second);\n    root = merge(y.first, y.second);\n}\n\nll getSum(int x, int k){\n    pair<Node*,Node*> y, z;\n    y = split(root, x-1);\n    z = split(y.second, k);\n    ll ans = sum(z.first);\n    y.second = merge(z.first, z.second);\n    root = merge(y.first, y.second);\n    return ans;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < N; i++)\n        scanf(\"%lld\", &val[i]);\n    root = build(0, N);\n\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d %d\", &type, &a, &b);\n        int len = (b-a+1);\n        if(type == 1)\n            reverse(a, len);\n        else if(type == 2)\n            printf(\"%lld\\n\", getSum(a, len));\n    }\n}\n"
  },
  "2075": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Reversal Sorting.cpp",
    "summary": "Reversal Sorting from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nmt19937 rng(chrono::steady_clock::now().time_since_epoch().count());\nuniform_int_distribution<int> dist(1, (int) 2e9);\n\nstruct Node {\n    bool rev;\n    int value, prior, sz;\n    Node *p, *l, *r;\n\n    Node(){}\n    Node(int val, int pri){\n        prior = pri;\n        value = val;\n        sz = 1;\n        p = l = r = nullptr;\n    }\n};\n\nint N, X[maxN];\nNode *root, *ndptr[maxN];\n\nint sz(Node *t){    return t ? t->sz : 0;       }\nint val(Node *t){   return t ? t->value : -1;   }\n\nvoid flip(Node *t){\n    if(!t)    return;\n    t->rev ^= true;\n}\n\nvoid pull(Node *t){\n    if(!t)    return;\n    if(t->l)    t->l->p = t;\n    if(t->r)    t->r->p = t;\n    t->sz = sz(t->l) + sz(t->r) + 1;\n}\n\nvoid push(Node *t){\n    if(!t)    return;\n    if(t->rev){\n        swap(t->l, t->r);\n        flip(t->l); flip(t->r);\n        t->rev = false;\n    }\n}\n\nNode* merge(Node *x, Node *y){\n    if(!x || !y)    return x ? x : y;\n\n    push(x); push(y);\n    if(x->prior < y->prior){\n        x->r = merge(x->r, y);\n        pull(x);\n        return x;\n    } else {\n        y->l = merge(x, y->l);\n        pull(y);\n        return y;\n    }\n}\n\npair<Node*,Node*> split(Node *x, int k){\n    if(!x)    return {nullptr, nullptr};\n\n    pair<Node*,Node*> y = {nullptr, nullptr};\n    push(x);\n    if(k <= sz(x->l)){\n        y = split(x->l, k);\n        x->l = y.second;\n        pull(x);\n        y.second = x;\n    } else {\n        y = split(x->r, k-sz(x->l)-1);\n        x->r = y.first;\n        pull(x);\n        y.first = x;\n    }\n    return y;\n}\n\nvoid heapify(Node *t){\n    if(!t)    return;\n\n    Node *mx = t;\n    if(t->l && t->l->prior > mx->prior)    mx = t->l;\n    if(t->r && t->r->prior > mx->prior)    mx = t->r;\n    if(mx != t){\n        swap(t->prior, mx->prior);\n        heapify(mx);\n    }\n}\n\nNode* build(int x, int k){\n    if(k == 0)    return nullptr;\n\n    int mid = k/2;\n    Node *t = new Node(X[x+mid], dist(rng));\n    ndptr[X[x+mid]] = t;\n    t->l = build(x, mid);\n    t->r = build(x+mid+1, k-mid-1);\n    heapify(t);\n    pull(t);\n    return t;\n}\n\nvoid reverse(int x, int k){\n    pair<Node*,Node*> y, z;\n    y = split(root, x-1);\n    z = split(y.second, k);\n    flip(z.first);\n    y.second = merge(z.first, z.second);\n    root = merge(y.first, y.second);\n    root->p = nullptr;\n}\n\nint orderOf(int v){\n    Node* t = ndptr[v];\n\n    vector<Node*> walk;\n    while(t){\n        walk.push_back(t);\n        t = t->p;\n    }\n    reverse(walk.begin(), walk.end());\n    for(Node* nd : walk){\n        push(nd);\n        pull(nd);\n    }\n\n    t = ndptr[v];\n    int idx = sz(t->l);\n    while(t){\n        if(t->p && t == t->p->r)\n            idx += sz(t->p->l) + 1;\n        t = t->p;\n    }\n    return idx;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &X[i]);\n\n    root = build(0, N);\n\n    printf(\"%d\\n\", N);\n    for(int l = 1; l <= N; l++){\n        int r = orderOf(l)+1;\n        reverse(l, r-l+1);\n        printf(\"%d %d\\n\", l, r);\n    }\n}\n"
  },
  "2076": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Necessary Roads.cpp",
    "summary": "Necessary Roads from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 1e5+1;\n\nint N, M, timer, tin[maxN], low[maxN];\nbool vis[maxN];\nvector<int> G[maxN];\nvector<pii> bridges;\n\nvoid dfs(int u = 1, int p = 0){\n    vis[u] = true;\n    tin[u] = low[u] = ++timer;\n    for(int v : G[u]){\n        if(v != p){\n            if(vis[v])  low[u] = min(low[u], tin[v]);\n            else {\n                dfs(v, u);\n                low[u] = min(low[u], low[v]);\n                if(low[v] > tin[u])\n                    bridges.push_back({u, v});\n            }\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n\n    printf(\"%d\\n\", (int) bridges.size());\n    for(pii P : bridges)\n        printf(\"%d %d\\n\", P.first, P.second);\n}\n"
  },
  "2077": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Necessary Cities.cpp",
    "summary": "Necessary Cities from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 1e5+1;\n\nbool vis[maxN], is_artic[maxN];\nint N, M, timer, tin[maxN], low[maxN];\nvector<int> ans, G[maxN];\n\nvoid dfs(int u = 1, int p = -1){\n    vis[u] = true;\n    tin[u] = low[u] = ++timer;\n\n    int children = 0;\n    for(int v : G[u]){\n        if(v != p){\n            if(vis[v])  low[u] = min(low[u], tin[v]);\n            else {\n                dfs(v, u);\n                low[u] = min(low[u], low[v]);\n                if(low[v] >= tin[u] && p != -1){\n                    if(!is_artic[u]){\n                        ans.push_back(u);\n                        is_artic[u] = true;\n                    }\n                }\n                children++;\n            }\n        }\n    }\n\n    if(p == -1 && children > 1){\n        if(!is_artic[u]){\n            ans.push_back(u);\n            is_artic[u] = true;\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n\n    int K = (int) ans.size();\n    printf(\"%d\\n\", K);\n    for(int i = 0; i < K; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==K-1]);\n}\n"
  },
  "2078": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Eulerian Subgraphs.cpp",
    "summary": "Eulerian Subgraphs from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+1;\nconst int MOD = 1e9+7;\n\nint N, M, ans, ds[maxN];\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    fill(ds+1, ds+N+1, -1);\n    ans = 1;\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        if(!merge(a, b))\n            ans = (2 * ans) % MOD;\n    }\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "2079": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Finding a Centroid.cpp",
    "summary": "Finding a Centroid from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nint N, a, b, p[maxN], sz[maxN];\nvector<int> G[maxN];\n\nvoid dfs(int u = 1){\n    sz[u] = 1;\n    for(int v : G[u]){\n        if(v != p[u]){\n            p[v] = u;\n            dfs(v);\n            sz[u] += sz[v];\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    dfs();\n\n    for(int i = 1; i <= N; i++){\n        bool centroid = true;\n\n        if(p[i] != 0 && N-sz[i] > N/2)\n            centroid = false;\n\n        for(int v : G[i])\n            if(v != p[i] && sz[v] > N/2)\n                centroid = false;\n\n        if(centroid){\n            printf(\"%d\\n\", i);\n            return 0;\n        }\n    }\n}\n"
  },
  "2080": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Fixed Length Paths I.cpp",
    "summary": "Fixed-Length Paths I from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, K, deepest, sz[maxN], cnt[maxN];\nbool vis[maxN];\nll ans;\nvector<int> G[maxN];\n\nint getSize(int u = 1, int p = -1){\n    sz[u] = 1;\n    for(int v : G[u])\n        if(v != p && !vis[v])\n            sz[u] += getSize(v, u);\n\n    return sz[u];\n}\n\nint centroid(int u, int p, int n){\n    for(int v : G[u])\n        if(v != p && !vis[v] && sz[v] > n/2)\n            return centroid(v, u, n);\n\n    return u;\n}\n\nvoid dfs(int u, int p, bool t, int d = 1){\n    if(d > K)   return;\n\n    deepest = max(deepest, d);\n    if(t)       cnt[d]++;\n    else        ans += cnt[K-d];\n\n    for(int v : G[u])\n        if(v != p && !vis[v])\n            dfs(v, u, t, d+1);\n}\n\nvoid solve(int u = 1){\n    int c = centroid(u, -1, getSize(u));\n    vis[c] = true;\n    deepest = 0;\n\n    for(int v : G[c]){\n        if(!vis[v]){\n            dfs(v, c, false);\n            dfs(v, c, true);\n        }\n    }\n    fill(cnt+1, cnt+deepest+1, 0);\n\n    for(int v : G[c])\n        if(!vis[v])\n            solve(v);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0, a, b; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    cnt[0] = 1;\n    solve();\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2081": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Fixed Length Paths II.cpp",
    "summary": "Fixed-Length Paths II from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard tree algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, A, B, deepest, sz[maxN];\nbool vis[maxN];\nll ans, ds[maxN];\nvector<int> G[maxN];\n\nvoid update(int idx, ll val){\n    for(int i = idx+1; i <= N; i += -i&i) ds[i] += val;\n}\n\nll query(int idx){\n    ll res = 0;\n    for(int i = idx+1; i > 0; i -= -i&i)\n        res += ds[i];\n    return res;\n}\n\nint getSize(int u = 1, int p = -1){\n    sz[u] = 1;\n    for(int v : G[u])\n        if(v != p && !vis[v])\n            sz[u] += getSize(v, u);\n\n    return sz[u];\n}\n\nint centroid(int u, int p, int n){\n    for(int v : G[u])\n        if(v != p && !vis[v] && sz[v] > n/2)\n            return centroid(v, u, n);\n\n    return u;\n}\n\nvoid dfs(int u, int p, bool t, int d = 1){\n    if(d > B)   return;\n\n    deepest = max(deepest, d);\n    if(t)   update(d, 1);\n    else {\n        ans += query(B-d);\n        ans -= query(max(0, A-d)-1);\n    }\n\n    for(int v : G[u])\n        if(v != p && !vis[v])\n            dfs(v, u, t, d+1);\n}\n\nvoid solve(int u = 1){\n    int c = centroid(u, -1, getSize(u));\n    vis[c] = true;\n    deepest = 0;\n\n    for(int v : G[c]){\n        if(!vis[v]){\n            dfs(v, c, false);\n            dfs(v, c, true);\n        }\n    }\n    for(int i = 1; i <= deepest; i++)\n        update(i, -query(i)+query(i-1));\n\n    for(int v : G[c])\n        if(!vis[v])\n            solve(v);\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &A, &B);\n    for(int i = 0, a, b; i < N-1; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        G[b].push_back(a);\n    }\n\n    update(0, 1);\n    solve();\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2084": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Monster Game I.cpp",
    "summary": "Monster Game I from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\nconst int SIZE = 4e6;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nstruct Line {\n    ll m, b;\n    ll operator()(const ll x) const {\n        return m * x + b;\n    }\n} seg[SIZE];\n\nint N, lo[SIZE], hi[SIZE];\nll X, s[maxN], f[maxN];\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    seg[i] = {0, INF};\n    if(l == r)  return;\n    int m = (l+r)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n}\n\nvoid insert(int i, Line L){\n    int l = lo[i], r = hi[i];\n    if(l == r){\n        if(L(l) < seg[i](l))\n            seg[i] = L;\n        return;\n    }\n\n    int m = (l+r)/2;\n    if(seg[i].m < L.m)  swap(seg[i], L);\n    if(seg[i](m) > L(m)){\n        swap(seg[i], L);\n        insert(2*i, L);\n    } else insert(2*i+1, L);\n}\n\nll query(int i, ll x){\n    int l = lo[i], r = hi[i];\n    if(l == r)  return seg[i](x);\n\n    int m = (l+r)/2;\n    if(x < m)   return min(seg[i](x), query(2*i, x));\n    else        return min(seg[i](x), query(2*i+1, x));\n}\n\nint main(){\n    scanf(\"%d %lld\", &N, &X);\n    for(int i = 0; i < N; i++)  scanf(\"%lld\", &s[i]);\n    for(int i = 0; i < N; i++)  scanf(\"%lld\", &f[i]);\n\n    build(1, 1, 1e6);\n    insert(1, {X, 0});\n    for(int i = 0; i < N-1; i++){\n        ll best = query(1, s[i]);\n        insert(1, {f[i], best});\n    }\n    printf(\"%lld\\n\", query(1, s[N-1]));\n}\n"
  },
  "2085": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Monster Game II.cpp",
    "summary": "Monster Game II from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\nconst int SIZE = 4e6;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nstruct Line {\n    ll m, b;\n    ll operator()(const ll x) const {\n        return m * x + b;\n    }\n} seg[SIZE];\n\nint N, lo[SIZE], hi[SIZE];\nll X, s[maxN], f[maxN];\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    seg[i] = {0, INF};\n    if(l == r)  return;\n    int m = (l+r)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n}\n\nvoid insert(int i, Line L){\n    int l = lo[i], r = hi[i];\n    if(l == r){\n        if(L(l) < seg[i](l))\n            seg[i] = L;\n        return;\n    }\n\n    int m = (l+r)/2;\n    if(seg[i].m < L.m)  swap(seg[i], L);\n    if(seg[i](m) > L(m)){\n        swap(seg[i], L);\n        insert(2*i, L);\n    } else insert(2*i+1, L);\n}\n\nll query(int i, ll x){\n    int l = lo[i], r = hi[i];\n    if(l == r)  return seg[i](x);\n\n    int m = (l+r)/2;\n    if(x < m)   return min(seg[i](x), query(2*i, x));\n    else        return min(seg[i](x), query(2*i+1, x));\n}\n\nint main(){\n    scanf(\"%d %lld\", &N, &X);\n    for(int i = 0; i < N; i++)  scanf(\"%lld\", &s[i]);\n    for(int i = 0; i < N; i++)  scanf(\"%lld\", &f[i]);\n\n    build(1, 1, 1e6);\n    insert(1, {X, 0});\n    for(int i = 0; i < N-1; i++){\n        ll best = query(1, s[i]);\n        insert(1, {f[i], best});\n    }\n    printf(\"%lld\\n\", query(1, s[N-1]));\n}\n"
  },
  "2086": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Subarray Squares.cpp",
    "summary": "Subarray Squares from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<ll,ll> pll;\nconst int maxN = 3005;\n\nstruct Line {\n    ll m, b, c;\n    ll operator()(ll x){\n        return m * x + b;\n    }\n};\n\nstruct CHT {\n    Line dq[2*maxN];\n    int fptr, bptr;\n\n    void clear(){\n        dq[0] = {0, 0, 0};\n        fptr = 0; bptr = 1;\n    }\n\n    bool pop_back(Line& L, Line& L1, Line& L2){\n        ll v1 = (L.b - L2.b) * (L2.m - L1.m);\n        ll v2 = (L2.m - L.m) * (L1.b - L2.b);\n        return (v1 == v2 ? L.c > L1.c : v1 < v2);\n    }\n\n    bool pop_front(Line& L1, Line& L2, ll x){\n        ll v1 = L1(x);\n        ll v2 = L2(x);\n        return (v1 == v2 ? L1.c < L2.c : v1 > v2);\n    }\n\n    void insert(Line L){\n        while(bptr-fptr >= 2 && pop_back(L, dq[bptr-1], dq[bptr-2]))    bptr--;\n        dq[bptr++] = L;\n    }\n\n    pll query(ll x){\n        while(bptr-fptr >= 2 && pop_front(dq[fptr], dq[fptr+1], x))     fptr++;\n        return {dq[fptr](x), dq[fptr].c};\n    }\n};\n\nCHT cht;\nint N, K, cnt[maxN];\nll pre[maxN], dp[maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &pre[i]);\n        pre[i] += pre[i-1];\n        dp[i] = pre[i]*pre[i];\n    }\n\n    for(int k = 1; k <= K-1; k++){\n        cht.clear();\n        for(int i = 1; i <= k; i++)\n            cht.insert({-2*pre[i], dp[i]+pre[i]*pre[i], cnt[i]});\n        for(int i = k+1; i <= N; i++){\n            pll P = cht.query(pre[i]);\n            cht.insert({-2*pre[i], dp[i]+pre[i]*pre[i], cnt[i]});\n            dp[i] = pre[i]*pre[i] + P.first;\n            cnt[i] = P.second + 1;\n        }\n    }\n\n    printf(\"%lld\\n\", dp[N]);\n}\n"
  },
  "2087": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Houses and Schools.cpp",
    "summary": "Houses and Schools from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 3001;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nint N, K;\nll best, p[3][maxN], dp[maxN][maxN];\n\nll travel(int d, int a, int b){\n    return (p[d][b] - p[d][a-1]) - (p[0][b] - p[0][a-1]) * (d == 1 ? a : N-b+1);\n}\n\nll C(int a, int b){\n    int m = (a+b)/2;\n    return travel(1, a, m) + travel(2, m+1, b);\n}\n\nvoid solve(int k, int a = 1, int b = N, int optl = 1, int optr = N){\n    if(a > b)   return;\n    int m = (a+b)/2;\n    int opt = -1;\n    dp[k][m] = INF;\n    for(int i = optl; i <= m; i++){\n        if(dp[k-1][i] + C(i, m) < dp[k][m]){\n            dp[k][m] = dp[k-1][i] + C(i, m);\n            opt = i;\n        }\n    }\n    solve(k, a, m-1, optl, opt);\n    solve(k, m+1, b, opt, optr);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 1; i <= N; i++){\n        ll x;\n        scanf(\"%lld\", &x);\n        p[0][i] = p[0][i-1] + x;\n        p[1][i] = p[1][i-1] + i * x;\n        p[2][i] = p[2][i-1] + (N-i+1) * x;\n    }\n\n    for(int i = 1; i <= N; i++)\n        dp[1][i] = travel(2, 1, i);\n    for(int k = 2; k <= K; k++)\n        solve(k);\n\n    best = INF;\n    for(int i = 1; i <= N; i++)\n        best = min(best, dp[K][i] + travel(1, i, N));\n    printf(\"%lld\\n\", best);\n}\n"
  },
  "2088": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Knuth Division.cpp",
    "summary": "Knuth Division from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\nconst int maxN = 5005;\n\nint N, split[maxN][maxN];\nll pre[maxN], dp[maxN][maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%lld\", &pre[i]);\n        pre[i] += pre[i-1];\n    }\n\n    for(int len = 0; len <= N; len++){\n        for(int l = 0; l+len <= N; l++){\n            int r = l+len;\n            if(len < 2){\n                dp[l][r] = 0;\n                split[l][r] = l;\n                continue;\n            }\n\n            dp[l][r] = INF;\n            for(int m = split[l][r-1]; m <= split[l+1][r]; m++){\n                ll possible = dp[l][m] + dp[m][r] + pre[r] - pre[l];\n                if(possible < dp[l][r]){\n                    dp[l][r] = possible;\n                    split[l][r] = m;\n                }\n            }\n        }\n    }\n\n    printf(\"%lld\\n\", dp[0][N]);\n}\n"
  },
  "2101": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/New Roads Queries.cpp",
    "summary": "New Roads Queries from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 4e5+1;\n\nint N, M, Q, x, y, root, idcounter;\n\nstruct Node {\n    bool rev = false;\n    Node *c[2] = {nullptr, nullptr}, *p = nullptr;\n    int val, mx, id = ++idcounter;\n\n    Node(int v){\n        val = mx = v;\n    }\n\n    void push(){\n        if(rev){\n            swap(c[0], c[1]);\n            if(c[0])    c[0]->rev ^= true;\n            if(c[1])    c[1]->rev ^= true;\n            rev = false;\n        }\n    }\n\n    void pull(){\n        mx = val;\n        for(int i = 0; i < 2; i++)\n            if(c[i])\n                mx = max(mx, c[i]->mx);\n    }\n} *LCT[maxN];\n\nbool notRoot(Node *t){\n    return t->p && (t->p->c[0] == t || t->p->c[1] == t);\n}\n\nvoid rotate(Node *t){\n    Node *p = t->p;\n    bool b = (p->c[0] == t);\n    if((t->p = p->p) && notRoot(p)) t->p->c[(t->p->c[1] == p)] = t;\n    if((p->c[!b]=t->c[b]))          p->c[!b]->p = p;\n    t->c[b] = p;\n    p->p = t;\n    p->pull();\n}\n\nvoid splay(Node *t){\n    while(notRoot(t)){\n        Node *p = t->p;\n        p->push();\n        t->push();\n        rotate(t);\n    }\n    t->push();\n    t->pull();\n}\n\nNode* access(Node *t){\n    Node *last = nullptr;\n    for(Node *u = t; u; u = u->p){\n        splay(u);\n        u->c[1] = last;\n        last = u;\n    }\n    splay(t);\n    return last;\n}\n\nvoid evert(Node *t){\n    access(t);\n    t->rev = true;\n}\n\nvoid link(Node *u, Node *v){\n    evert(u);\n    u->p = v;\n}\n\nvoid cut(Node *u, Node *v){\n    evert(u);\n    access(v);\n    if(v->c[0]) v->c[0]->p = 0;\n    v->c[0] = 0;\n    v->pull();\n}\n\nNode* path(Node *u, Node *v){\n    evert(u);\n    access(v);\n    return v;\n}\n\nNode* LCA(Node *u, Node *v){\n    evert(LCT[root]);\n    access(u);\n    return access(v);\n}\n\nbool connected(Node *u, Node *v){\n    path(u, v);\n    while(v->c[0])\n        v = v->c[0];\n    return u == v;\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &Q);\n    for(int i = 1; i <= N; i++)\n        LCT[i] = new Node(0);\n    for(int i = 1; i <= M; i++){\n        scanf(\"%d %d\", &x, &y);\n        LCT[N+i] = new Node(i);\n        if(!connected(LCT[x], LCT[y])){\n            link(LCT[x], LCT[N+i]);\n            link(LCT[y], LCT[N+i]);\n        }\n    }\n\n    root = 1;\n    for(int q = 0; q < Q; q++){\n        scanf(\"%d %d\", &x, &y);\n        if(connected(LCT[x], LCT[y])){\n            Node *p = path(LCT[x], LCT[y]);\n            printf(\"%d\\n\", p->mx);\n        } else printf(\"-1\\n\");\n    }\n}\n"
  },
  "2102": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Finding Patterns.cpp",
    "summary": "Finding Patterns from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    int len, link, cnt, firstpos;\n    map<char,int> nxt;\n} node[2*maxN];\n\nchar S[maxN], T[5*maxN];\nint N, M, K, sz, last;\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nbool query(){\n    int u = 0;\n    for(int i = 0; i < M; i++){\n        char c = T[i];\n        if(!node[u].nxt.count(c))   return false;\n        else                        u = node[u].nxt[c];\n    }\n    return true;\n}\n\nint main(){\n    scanf(\" %s %d\", S, &K);\n    N = (int) strlen(S);\n    init();\n\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n\n    for(int i =  0; i < K; i++){\n        scanf(\" %s\", T);\n        M = (int) strlen(T);\n        printf(\"%s\\n\", query() ? \"YES\" : \"NO\");\n    }\n}\n"
  },
  "2103": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Counting Patterns.cpp",
    "summary": "Counting Patterns from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    int len, link, cnt;\n    map<char,int> nxt;\n} node[2*maxN];\n\nchar S[maxN], T[5*maxN];\nint N, M, K, sz, last;\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].cnt = 1;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid update_cnts(){\n    vector<int> states_by_len[sz];\n    for(int i = 0; i < sz; i++)\n        states_by_len[node[i].len].push_back(i);\n    for(int i = sz-1; i >= 0; i--)\n        for(int u : states_by_len[i])\n            if(node[u].link != -1)\n                node[node[u].link].cnt += node[u].cnt;\n}\n\nint query(){\n    int u = 0;\n    for(int i = 0; i < M; i++){\n        char c = T[i];\n        if(!node[u].nxt.count(c))   return 0;\n        else                        u = node[u].nxt[c];\n    }\n    return node[u].cnt;\n}\n\nint main(){\n    scanf(\" %s %d\", S, &K);\n    N = (int) strlen(S);\n\n    init();\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n    update_cnts();\n\n    for(int i =  0; i < K; i++){\n        scanf(\" %s\", T);\n        M = (int) strlen(T);\n        printf(\"%d\\n\", query());\n    }\n}\n"
  },
  "2104": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Pattern Positions.cpp",
    "summary": "Pattern Positions from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    int len, link, cnt, firstpos;\n    map<char,int> nxt;\n} node[2*maxN];\n\nchar S[maxN], T[5*maxN];\nint N, M, K, sz, last;\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].cnt = 1;\n    node[cur].firstpos = node[last].len;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            node[clone].firstpos = node[q].firstpos;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid update_cnts(){\n    vector<int> states_by_len[sz];\n    for(int i = 0; i < sz; i++)\n        states_by_len[node[i].len].push_back(i);\n    for(int i = sz-1; i >= 0; i--)\n        for(int u : states_by_len[i])\n            if(node[u].link != -1)\n                node[node[u].link].cnt += node[u].cnt;\n}\n\nint query_cnt(){\n    int u = 0;\n    for(int i = 0; i < M; i++){\n        char c = T[i];\n        if(!node[u].nxt.count(c))   return 0;\n        else                        u = node[u].nxt[c];\n    }\n    return node[u].cnt;\n}\n\nint query_idx(){\n    int u = 0;\n    for(int i = 0; i < M; i++){\n        char c = T[i];\n        if(!node[u].nxt.count(c))   return -1;\n        else                        u = node[u].nxt[c];\n    }\n    return node[u].firstpos-M+2;\n}\n\nint main(){\n    scanf(\" %s %d\", S, &K);\n    N = (int) strlen(S);\n\n    init();\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n    update_cnts();\n\n    for(int i =  0; i < K; i++){\n        scanf(\" %s\", T);\n        M = (int) strlen(T);\n        printf(\"%d\\n\", query_idx());\n    }\n}\n"
  },
  "2105": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Distinct Substrings.cpp",
    "summary": "Distinct Substrings from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    ll dp;\n    int len, link;\n    map<char,int> nxt;\n} node[2*maxN];\n\nchar S[maxN];\nint N, sz, last;\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid calc(int u = 0){\n    node[u].dp = 1;\n    for(const auto& [c, v] : node[u].nxt){\n        if(!node[v].dp) calc(v);\n        node[u].dp += node[v].dp;\n    }\n}\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n\n    init();\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n    calc();\n\n    printf(\"%lld\\n\", node[0].dp-1);\n}\n"
  },
  "2106": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Repeating Substring.cpp",
    "summary": "Repeating Substring from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    int len, link, cnt, firstpos;\n    map<char,int> nxt;\n} node[2*maxN];\n\nchar S[maxN];\nbool vis[2*maxN];\nint N, sz, last, bestidx, bestlen;\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].cnt = 1;\n    node[cur].firstpos = node[last].len;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            node[clone].firstpos = node[q].firstpos;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid update_cnts(){\n    vector<int> states_by_len[sz];\n    for(int i = 0; i < sz; i++)\n        states_by_len[node[i].len].push_back(i);\n    for(int i = sz-1; i >= 0; i--)\n        for(int u : states_by_len[i])\n            if(node[u].link != -1)\n                node[node[u].link].cnt += node[u].cnt;\n}\n\nvoid dfs(int u = 0){\n    vis[u] = true;\n    if(node[u].len > bestlen && node[u].cnt > 1 && u != 0){\n        bestidx = node[u].firstpos - node[u].len + 1;\n        bestlen = node[u].len;\n    }\n    for(const auto& [c, v] : node[u].nxt)\n        if(!vis[v])\n            dfs(v);\n}\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n\n    init();\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n    update_cnts();\n\n    bestlen = -1;\n    dfs();\n\n    if(bestlen == -1)   printf(\"-1\\n\");\n    else {\n        for(int i = 0; i < bestlen; i++)\n            printf(\"%c\", S[bestidx+i]);\n    }\n}\n"
  },
  "2107": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/String Functions.cpp",
    "summary": "String Functions from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6+5;\n\nchar S[maxN];\nint N, z[maxN], pi[maxN];\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n\n    for(int i = 1, l = 0, r = 0; i < N; i++){\n        if(i <= r)  z[i] = min(r-i+1, z[i-l]);\n        while(i+z[i] < N && S[z[i]] == S[i+z[i]])   z[i]++;\n        if(i+z[i]-1 > r)    l = i, r = i+z[i]-1;\n    }\n    for(int i = 0; i < N; i++)\n        printf(\"%d%c\", z[i], (\" \\n\")[i==N-1]);\n\n    for(int i = 1; i < N; i++){\n        int j = pi[i-1];\n        while(j > 0 && S[i] != S[j])    j = pi[j-1];\n        if(S[i] == S[j])    j++;\n        pi[i] = j;\n    }\n    for(int i = 0; i < N; i++)\n        printf(\"%d%c\", pi[i], (\" \\n\")[i==N-1]);\n}\n"
  },
  "2108": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Substring Order I.cpp",
    "summary": "Substring Order I from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    ll dp;\n    int len, link;\n    map<char,int> nxt;\n} node[2*maxN];\n\nvector<char> ans;\nchar S[maxN];\nint N, sz, last;\nll K;\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid calc(int u = 0){\n    node[u].dp = 1;\n    for(const auto& [c, v] : node[u].nxt){\n        if(!node[v].dp) calc(v);\n        node[u].dp += node[v].dp;\n    }\n}\n\nvoid dfs(int u, ll k){\n    if(k < 0)   return;\n    for(const auto& [c, v] : node[u].nxt){\n        if(node[v].dp <= k) k -= node[v].dp;\n        else {\n            ans.push_back(c);\n            dfs(v, k-1);\n            return;\n        }\n    }\n}\n\nint main(){\n    scanf(\" %s %lld\", S, &K);\n    N = (int) strlen(S);\n\n    init();\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n    calc();\n\n    dfs(0, K-1);\n    int M = (int) ans.size();\n    for(int i = 0; i < M; i++)\n        printf(\"%c\", ans[i]);\n    printf(\"\\n\");\n}\n"
  },
  "2109": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Substring Order II.cpp",
    "summary": "Substring Order II from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    ll dp;\n    int len, cnt, link;\n    map<char,int> nxt;\n} node[2*maxN];\n\nvector<char> ans;\nchar S[maxN];\nint N, sz, last;\nll K;\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].cnt = 1;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid update_cnts(){\n    vector<int> states_by_len[sz];\n    for(int i = 0; i < sz; i++)\n        states_by_len[node[i].len].push_back(i);\n    for(int i = sz-1; i >= 0; i--)\n        for(int u : states_by_len[i])\n            if(node[u].link != -1)\n                node[node[u].link].cnt += node[u].cnt;\n}\n\nvoid calc(int u = 0){\n    node[u].dp = node[u].cnt;\n    for(const auto& [c, v] : node[u].nxt){\n        if(!node[v].dp) calc(v);\n        node[u].dp += node[v].dp;\n    }\n}\n\nvoid dfs(int u, ll k){\n    if(k < 0)   return;\n    for(const auto& [c, v] : node[u].nxt){\n        if(node[v].dp <= k) k -= node[v].dp;\n        else {\n            ans.push_back(c);\n            dfs(v, k-node[v].cnt);\n            return;\n        }\n    }\n}\n\nint main(){\n    scanf(\" %s %lld\", S, &K);\n    N = (int) strlen(S);\n\n    init();\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n    update_cnts();\n    calc();\n\n    dfs(0, K-1);\n    int M = (int) ans.size();\n    for(int i = 0; i < M; i++)\n        printf(\"%c\", ans[i]);\n    printf(\"\\n\");\n}\n"
  },
  "2110": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Substring Distribution.cpp",
    "summary": "Substring Distribution from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+5;\n\nstruct Node {\n    int len, link;\n    map<char,int> nxt;\n} node[2*maxN];\n\nchar S[maxN];\nbool vis[2*maxN];\nint N, sz, last, dist[2*maxN];\nll ans[maxN];\n\nvoid extend(char c){\n    int cur = sz++;\n    node[cur].len = node[last].len + 1;\n    int p = last;\n    while(p != -1 && !node[p].nxt.count(c)){\n        node[p].nxt[c] = cur;\n        p = node[p].link;\n    }\n    if(p == -1){\n        node[cur].link = 0;\n    } else {\n        int q = node[p].nxt[c];\n        if(node[p].len + 1 == node[q].len){\n            node[cur].link = q;\n        } else {\n            int clone = sz++;\n            node[clone].len = node[p].len + 1;\n            node[clone].nxt = node[q].nxt;\n            node[clone].link = node[q].link;\n            while(p != -1 && node[p].nxt[c] == q){\n                node[p].nxt[c] = clone;\n                p = node[p].link;\n            }\n            node[q].link = node[cur].link = clone;\n        }\n    }\n    last = cur;\n}\n\nvoid init(){\n    node[0].len = 0;\n    node[0].link = -1;\n    sz = 1;\n    last = 0;\n}\n\nvoid bfs(int s = 0){\n    queue<int> Q;\n    vis[s] = true;\n    dist[s] = 0;\n    Q.push(s);\n    while(!Q.empty()){\n        int u = Q.front();\n        Q.pop();\n        ans[dist[u]]++;\n        ans[node[u].len+1]--;\n        for(const auto& [c, v] : node[u].nxt){\n            if(!vis[v]){\n                dist[v] = dist[u]+1;\n                vis[v] = true;\n                Q.push(v);\n            }\n        }\n    }\n}\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n    init();\n\n    for(int i = 0; i < N; i++)\n        extend(S[i]);\n\n    bfs();\n    for(int i = 1; i <= N; i++){\n        ans[i] += ans[i-1];\n        printf(\"%lld%c\", ans[i], (\" \\n\")[i==N]);\n    }\n}\n"
  },
  "2111": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Apples and Bananas.cpp",
    "summary": "Apples and Bananas from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef double ld;\ntypedef complex<ld> cd;\nconst int SIZE = 1<<19;\nconst ld PI = acos(-1);\n\nint N, M, K;\nvector<cd> A(SIZE), B(SIZE);\n\nvoid fft(vector<cd> &a, bool inv){\n    int N = (int) a.size();\n\n    for(int i = 1, j = 0; i < N; i++){\n        int bit = N>>1;\n        for(; j&bit; bit >>= 1)\n            j ^= bit;\n        j ^= bit;\n\n        if(i < j)\n            swap(a[i], a[j]);\n    }\n\n    for(int len = 2; len <= N; len <<= 1){\n        ld theta = 2*PI / len * (inv ? -1 : 1);\n        cd wlen(cos(theta), sin(theta));\n        for(int i = 0; i < N; i += len){\n            cd w(1);\n            for(int j = 0; j < len / 2; j++){\n                cd u = a[i+j], v = a[i+j+len/2] * w;\n                a[i+j] = u + v;\n                a[i+j+len/2] = u - v;\n                w *= wlen;\n            }\n        }\n    }\n\n    if(inv)\n        for(cd &z : a)\n            z /= N;\n}\n\nint main(){\n    scanf(\"%d %d %d\", &K, &N, &M);\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        A[x] += 1;\n    }\n    for(int i = 0, x; i < M; i++){\n        scanf(\"%d\", &x);\n        B[x] += 1;\n    }\n\n    fft(A, false);\n    fft(B, false);\n    for(int i = 0; i < SIZE; i++)\n        A[i] *= B[i];\n    fft(A, true);\n\n    for(int i = 2; i <= 2*K; i++)\n        printf(\"%lld%c\", llround(A[i].real()), (\" \\n\")[i==2*K]);\n}\n"
  },
  "2112": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/One Bit Positions.cpp",
    "summary": "One Bit Positions from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef double ld;\ntypedef complex<ld> cd;\nconst int maxN = 2e5+5;\nconst int SIZE = 1<<19;\nconst ld PI = acos(-1);\n\nchar S[maxN];\nvector<cd> A(SIZE), B(SIZE);\n\nvoid fft(vector<cd> &a, bool inv){\n    int N = (int) a.size();\n\n    for(int i = 1, j = 0; i < N; i++){\n        int bit = N>>1;\n        for(; j&bit; bit >>= 1)\n            j ^= bit;\n        j ^= bit;\n\n        if(i < j)\n            swap(a[i], a[j]);\n    }\n\n    for(int len = 2; len <= N; len <<= 1){\n        ld theta = 2*PI / len * (inv ? -1 : 1);\n        cd wlen(cos(theta), sin(theta));\n        for(int i = 0; i < N; i += len){\n            cd w(1);\n            for(int j = 0; j < len / 2; j++){\n                cd u = a[i+j], v = a[i+j+len/2] * w;\n                a[i+j] = u + v;\n                a[i+j+len/2] = u - v;\n                w *= wlen;\n            }\n        }\n    }\n\n    if(inv)\n        for(cd &z : a)\n            z /= N;\n}\n\nint main(){\n    scanf(\" %s\", S);\n    int N = (int) strlen(S);\n    for(int i = 0; i < N; i++){\n        if(S[i] == '1'){\n            A[i] += 1;\n            B[N-i-1] += 1;\n        }\n    }\n\n    fft(A, false);\n    fft(B, false);\n    for(int i = 0; i < SIZE; i++)\n        A[i] *= B[i];\n    fft(A, true);\n\n    for(int i = N; i < 2*N-1; i++)\n        printf(\"%lld%c\", llround(A[i].real()), (\" \\n\")[i==2*N-2]);\n}\n"
  },
  "2113": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Signal Processing.cpp",
    "summary": "Signal Processing from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef double ld;\ntypedef complex<ld> cd;\nconst int maxN = 2e5+5;\nconst int SIZE = 1<<19;\nconst ld PI = acos(-1);\n\nint N, M;\nvector<cd> A(SIZE), B(SIZE);\n\nvoid fft(vector<cd> &a, bool inv){\n    int n = (int) a.size();\n\n    for(int i = 1, j = 0; i < n; i++){\n        int bit = n>>1;\n        for(; j&bit; bit >>= 1)\n            j ^= bit;\n        j ^= bit;\n\n        if(i < j)\n            swap(a[i], a[j]);\n    }\n\n    for(int len = 2; len <= n; len <<= 1){\n        ld theta = 2*PI / len * (inv ? -1 : 1);\n        cd wlen(cos(theta), sin(theta));\n        for(int i = 0; i < n; i += len){\n            cd w(1);\n            for(int j = 0; j < len / 2; j++){\n                cd u = a[i+j], v = a[i+j+len/2] * w;\n                a[i+j] = u + v;\n                a[i+j+len/2] = u - v;\n                w *= wlen;\n            }\n        }\n    }\n\n    if(inv)\n        for(cd &z : a)\n            z /= n;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a; i < N; i++){\n        scanf(\"%d\", &a);\n        A[i] = a;\n    }\n    for(int i = 0, b; i < M; i++){\n        scanf(\"%d\", &b);\n        B[M-i-1] = b;\n    }\n\n    fft(A, false);\n    fft(B, false);\n    for(int i = 0; i < SIZE; i++)\n        A[i] *= B[i];\n    fft(A, true);\n\n    for(int i = 0; i < N+M-1; i++)\n        printf(\"%lld%c\", llround(A[i].real()), (\" \\n\")[i==N+M-2]);\n}\n"
  },
  "2115": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Bit Substrings.cpp",
    "summary": "Bit Substrings from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef double ld;\ntypedef complex<ld> cd;\nconst int maxN = 2e5+5;\nconst ld PI = acos(-1);\n\nll ans[maxN];\nchar S[maxN];\n\nvoid fft(vector<cd> &a, bool inv){\n    int N = (int) a.size();\n\n    for(int i = 1, j = 0; i < N; i++){\n        int bit = N>>1;\n        for(; j&bit; bit >>= 1)\n            j ^= bit;\n        j ^= bit;\n\n        if(i < j)\n            swap(a[i], a[j]);\n    }\n\n    for(int len = 2; len <= N; len <<= 1){\n        ld theta = 2*PI / len * (inv ? -1 : 1);\n        cd wlen(cos(theta), sin(theta));\n        for(int i = 0; i < N; i += len){\n            cd w(1);\n            for(int j = 0; j < len / 2; j++){\n                cd u = a[i+j], v = a[i+j+len/2] * w;\n                a[i+j] = u + v;\n                a[i+j+len/2] = u - v;\n                w *= wlen;\n            }\n        }\n    }\n\n    if(inv)\n        for(cd &z : a)\n            z /= N;\n}\n\nint next_two_pow(int x){\n    return 1<<(32 - __builtin_clz(x));\n}\n\nvoid solve(int l, int r){\n    if(l+1 == r){\n        ans[(int) (S[l] - '0')]++;\n        return;\n    }\n\n    int m = (l+r)/2;\n    int sz = next_two_pow(r-l);\n    vector<cd> A(sz), B(sz);\n    for(int i = m-1, cnt = 0; i >= l; i--){\n        if(S[i] == '1') cnt++;\n        A[cnt] += 1;\n    }\n    for(int i = m, cnt = 0; i < r; i++){\n        if(S[i] == '1') cnt++;\n        B[cnt] += 1;\n    }\n\n    fft(A, false);\n    fft(B, false);\n    for(int i = 0; i < sz; i++)\n        A[i] *= B[i];\n    fft(A, true);\n\n    for(int i = 0; i < sz && i < maxN; i++)\n        ans[i] += llround(A[i].real());\n\n    solve(l, m);\n    solve(m, r);\n}\n\nint main(){\n    scanf(\" %s\", S);\n    int N = (int) strlen(S);\n    solve(0, N);\n    for(int i = 0; i <= N; i++)\n        printf(\"%lld%c\", ans[i], (\" \\n\")[i==N]);\n}\n"
  },
  "2121": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Parcel Delivery.cpp",
    "summary": "Parcel Delivery from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 501, maxM = 1001;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nint N, M, K, p[maxN];\nll d[maxN], cap[maxN][maxN], cost[maxN][maxN];\nbool inq[maxN];\nvector<int> G[maxN];\n\nstruct Edge {\n    int u, v;\n    ll r, c;\n} edges[maxM], redges[maxM];\n\nvoid bellman_ford(){\n    fill(inq+1, inq+N+1, false);\n    fill(d+1, d+N+1, INF);\n    fill(p+1, p+N+1, 0);\n\n    queue<int> Q;\n    Q.push(1);\n    d[1] = 0;\n    inq[1] = true;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        inq[u] = false;\n\n        for(int i : G[u]){\n            Edge e = (i < 0 ? redges[-i] : edges[i]);\n            if(e.r > 0 && d[e.v] > d[u] + e.c){\n                d[e.v] = d[u] + e.c;\n                p[e.v] = i;\n                if(!inq[e.v]){\n                    inq[e.v] = true;\n                    Q.push(e.v);\n                }\n            }\n        }\n    }\n}\n\nll minimum_cost_flow(){\n    ll flow = 0, cost = 0;\n    while(flow < K){\n        bellman_ford();\n        if(d[N] == INF) break;\n\n        ll aug = K-flow;\n        int u = N;\n        while(u != 1){\n            Edge e = (p[u] < 0 ? redges[-p[u]] : edges[p[u]]);\n            aug = min(aug, e.r);\n            u = e.u;\n        }\n\n        flow += aug;\n        cost += aug * d[N];\n        u = N;\n        while(u != 1){\n            if(p[u] < 0){\n                redges[-p[u]].r -= aug;\n                edges[-p[u]].r += aug;\n            } else {\n                redges[p[u]].r += aug;\n                edges[p[u]].r -= aug;\n            }\n            u = (p[u] < 0 ? redges[-p[u]].u : edges[p[u]].u);\n        }\n    }\n    return (flow < K ? -1 : cost);\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n    for(int i = 1, u, v, r, c; i <= M; i++){\n        scanf(\"%d %d %d %d\", &u, &v, &r, &c);\n        G[u].push_back(i);\n        G[v].push_back(-i);\n        edges[i] = {u, v, r, c};\n        redges[i] = {v, u, 0, -c};\n    }\n    printf(\"%lld\\n\", minimum_cost_flow());\n}\n"
  },
  "2129": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Task Assignment.cpp",
    "summary": "Task Assignment from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 402, maxM = 40401;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nint N, p[maxN];\nll d[maxN], cap[maxN][maxN], cost[maxN][maxN];\nbool inq[maxN], vis[maxM];\nvector<int> path, G[maxN];\n\nstruct Edge {\n    int u, v;\n    ll r, c;\n} edges[maxM], redges[maxM];\n\nvoid bellman_ford(int start = 0){\n    fill(inq, inq+maxN, false);\n    fill(d, d+maxN, INF);\n    fill(p, p+maxN, 0);\n\n    queue<int> Q;\n    Q.push(start);\n    d[start] = 0;\n    inq[start] = true;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        inq[u] = false;\n\n        for(int i : G[u]){\n            Edge e = (i < 0 ? redges[-i] : edges[i]);\n            if(e.r > 0 && d[e.v] > d[u] + e.c){\n                d[e.v] = d[u] + e.c;\n                p[e.v] = i;\n                if(!inq[e.v]){\n                    inq[e.v] = true;\n                    Q.push(e.v);\n                }\n            }\n        }\n    }\n}\n\nll minimum_cost_flow(){\n    ll flow = 0, cost = 0;\n    while(flow < N){\n        bellman_ford();\n        if(d[2*N+1] == INF) break;\n\n        ll aug = N-flow;\n        int u = 2*N+1;\n        while(u != 0){\n            Edge e = (p[u] < 0 ? redges[-p[u]] : edges[p[u]]);\n            aug = min(aug, e.r);\n            u = e.u;\n        }\n\n        flow += aug;\n        cost += aug * d[2*N+1];\n        u = 2*N+1;\n        while(u != 0){\n            if(p[u] < 0){\n                redges[-p[u]].r -= aug;\n                edges[-p[u]].r += aug;\n            } else {\n                redges[p[u]].r += aug;\n                edges[p[u]].r -= aug;\n            }\n            u = (p[u] < 0 ? redges[-p[u]].u : edges[p[u]].u);\n        }\n    }\n    return (flow < N ? -1 : cost);\n}\n\nvoid dfs(int u = 0){\n    if(u == 2*N+1)  return;\n    if(u != 0)      path.push_back(u);\n    for(int i : G[u]){\n        if(i > 0 && edges[i].r == 0 && !vis[i]){\n            vis[i] = true;\n            dfs(edges[i].v);\n            return;\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    int edgeID = 1;\n    for(int u = 1; u <= N; u++){\n        for(int v = N+1, c; v <= 2*N; v++){\n            scanf(\"%d\", &c);\n            G[u].push_back(edgeID);\n            G[v].push_back(-edgeID);\n            edges[edgeID] = {u, v, 1, c};\n            redges[edgeID] = {v, u, 0, -c};\n            edgeID++;\n        }\n    }\n    for(int v = 1; v <= N; v++){\n        G[0].push_back(edgeID);\n        G[v].push_back(-edgeID);\n        edges[edgeID] = {0, v, 1, 0};\n        redges[edgeID] = {v, 0, 0, 0};\n        edgeID++;\n    }\n    for(int u = N+1; u <= 2*N; u++){\n        G[u].push_back(edgeID);\n        G[2*N+1].push_back(-edgeID);\n        edges[edgeID] = {u, 2*N+1, 1, 0};\n        redges[edgeID] = {2*N+1, u, 0, 0};\n        edgeID++;\n    }\n\n    printf(\"%lld\\n\", minimum_cost_flow());\n    for(int i = 0; i < N; i++){\n        path.clear();\n        dfs();\n        printf(\"%d %d\\n\", path[0], path[1]-N);\n    }\n}\n"
  },
  "2130": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Distinct Routes II.cpp",
    "summary": "Distinct Routes II from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 501, maxM = 1001;\nconst int INF = 0x3f3f3f3f;\n\nint N, M, K, p[maxN], d[maxN];\nbool inq[maxN], vis[maxM];\nvector<int> path, G[maxN];\n\nstruct Edge {\n    int u, v, r, c;\n} edges[maxM], redges[maxM];\n\nvoid bellman_ford(){\n    fill(inq+1, inq+N+1, false);\n    fill(d+1, d+N+1, INF);\n    fill(p+1, p+N+1, 0);\n\n    queue<int> Q;\n    Q.push(1);\n    d[1] = 0;\n    inq[1] = true;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        inq[u] = false;\n\n        for(int i : G[u]){\n            Edge e = (i < 0 ? redges[-i] : edges[i]);\n            if(e.r > 0 && d[e.v] > d[u] + e.c){\n                d[e.v] = d[u] + e.c;\n                p[e.v] = i;\n                if(!inq[e.v]){\n                    inq[e.v] = true;\n                    Q.push(e.v);\n                }\n            }\n        }\n    }\n}\n\nint minimum_cost_flow(){\n    int flow = 0, cost = 0;\n    while(flow < K){\n        bellman_ford();\n        if(d[N] == INF) break;\n\n        int aug = K-flow;\n        int u = N;\n        while(u != 1){\n            Edge e = (p[u] < 0 ? redges[-p[u]] : edges[p[u]]);\n            aug = min(aug, e.r);\n            u = e.u;\n        }\n\n        flow += aug;\n        cost += aug * d[N];\n        u = N;\n        while(u != 1){\n            if(p[u] < 0){\n                redges[-p[u]].r -= aug;\n                edges[-p[u]].r += aug;\n            } else {\n                redges[p[u]].r += aug;\n                edges[p[u]].r -= aug;\n            }\n            u = (p[u] < 0 ? redges[-p[u]].u : edges[p[u]].u);\n        }\n    }\n    return (flow < K ? -1 : cost);\n}\n\nvoid dfs(int u = 1){\n    path.push_back(u);\n    if(u == N)  return;\n    for(int i : G[u]){\n        if(i > 0 && edges[i].r == 0 && !vis[i]){\n            vis[i] = true;\n            dfs(edges[i].v);\n            return;\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n    for(int i = 1, u, v; i <= M; i++){\n        scanf(\"%d %d\", &u, &v);\n        G[u].push_back(i);\n        G[v].push_back(-i);\n        edges[i] = {u, v, 1, 1};\n        redges[i] = {v, u, 0, -1};\n    }\n\n    int minCoins = minimum_cost_flow();\n    if(minCoins == -1){\n        printf(\"-1\\n\");\n        return 0;\n    }\n\n    printf(\"%d\\n\", minCoins);\n    for(int i = 0; i < K; i++){\n        path.clear();\n        dfs();\n\n        int sz = (int) path.size();\n        printf(\"%d\\n\", sz);\n        for(int j = 0; j < sz; j++)\n            printf(\"%d%c\", path[j], (\" \\n\")[j==sz-1]);\n    }\n}\n"
  },
  "2131": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Grid Puzzle II.cpp",
    "summary": "Grid Puzzle II from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 105, maxM = 2605;\nconst int INF = 0x3f3f3f3f;\n\nint N, K, rowtot, coltot, edgecnt, p[maxN], d[maxN];\nbool inq[maxN], vis[maxM];\nvector<int> path, G[maxN];\n\nstruct Edge {\n    int u, v, r, c;\n} edges[maxM], redges[maxM];\n\nvoid read_input(){\n    scanf(\"%d\", &N);\n    for(int v = 1, cap; v <= N; v++){\n        scanf(\"%d\", &cap);\n        rowtot += cap;\n        edgecnt++;\n        G[0].push_back(edgecnt);\n        G[v].push_back(-edgecnt);\n        edges[edgecnt] = {0, v, cap, 0};\n        redges[edgecnt] = {v, 0, 0, 0};\n    }\n    for(int u = N+1, cap; u <= 2*N; u++){\n        scanf(\"%d\", &cap);\n        coltot += cap;\n        edgecnt++;\n        G[u].push_back(edgecnt);\n        G[2*N+1].push_back(-edgecnt);\n        edges[edgecnt] = {u, 2*N+1, cap, 0};\n        redges[edgecnt] = {2*N+1, u, 0, 0};\n    }\n    for(int u = 1; u <= N; u++){\n        for(int v = N+1, cost; v <= 2*N; v++){\n            scanf(\"%d\", &cost);\n            edgecnt++;\n            G[u].push_back(edgecnt);\n            G[v].push_back(-edgecnt);\n            edges[edgecnt] = {u, v, 1, -cost};\n            redges[edgecnt] = {v, u, 0, cost};\n        }\n    }\n}\n\nvoid bellman_ford(int s = 0){\n    fill(inq, inq+2*N+2, false);\n    fill(d, d+2*N+2, INF);\n    fill(p, p+2*N+2, 0);\n\n    queue<int> Q;\n    Q.push(s);\n    d[s] = 0;\n    inq[s] = true;\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        inq[u] = false;\n\n        for(int i : G[u]){\n            Edge e = (i < 0 ? redges[-i] : edges[i]);\n            if(e.r > 0 && d[e.v] > d[u] + e.c){\n                d[e.v] = d[u] + e.c;\n                p[e.v] = i;\n                if(!inq[e.v]){\n                    inq[e.v] = true;\n                    Q.push(e.v);\n                }\n            }\n        }\n    }\n}\n\nint minimum_cost_flow(int s = 0, int t = 2*N+1){\n    int flow = 0, cost = 0;\n    while(flow < K){\n        bellman_ford(s);\n        if(d[t] == INF) break;\n\n        int aug = K-flow;\n        int u = t;\n        while(u != s){\n            Edge e = (p[u] < 0 ? redges[-p[u]] : edges[p[u]]);\n            aug = min(aug, e.r);\n            u = e.u;\n        }\n\n        flow += aug;\n        cost += aug * d[t];\n        u = t;\n        while(u != s){\n            if(p[u] < 0){\n                redges[-p[u]].r -= aug;\n                edges[-p[u]].r += aug;\n            } else {\n                redges[p[u]].r += aug;\n                edges[p[u]].r -= aug;\n            }\n            u = (p[u] < 0 ? redges[-p[u]].u : edges[p[u]].u);\n        }\n    }\n    return (flow < K ? INF : cost);\n}\n\nint main(){\n    read_input();\n\n    K = rowtot;\n    int max_reward = -minimum_cost_flow();\n    if(rowtot != coltot || max_reward == -INF){\n        printf(\"-1\\n\");\n        return 0;\n    }\n\n    printf(\"%d\\n\", max_reward);\n    for(Edge e : edges){\n        if(e.u != 0 && e.v != 2*N+1){\n            printf(\"%c\", (e.r == 0 ? 'X' : '.'));\n            if(e.v == 2*N)  printf(\"\\n\");\n        }\n    }\n}\n"
  },
  "2132": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Increasing Array II.cpp",
    "summary": "Increasing Array II from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nint N, x;\npriority_queue<int> Q;\n\nint main(){\n    scanf(\"%d\", &N);\n    ll ans = 0;\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &x);\n        Q.push(x);\n        ans += Q.top() - x;\n        Q.pop();\n        Q.push(x);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2133": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Dynamic Connectivity.cpp",
    "summary": "Dynamic Connectivity from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\ntypedef array<int,3> triple;\nconst int maxN = 1e5+1;\nconst int SIZE = 3e5+1;\nconst int INF = 0x3f3f3f3f;\n\nint N, M, K, root, components, del_time[SIZE];\nbool used[SIZE];\npii edges[SIZE];\ntriple ops[maxN];\nmap<pii,deque<int>> edge_id_map;\n\nstruct Node {\n    bool rev = false;\n    Node *c[2] = {nullptr, nullptr}, *p = nullptr;\n    int mn, id;\n\n    Node(int i){\n        mn = id = i;\n    }\n\n    void push(){\n        if(rev){\n            swap(c[0], c[1]);\n            if(c[0])    c[0]->rev ^= true;\n            if(c[1])    c[1]->rev ^= true;\n            rev = false;\n        }\n    }\n\n    void pull(){\n        mn = id;\n        for(int i = 0; i < 2; i++)\n            if(c[i] && del_time[c[i]->mn] < del_time[mn])\n                mn = c[i]->mn;\n    }\n} *LCT[SIZE];\n\nbool notRoot(Node *t){\n    return t->p && (t->p->c[0] == t || t->p->c[1] == t);\n}\n\nvoid rotate(Node *t){\n    Node *p = t->p;\n    bool b = (p->c[0] == t);\n    if((t->p = p->p) && notRoot(p)) t->p->c[(t->p->c[1] == p)] = t;\n    if((p->c[!b]=t->c[b]))          p->c[!b]->p = p;\n    t->c[b] = p;\n    p->p = t;\n    p->pull();\n}\n\nvoid splay(Node *t){\n    while(notRoot(t)){\n        Node *p = t->p;\n        p->push();\n        t->push();\n        rotate(t);\n    }\n    t->push();\n    t->pull();\n}\n\nNode* access(Node *t){\n    Node *last = nullptr;\n    for(Node *u = t; u; u = u->p){\n        splay(u);\n        u->c[1] = last;\n        last = u;\n    }\n    splay(t);\n    return last;\n}\n\nvoid evert(Node *t){\n    access(t);\n    t->rev = true;\n}\n\nvoid link(Node *u, Node *v){\n    evert(u);\n    u->p = v;\n}\n\nvoid cut(Node *u, Node *v){\n    evert(u);\n    access(v);\n    if(v->c[0]) v->c[0]->p = 0;\n    v->c[0] = 0;\n    v->pull();\n}\n\nNode* path(Node *u, Node *v){\n    evert(u);\n    access(v);\n    return v;\n}\n\nbool connected(Node *u, Node *v){\n    path(u, v);\n    while(v->c[0])\n        v = v->c[0];\n    return u == v;\n}\n\nvoid create_edge(int u, int v){\n    int id = edge_id_map[{u, v}].front();\n    if(!connected(LCT[u], LCT[v])){\n        components--;\n        link(LCT[id], LCT[u]);\n        link(LCT[id], LCT[v]);\n        used[id] = true;\n    } else {\n        int mn = path(LCT[u], LCT[v])->mn;\n        if(del_time[mn] < del_time[id]){\n            int cu = edges[mn].first;\n            int cv = edges[mn].second;\n            cut(LCT[mn], LCT[cu]);\n            cut(LCT[mn], LCT[cv]);\n            used[mn] = false;\n            link(LCT[id], LCT[u]);\n            link(LCT[id], LCT[v]);\n            used[id] = true;\n        }\n    }\n}\n\nvoid destroy_edge(int u, int v){\n    int id = edge_id_map[{u, v}].front();\n    edge_id_map[{u, v}].pop_front();\n    if(!used[id])   return;\n    cut(LCT[id], LCT[u]);\n    cut(LCT[id], LCT[v]);\n    used[id] = false;\n    components++;\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &K);\n\n    root = 1;\n    for(int i = 1; i <= N; i++){\n        LCT[i] = new Node(i);\n        del_time[i] = INF;\n    }\n\n    for(int i = 1, a, b; i <= M; i++){\n        scanf(\"%d %d\", &a, &b);\n        if(a > b)   swap(a, b);\n        edges[N+i] = {a, b};\n        del_time[N+i] = INF;\n        LCT[N+i] = new Node(N+i);\n        edge_id_map[{a, b}].push_back(N+i);\n    }\n\n    for(int i = 1, t, a, b; i <= K; i++){\n        scanf(\"%d %d %d\", &t, &a, &b);\n        if(a > b)   swap(a, b);\n        ops[i] = {t, a, b};\n        edges[N+M+i] = {a, b};\n\n        if(t == 2){\n            int id = edge_id_map[{a, b}].back();\n            del_time[id] = i;\n        } else {\n            del_time[N+M+i] = INF;\n            LCT[N+M+i] = new Node(N+M+i);\n            edge_id_map[{a, b}].push_back(N+M+i);\n        }\n    }\n\n    components = N;\n    for(int i = N+1; i <= N+M; i++){\n        int u = edges[i].first;\n        int v = edges[i].second;\n        create_edge(u, v);\n    }\n    printf(\"%d \", components);\n\n    for(int i = 1; i <= K; i++){\n        int t = ops[i][0];\n        int u = ops[i][1];\n        int v = ops[i][2];\n        if(t == 1)  create_edge(u, v);\n        else        destroy_edge(u, v);\n        printf(\"%d%c\", components, (\" \\n\")[i==K]);\n    }\n}\n"
  },
  "2134": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Tree Algorithms/Path Queries II.cpp",
    "summary": "Path Queries II from the official CSES Tree Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Tree Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\n/**\n * Link Cut Tree\n */\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, Q, k, x, y, root, idcounter;\n\nstruct Lazy {\n    int a = 1, b = 0;\n    bool empty(){\n        return (a == 1 && b == 0);\n    }\n};\n\nstruct Node {\n    Lazy tag;\n    bool rev = false;\n    Node *c[2] = {nullptr, nullptr}, *p = nullptr;\n    int sz, val, sum, mn, mx, id = ++idcounter;\n\n    Node(int v){\n        sz = 1;\n        val = sum = mn = mx = v;\n    }\n\n    void apply(Lazy other){\n        mn = mn*other.a + other.b;\n        mx = mx*other.a + other.b;\n        val = val*other.a + other.b;\n        sum = sum*other.a + sz*other.b;\n        tag = {tag.a*other.a, tag.b*other.a+other.b};\n    }\n\n    void push(){\n        if(rev){\n            swap(c[0], c[1]);\n            if(c[0])    c[0]->rev ^= true;\n            if(c[1])    c[1]->rev ^= true;\n            rev = false;\n        }\n        if(!tag.empty()){\n            if(c[0])    c[0]->apply(tag);\n            if(c[1])    c[1]->apply(tag);\n            tag = Lazy();\n        }\n    }\n\n    void pull(){\n        sum = mn = mx = val;\n        sz = 1;\n        for(int i = 0; i < 2; i++){\n            if(c[i]){\n                mn = min(mn, c[i]->mn);\n                mx = max(mx, c[i]->mx);\n                sum += c[i]->sum;\n                sz += c[i]->sz;\n            }\n        }\n    }\n} *LCT[maxN];\n\nbool notRoot(Node *t){\n    return t->p && (t->p->c[0] == t || t->p->c[1] == t);\n}\n\nvoid rotate(Node *t){\n    Node *p = t->p;\n    bool b = (p->c[0] == t);\n    if((t->p = p->p) && notRoot(p)) t->p->c[(t->p->c[1] == p)] = t;\n    if((p->c[!b]=t->c[b]))          p->c[!b]->p = p;\n    t->c[b] = p;\n    p->p = t;\n    p->pull();\n}\n\nvoid splay(Node *t){\n    while(notRoot(t)){\n        Node *p = t->p;\n        p->push();\n        t->push();\n        rotate(t);\n    }\n    t->push();\n    t->pull();\n}\n\nNode* access(Node *t){\n    Node *last = nullptr;\n    for(Node *u = t; u; u = u->p){\n        splay(u);\n        u->c[1] = last;\n        last = u;\n    }\n    splay(t);\n    return last;\n}\n\nvoid evert(Node *t){\n    access(t);\n    t->rev = true;\n}\n\nvoid link(Node *u, Node *v){\n    evert(u);\n    u->p = v;\n}\n\nvoid cut(Node *u, Node *v){\n    evert(u);\n    access(v);\n    if(v->c[0]) v->c[0]->p = 0;\n    v->c[0] = 0;\n    v->pull();\n}\n\nNode* path(Node *u, Node *v){\n    evert(u);\n    access(v);\n    return v;\n}\n\nNode* LCA(Node *u, Node *v){\n    evert(LCT[root]);\n    access(u);\n    return access(v);\n}\n\nbool connected(Node *u, Node *v){\n    path(u, v);\n    while(v->c[0])\n        v = v->c[0];\n    return u == v;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &x);\n        LCT[i] = new Node(x);\n    }\n    for(int i = 0; i < N-1; i++){\n        scanf(\"%d %d\", &x, &y);\n        link(LCT[x], LCT[y]);\n    }\n\n    root = 1;\n    for(int i = 0; i < Q; i++){\n        scanf(\"%d\", &k);\n        if(k == 1){\n            scanf(\"%d %d\", &x, &y);\n            Node *p = path(LCT[x], LCT[x]);\n            p->apply({0, y});\n        } else if(k == 2){\n            scanf(\"%d %d\", &x, &y);\n            Node *p = path(LCT[x], LCT[y]);\n            printf(\"%d \", p->mx);\n        }\n    }\n}\n"
  },
  "2136": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Hamming Distance.cpp",
    "summary": "Hamming Distance from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e4;\n\nint N, ans, b[maxN];\n\nint scanBinary(){\n    char c;\n    int res = 0;\n    while((c = getchar()) != '\\n'){\n        res <<= 1;\n        res += (c-'0')&1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d %d \", &N, &ans);\n    for(int i = 0; i < N; i++)\n        b[i] = scanBinary();\n\n    for(int i = 0; i < N; i++)\n        for(int j = i+1; j < N; j++)\n            ans = min(ans, __builtin_popcount(b[i]^b[j]));\n\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "2137": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Corner Subgrid Count.cpp",
    "summary": "Corner Subgrid Count from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#pragma GCC target(\"popcnt\")\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 3005;\n\nint N;\nll ans;\nbitset<maxN> B[maxN];\n\nint f(int X){\n    return X*(X-1);\n}\n\nint main(){\n    cin.sync_with_stdio(0);\n    cin.tie(0);\n\n    cin >> N;\n    for(int i = 0; i < N; i++)\n        cin >> B[i];\n\n    for(int i = 0; i < N; i++)\n        for(int j = i+1; j < N; j++)\n            ans += f((B[i]&B[j]).count());\n\n    cout << (ans>>1);\n}\n"
  },
  "2138": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Reachable Nodes.cpp",
    "summary": "Reachable Nodes from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 5e4+1;\n\nint N, M, a, b, in[maxN];\nbitset<maxN> ans[maxN];\nvector<int> G[maxN];\nqueue<int> Q;\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[b].push_back(a);\n        in[a]++;\n    }\n\n    for(int i = 1; i <= N; i++){\n        if(in[i] == 0){\n            ans[i].set(i);\n            Q.push(i);\n        }\n    }\n\n    while(!Q.empty()){\n        int u = Q.front(); Q.pop();\n        for(int v : G[u]){\n            ans[v] |= ans[u];\n            in[v]--;\n            if(in[v] == 0){\n                ans[v].set(v);\n                Q.push(v);\n            }\n        }\n    }\n\n    for(int i = 1; i <= N; i++)\n        printf(\"%d%c\", (int) ans[i].count(), (\" \\n\")[i==N]);\n}\n"
  },
  "2143": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Techniques/Reachability Queries.cpp",
    "summary": "Reachability Queries from the official CSES Advanced Techniques section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Techniques pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 5e4+5;\n\nbool vis[maxN];\nint N, M, Q, ds[maxN];\nvector<int> order, component;\nvector<int> G[maxN], H[maxN], SCC[maxN];\nbitset<maxN> reachable[maxN];\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v]){\n        ds[u] += ds[v];\n        ds[v] = u;\n    } else {\n        ds[v] += ds[u];\n        ds[u] = v;\n    }\n    return true;\n}\n\nvoid dfs1(int u){\n    vis[u] = true;\n    for(int v : G[u])\n        if(!vis[v])\n            dfs1(v);\n    order.push_back(u);\n}\n\nvoid dfs2(int u){\n    vis[u] = true;\n    component.push_back(u);\n    for(int v : H[u])\n        if(!vis[v])\n            dfs2(v);\n}\n\nvoid dfs3(int u){\n    vis[u] = true;\n    for(int v : SCC[u]){\n        if(!vis[v])\n            dfs3(v);\n        reachable[u] |= reachable[v];\n    }\n}\n\nint main(){\n    scanf(\"%d %d %d\", &N, &M, &Q);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back(b);\n        H[b].push_back(a);\n    }\n\n    fill(vis+1, vis+N+1, false);\n    for(int i = 1; i <= N; i++)\n        if(!vis[i])\n            dfs1(i);\n\n    fill(ds+1, ds+N+1, -1);\n    fill(vis+1, vis+N+1, false);\n    for(int i = 1; i <= N; i++){\n        int u = order[N-i];\n        if(!vis[u]){\n            dfs2(u);\n            for(int j = 0; j+1 < (int) component.size(); j++)\n                merge(component[j], component[j+1]);\n            component.clear();\n        }\n    }\n\n    for(int i = 1; i <= N; i++){\n        int rep = find(i);\n        reachable[rep].set(i);\n        for(int v : G[i])\n            SCC[rep].push_back(find(v));\n    }\n\n    fill(vis+1, vis+N+1, false);\n    for(int i = 1; i <= N; i++)\n        if(!vis[i])\n            dfs3(i);\n\n    for(int i = 0, a, b; i < Q; i++){\n        scanf(\"%d %d\", &a, &b);\n        a = find(a); b = find(b);\n        printf(reachable[a][b] ? \"YES\\n\" : \"NO\\n\");\n    }\n}\n"
  },
  "2162": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Josephus Problem I.cpp",
    "summary": "Josephus Problem I from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\n\nusing namespace std;\nusing namespace __gnu_pbds;\n\nint N, idx;\ntree<int, null_type, less<int>, rb_tree_tag,\ntree_order_statistics_node_update> T;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        T.insert(i);\n\n    idx = 1;\n    while(T.size()){\n        idx %= T.size();\n        int x = *T.find_by_order(idx);\n        T.erase(x);\n        printf(\"%d%c\", x, (\" \\n\")[T.size() == 0]);\n        idx++;\n    }\n}\n"
  },
  "2163": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Josephus Problem II.cpp",
    "summary": "Josephus Problem II from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\n\nusing namespace std;\nusing namespace __gnu_pbds;\n\nint N, K, idx;\ntree<int, null_type, less<int>, rb_tree_tag,\ntree_order_statistics_node_update> T;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 1; i <= N; i++)\n        T.insert(i);\n\n    idx = K;\n    while(T.size()){\n        idx %= T.size();\n        int x = *T.find_by_order(idx);\n        T.erase(x);\n        printf(\"%d%c\", x, (\" \\n\")[T.size() == 0]);\n        idx += K;\n    }\n}\n"
  },
  "2164": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Josephus Queries.cpp",
    "summary": "Josephus Queries from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\n\nint Q;\nmap<pii,int> f;\n\nint solve(int N, int K){\n    if(f[{N, K}])   return f[{N, K}];\n\n    if(N == 1)      return f[{N, K}] = 1;\n    if(2*K <= N)    return f[{N, K}] = 2*K;\n\n    int newN = (N/2)+(N&1);\n    int newK = K-N/2;\n\n    if(N&1){\n        int ans = solve(newN, newK);\n        return f[{N, K}] = ((2*ans-3)+(N+1)) % (N+1);\n    } else {\n        return f[{N, K}] = 2*solve(newN, newK)-1;\n    }\n}\n\nint main(){\n    scanf(\"%d\", &Q);\n    for(int q = 0, N, K; q < Q; q++){\n        scanf(\"%d %d\", &N, &K);\n        printf(\"%d\\n\", solve(N, K));\n    }\n}\n"
  },
  "2165": {
    "difficulty": "Easy",
    "summary": "Move n disks from the first tower to the third tower using the classic Tower of Hanoi rules.",
    "crux": "Move n-1 disks aside, move the largest disk, then move n-1 disks onto it.",
    "explanation": [
      "The recursive structure is forced because the largest disk cannot move until every smaller disk is off it.",
      "The number of moves is 2^n-1, which is small enough for the given limit."
    ],
    "timeComplexity": "O(2^n).",
    "memoryComplexity": "O(n) recursion depth.",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<pair<int, int>> moves;\n\nvoid solve(int n, int from, int aux, int to) {\n    if (n == 0) return;\n    solve(n - 1, from, to, aux);\n    moves.push_back({from, to});\n    solve(n - 1, aux, from, to);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    solve(n, 1, 2, 3);\n    cout << moves.size() << '\\n';\n    for (auto [a, b] : moves) cout << a << ' ' << b << '\\n';\n    return 0;\n}"
  },
  "2166": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Prefix Sum Queries.cpp",
    "summary": "Prefix Sum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<ll,ll> pll;\nconst int maxN = 2e5+1;\nconst int SIZE = 4*maxN;\n\nint N, Q, lo[SIZE], hi[SIZE], mp[maxN];\nll sum[SIZE], pre[SIZE];\n\nvoid pull(int i){\n    pre[i] = max(pre[2*i], sum[2*i]+pre[2*i+1]);\n    sum[i] = sum[2*i] + sum[2*i+1];\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%lld\", &sum[i]);\n        pre[i] = max(0LL, sum[i]);\n        mp[l] = i;\n        return;\n    }\n    int m = (l+r)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid update(int idx, int val){\n    int i = mp[idx];\n    sum[i] = val;\n    pre[i] = max(0LL, sum[i]);\n\n    i >>= 1;\n    while(i){\n        pull(i);\n        i >>= 1;\n    }\n}\n\npll query(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return {0, 0};\n    if(l <= lo[i] && hi[i] <= r)    return {pre[i], sum[i]};\n\n    pll left = query(2*i, l, r);\n    pll right = query(2*i+1, l, r);\n    return {max(left.first, left.second+right.first), left.second+right.second};\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    init(1, 1, N);\n    for(int q = 0, t, a, b; q < Q; q++){\n        scanf(\"%d %d %d\", &t, &a, &b);\n        if(t == 1)\n            update(a, b);\n        else if(t == 2)\n            printf(\"%lld\\n\", query(1, a, b).first);\n    }\n}\n"
  },
  "2168": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Nested Ranges Check.cpp",
    "summary": "Nested Ranges Check from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef array<int,3> triple;\nconst int maxN = 2e5+1;\nconst int SIZE = 2*maxN;\n\nint N, ans[2][maxN], ds[SIZE];\ntriple intervals[maxN];\nset<int> unique_vals;\nmap<int,int> mp;\n\nvoid update(int idx, int val){\n    for(int i = idx; i < SIZE; i += -i&i)   ds[i] += val;\n}\n\nint query(int idx){\n    int cnt = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        cnt += ds[i];\n    return cnt;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, x, y; i < N; i++){\n        scanf(\"%d %d\", &x, &y);\n        intervals[i] = {x, y, i};\n        unique_vals.insert(x);\n        unique_vals.insert(y);\n    }\n    sort(intervals, intervals+N, [](triple A, triple B){\n        return (A[0] == B[0] ? A[1] > B[1] : A[0] < B[0]);\n    });\n\n    int val_id = 1;\n    for(int x : unique_vals)\n        mp[x] = val_id++;\n\n    for(int i = N-1; i >= 0; i--){\n        int y = mp[intervals[i][1]];\n        int id = intervals[i][2];\n\n        ans[0][id] = query(y);\n        update(y, 1);\n    }\n\n    fill(ds, ds+SIZE, 0);\n    for(int i = 0; i < N; i++){\n        int y = mp[intervals[i][1]];\n        int id = intervals[i][2];\n\n        ans[1][id] = i-query(y-1);\n        update(y, 1);\n    }\n\n    for(int i = 0; i < 2; i++)\n        for(int j = 0; j < N; j++)\n            printf(\"%d%c\", (ans[i][j] ? 1 : 0), (\" \\n\")[j==N-1]);\n}\n"
  },
  "2169": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Nested Ranges Count.cpp",
    "summary": "Nested Ranges Count from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef array<int,3> triple;\nconst int maxN = 2e5+1;\nconst int SIZE = 2*maxN;\n\nint N, ans[2][maxN], ds[SIZE];\ntriple intervals[maxN];\nset<int> unique_vals;\nmap<int,int> mp;\n\nvoid update(int idx, int val){\n    for(int i = idx; i < SIZE; i += -i&i)   ds[i] += val;\n}\n\nint query(int idx){\n    int cnt = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        cnt += ds[i];\n    return cnt;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, x, y; i < N; i++){\n        scanf(\"%d %d\", &x, &y);\n        intervals[i] = {x, y, i};\n        unique_vals.insert(x);\n        unique_vals.insert(y);\n    }\n    sort(intervals, intervals+N, [](triple A, triple B){\n        return (A[0] == B[0] ? A[1] > B[1] : A[0] < B[0]);\n    });\n\n    int val_id = 1;\n    for(int x : unique_vals)\n        mp[x] = val_id++;\n\n    for(int i = N-1; i >= 0; i--){\n        int y = mp[intervals[i][1]];\n        int id = intervals[i][2];\n\n        ans[0][id] = query(y);\n        update(y, 1);\n    }\n\n    fill(ds, ds+SIZE, 0);\n    for(int i = 0; i < N; i++){\n        int y = mp[intervals[i][1]];\n        int id = intervals[i][2];\n\n        ans[1][id] = i-query(y-1);\n        update(y, 1);\n    }\n\n    for(int i = 0; i < 2; i++)\n        for(int j = 0; j < N; j++)\n            printf(\"%d%c\", ans[i][j], (\" \\n\")[j==N-1]);\n}\n"
  },
  "2176": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Counting Bishops.cpp",
    "summary": "Counting Bishops from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 501;\nconst ll MOD = 1e9+7;\n\nint N, K;\nll fac[maxN], inv[maxN];\nll T[maxN], B[2*maxN], W[2*maxN];\n\nll fastpow(ll x, ll b){\n    ll res = 1;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nll choose(int n, int k){\n    if(k < 0 || n < k)  return 0;\n    return fac[n] * inv[k] % MOD * inv[n-k] % MOD;\n}\n\nll stirling2(int n, int k){\n    ll sum = 0;\n    for(int i = 0; i <= k; i++){\n        ll a = (i&1 ? -1 : 1);\n        ll b = choose(k, i);\n        ll c = fastpow(k-i, n);\n        ll term = a * b % MOD * c % MOD;\n        sum = (sum + term + MOD) % MOD;\n    }\n    return sum * inv[k] % MOD;\n}\n\nvoid compute_T(int n){\n    for(int k = 0; k <= n; k++)\n        T[k] = stirling2(n+1, n+1-k);\n}\n\nvoid init_choose(){\n    fac[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fac[i] = (fac[i-1] * i) % MOD;\n        inv[i] = fastpow(fac[i], MOD-2);\n    }\n}\n\nll calculate(int n, int k){\n    if(n == 1)      return 1;\n    if(k >= 2*n)    return 0;\n    memset(B, 0, sizeof(B));\n    memset(W, 0, sizeof(W));\n\n    int m = n/2, odd = n&1;\n    for(int k = 0; k <= m+odd; k++){\n        compute_T(2*m-1-k+odd);\n        ll a = choose(m+odd, k);\n        ll b = choose(m, k);\n        for(int i = 0; i+k < n; i++){\n            B[i+k] += (a * T[i]) % MOD;\n            B[i+k] %= MOD;\n            W[i+k] += (b * T[i]) % MOD;\n            W[i+k] %= MOD;\n        }\n    }\n\n    ll sum = 0;\n    for(int b = 0; b <= min(N-1, K); b++){\n        int w = K-b;\n        sum += (B[b] * W[w]) % MOD;\n        sum %= MOD;\n    }\n    return sum;\n}\n\nint main(){\n    init_choose();\n    scanf(\"%d %d\", &N, &K);\n    printf(\"%lld\\n\", calculate(N, K));\n}\n"
  },
  "2177": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Strongly Connected Edges.cpp",
    "summary": "Strongly Connected Edges from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 1e5+1;\nconst int maxM = 2e5+1;\n\nint N, M, timer, tin[maxN], low[maxN];\nbool bridge_exists, vis[maxN], used[maxM];\nvector<pii> G[maxN];\npii edges[maxM];\n\nvoid dfs(int u = 1, int p = 0){\n    vis[u] = true;\n    tin[u] = low[u] = ++timer;\n    for(pii P : G[u]){\n        int v = P.first;\n        int id = P.second;\n        if(used[id])    continue;\n\n        used[id] = true;\n        edges[id] = {u, v};\n\n        if(vis[v]){\n            low[u] = min(low[u], tin[v]);\n        } else {\n            dfs(v, u);\n            low[u] = min(low[u], low[v]);\n            if(low[v] > tin[u])\n                bridge_exists = true;\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back({b, i});\n        G[b].push_back({a, i});\n    }\n\n    dfs();\n    if(timer == N && !bridge_exists){\n        for(int i  = 0; i < M; i++)\n            printf(\"%d %d\\n\", edges[i].first, edges[i].second);\n    } else printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "2179": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Even Outdegree Edges.cpp",
    "summary": "Even Outdegree Edges from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 1e5+5, maxM = 2e5+5;\n\nint N, M, timer, in[maxN];\nbool even[maxN];\nvector<pii> G[maxN];\npii ans[maxM];\n\nvoid dfs(int u, int p = -1){\n    in[u] = ++timer;\n    for(pii e : G[u]){\n        int v = e.first, id = e.second;\n        if(v != p){\n            if(!in[v]){\n                dfs(v, u);\n                if(even[v]){\n                    ans[id] = {u, v};\n                    even[u] ^= true;\n                } else {\n                    ans[id] = {v, u};\n                    even[v] ^= true;\n                }\n            } else if(in[v] < in[u]){\n                even[u] ^= true;\n                ans[id] = {u, v};\n            }\n        }\n    }\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        G[a].push_back({b, i});\n        G[b].push_back({a, i});\n    }\n\n    fill(even+1, even+N+1, true);\n    for(int i = 1; i <= N; i++)\n        if(!in[i])\n            dfs(i);\n\n    bool good = true;\n    for(int i = 1; i <= N; i++)\n        good &= even[i];\n\n    if(good){\n        for(int i = 0; i < M; i++)\n            printf(\"%d %d\\n\", ans[i].first, ans[i].second);\n    } else printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "2180": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Coin Arrangement.cpp",
    "summary": "Coin Arrangement from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5;\n\nint N, a[2][maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int r = 0; r < 2; r++){\n        for(int i = 0; i < N; i++){\n            scanf(\"%d\", &a[r][i]);\n            a[r][i]--;\n        }\n    }\n\n    ll ans = 0;\n    int top = 0, bot = 0;\n    for(int i = 0; i < N; i++){\n        top += a[0][i];\n        bot += a[1][i];\n\n        if((top < 0 && bot > 0) || (top > 0 && bot < 0)){\n            if(abs(top) < abs(bot)){\n                ans += abs(top);\n                bot += top;\n                top = 0;\n            } else {\n                ans += abs(bot);\n                top += bot;\n                bot = 0;\n            }\n        }\n\n        ans += abs(top + bot);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2181": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Counting Tilings.cpp",
    "summary": "Counting Tilings from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 11;\nconst int maxM = 1001;\nconst ll MOD = 1e9+7;\n\nint N, M;\nll dp[maxN][maxM][1<<maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    dp[N][0][0] = 1;\n    for(int i = 1; i <= M; i++){\n        for(int j = 0; j < (1<<N); j++)\n            dp[0][i][j<<1] = dp[N][i-1][j];\n\n        for(int j = 1; j <= N; j++){\n            int x = 1<<(j-1);\n            int y = 1<<j;\n            for(int mask = 0; mask < (1<<(N+1)); mask++){\n                dp[j-1][i][mask] %= MOD;\n                if((mask&x) && (mask&y))    continue;\n                if(mask&x)                  dp[j][i][mask^x] += dp[j-1][i][mask];\n                else if(mask&y)             dp[j][i][mask^y] += dp[j-1][i][mask];\n                else {\n                    dp[j][i][mask^x] += dp[j-1][i][mask];\n                    dp[j][i][mask^y] += dp[j-1][i][mask];\n                }\n            }\n        }\n    }\n    printf(\"%lld\\n\", dp[N][M][0] % MOD);\n}\n"
  },
  "2182": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Divisor Analysis.cpp",
    "summary": "Divisor Analysis from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5;\nconst ll MOD = 1e9+7;\n\nint N;\nll x[maxN], k[maxN];\nll tau, sigma, pi, mu;\n\nll fastpow(ll a, ll b){\n    ll res = 1;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%lld %lld\", &x[i], &k[i]);\n\n    tau = 1;\n    for(int i = 0; i < N; i++)\n        tau = (tau * (k[i]+1)) % MOD;\n\n    sigma = 1;\n    for(int i = 0; i < N; i++){\n        ll numerator = (fastpow(x[i], k[i]+1)-1+MOD) % MOD;\n        ll denominator = fastpow(x[i]-1, MOD-2);\n        ll geoSum = numerator * denominator % MOD;\n        sigma = (sigma * geoSum) % MOD;\n    }\n\n    pi = 1;\n    mu = 1;\n    for(int i = 0; i < N; i++){\n        ll p = fastpow(x[i], k[i]*(k[i]+1)/2);\n        mu = fastpow(mu, k[i]+1) * fastpow(p, pi) % MOD;\n        pi = (pi * (k[i]+1)) % (MOD-1);\n    }\n\n    printf(\"%lld %lld %lld\\n\", tau, sigma, mu);\n}\n"
  },
  "2183": {
    "difficulty": "Easy",
    "summary": "Find the smallest positive sum that cannot be formed from the given coin values.",
    "crux": "If all sums below missing are possible, a coin no larger than missing extends the covered range.",
    "explanation": [
      "Sort the coins. Maintain the smallest missing sum, initially 1. When coin c <= missing, all sums up to missing+c-1 become possible.",
      "If c > missing, there is a gap and missing is the answer."
    ],
    "timeComplexity": "O(n log n).",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    vector<long long> coins(n);\n    for (long long& c : coins) cin >> c;\n    sort(coins.begin(), coins.end());\n\n    long long missing = 1;\n    for (long long c : coins) {\n        if (c > missing) break;\n        missing += c;\n    }\n    cout << missing << '\\n';\n    return 0;\n}"
  },
  "2184": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Missing Coin Sum Queries.cpp",
    "summary": "Missing Coin Sum Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\n/* Fast Input and Output Template */\nchar _i[1<<24], _o[1<<10], __[20], _, _c; int _i0, _o0, _n;\n#define readio()    { fread(_i, 1, 1<<24, stdin); }\n#define writeio()   { fwrite(_o, 1, _o0, stdout); }\n#define scanu(x)    { for (x = _i[_i0++] & 15; 47 < (_ = _i[_i0++]); x = x * 10 + (_ & 15)); }\n#define putnumu(x)  { _ = 0; do __[_++] = x % 10 | '0'; while (x /= 10); while (_--) _o[_o0++] = __[_]; }\n#define putnl()     { _o[_o0++] = '\\n'; }\n/* End of Template */\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+2;\nconst int logC = 32, logN = 18;\nconst int INF = 0x3f3f3f3f;\n\nint N, Q, mn[logC][logN][maxN];\nll pre[logC][maxN];\n\nint layer(int x){\n    return 31 - __builtin_clz(x);\n}\n\nll sum(int l, int a, int b){\n    return pre[l][b] - pre[l][a-1];\n}\n\nint minimum(int l, int a, int b){\n    a--; b--;\n    int len = b-a+1;\n    int k = (int) floor(log2(len));\n    return min(mn[l][k][a], mn[l][k][b-(1<<k)+1]);\n}\n\nvoid init(){\n    scanu(N); scanu(Q);\n    for(int i = 1, x; i <= N; i++){\n        scanu(x);\n        int l = layer(x);\n        pre[l][i] = x;\n        for(int j = 0; j < logC; j++)\n            mn[j][0][i-1] = (j == l ? x : INF);\n    }\n\n    for(int l = 0; l < logC; l++){\n        for(int j = 1; j <= N; j++)\n            pre[l][j] += pre[l][j-1];\n\n        for(int i = 1; i < logN; i++)\n            for(int j = 0; j <= N-(1<<i); j++)\n                mn[l][i][j] = min(mn[l][i-1][j], mn[l][i-1][j+(1<<(i-1))]);\n    }\n}\n\nll query(int a, int b){\n    ll ans = 1;\n    for(int l = 0; l < logC && ans >= (1<<l); l++)\n        if(minimum(l, a, b) <= ans)\n            ans += sum(l, a, b);\n    return ans;\n}\n\nint main(){\n    readio();\n    init();\n    for(int q = 0, a, b; q < Q; q++){\n        scanu(a); scanu(b);\n        ll ans = query(a, b);\n        putnumu(ans);\n        putnl();\n    }\n    writeio();\n}\n"
  },
  "2185": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Prime Multiples.cpp",
    "summary": "Prime Multiples from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst double EPS = 0.001;\nconst int maxK = 20;\n\nint K;\nll N, cnt, a[maxK];\n\nint main(){\n    scanf(\"%lld %d\", &N, &K);\n    for(int i = 0; i < K; i++)\n        scanf(\"%lld\", &a[i]);\n\n    cnt = N;\n    double RHS = log(N) + EPS;\n    for(int mask = 0; mask < (1<<K); mask++){\n        bool odd = (__builtin_popcount(mask)&1);\n\n        ll prod = 1;\n        double LHS = 0.0;\n        for(int i = 0; i < K; i++){\n            if(mask&(1<<i)){\n                LHS += log(a[i]);\n                prod *= a[i];\n            }\n        }\n\n        if(LHS < RHS)\n            cnt += (odd ? 1 : -1) * (N/prod);\n    }\n\n    printf(\"%lld\\n\", cnt);\n}\n"
  },
  "2186": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Special Substrings.cpp",
    "summary": "Special Substrings from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, M;\nchar S[maxN];\nbool exists[26];\nmap<char,int> ch;\nmap<vector<int>,ll> dp;\n\nbool containsEach(vector<int> V){\n    for(int i = 0; i < (int) V.size(); i++)\n        if(V[i] <= 0)\n            return false;\n    return true;\n}\n\nint main(){\n    scanf(\" %s\", S);\n    N = (int) strlen(S);\n    for(int i = 0; i < N; i++){\n        int c = (int) (S[i] - 'a');\n        if(!exists[c]){\n            ch[S[i]] = M++;\n            exists[c] = true;\n        }\n    }\n\n    ll ans = 0;\n    vector<int> freq(M);\n    dp[freq]++;\n    for(int i = 0; i < N; i++){\n        int c = ch[S[i]];\n        freq[c]++;\n        if(containsEach(freq))\n            for(int j = 0; j < M; j++)\n                freq[j]--;\n        ans += dp[freq];\n        dp[freq]++;\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2187": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Bracket Sequences II.cpp",
    "summary": "Bracket Sequences II from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6+5;\nconst ll MOD = 1e9+7;\n\nchar S[maxN];\nint N, M, K;\nll tot, bad, fact[maxN], inv[maxN];\n\nll inverse(ll x){\n    ll res = 1;\n    ll b = MOD-2;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nll choose(int x, int y){\n    return (fact[x] * inv[y] % MOD) * inv[x-y] % MOD;\n}\n\nvoid init(){\n    fact[0] = inv[0] = 1;\n    for(int i = 1; i <= N; i++){\n        fact[i] = (fact[i-1] * i) % MOD;\n        inv[i] = (inv[i-1] * inverse(i)) % MOD;\n    }\n}\n\nint main(){\n    scanf(\"%d %s\", &N, S);\n    M = (int) strlen(S);\n    init();\n\n    int open = 0, closed = 0;\n    for(int i = 0; i < M; i++){\n        if(S[i] == '(')         open++;\n        else if(S[i] == ')')    closed++;\n\n        if(closed > open){\n            printf(\"0\\n\");\n            return 0;\n        }\n    }\n\n    if(N&1 || open > N/2){\n        printf(\"0\\n\");\n        return 0;\n    }\n\n    tot = choose(N-open-closed, N/2-open);\n    bad = choose(N-open-closed, N/2-open-1);\n    printf(\"%lld\\n\", ((tot-bad)%MOD+MOD)%MOD);\n}\n"
  },
  "2189": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Point Location Test.cpp",
    "summary": "Point Location Test from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nstruct Point {\n    int x, y;\n    void read(){ scanf(\"%d %d\", &x, &y); }\n    Point operator +(const Point& b) const { return Point{x+b.x, y+b.y}; }\n    Point operator -(const Point& b) const { return Point{x-b.x, y-b.y}; }\n    ll operator *(const Point& b) const { return (ll) x * b.y - (ll) y * b.x; }\n    void operator +=(const Point& b) { x += b.x; y += b.y; }\n    void operator -=(const Point &b) { x -= b.x; y -= b.y; }\n    void operator *=(const int k) { x *= k; y *= k; }\n\n    ll cross(const Point& b, const Point& c) const {\n        return (b - *this) * (c - *this);\n    }\n};\n\nint T;\nPoint P[3];\n\nint main(){\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        for(int i = 0; i < 3; i++)\n            P[i].read();\n\n        ll cross = P[0].cross(P[1], P[2]);\n        if(cross < 0)       printf(\"RIGHT\\n\");\n        else if(cross > 0)  printf(\"LEFT\\n\");\n        else                printf(\"TOUCH\\n\");\n    }\n}\n"
  },
  "2190": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Line Segment Intersection.cpp",
    "summary": "Line Segment Intersection from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nstruct Point {\n    int x, y;\n    void read(){ scanf(\"%d %d\", &x, &y); }\n    Point operator +(const Point& b) const { return Point{x+b.x, y+b.y}; }\n    Point operator -(const Point& b) const { return Point{x-b.x, y-b.y}; }\n    ll operator *(const Point& b) const { return (ll) x * b.y - (ll) y * b.x; }\n    void operator +=(const Point& b) { x += b.x; y += b.y; }\n    void operator -=(const Point &b) { x -= b.x; y -= b.y; }\n    void operator *=(const int k) { x *= k; y *= k; }\n\n    ll cross(const Point& b, const Point& c) const {\n        return (b - *this) * (c - *this);\n    }\n};\n\nint T;\nPoint P[4];\n\nvoid lineintersect(Point P1, Point P2, Point P3, Point P4){\n    // Parallel case\n    if((P2-P1) * (P4-P3) == 0){\n        // Collinear case, check bounding boxes\n        if(P1.cross(P2, P3) == 0){\n            for(int i = 0; i < 2; i++){\n                if(max(P1.x, P2.x) < min(P3.x, P4.x) || max(P1.y, P2.y) < min(P3.y, P4.y)){\n                    printf(\"NO\\n\");\n                    return;\n                }\n                swap(P1, P3);\n                swap(P2, P4);\n            }\n            printf(\"YES\\n\");\n            return;\n        }\n\n        // Non-collinear parallel lines never intersect\n        printf(\"NO\\n\");\n        return;\n    }\n\n    // Non-parallel case\n    for(int i = 0; i < 2; i++){\n        ll s1 = P1.cross(P2, P3);\n        ll s2 = P1.cross(P2, P4);\n        if((s1 < 0 && s2 < 0) || (s1 > 0 && s2 > 0)){\n            printf(\"NO\\n\");\n            return;\n        }\n        swap(P1, P3);\n        swap(P2, P4);\n    }\n\n    printf(\"YES\\n\");\n}\n\nint main(){\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        for(int i = 0; i < 4; i++)\n            P[i].read();\n        lineintersect(P[0], P[1], P[2], P[3]);\n    }\n}\n"
  },
  "2191": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Polygon Area.cpp",
    "summary": "Polygon Area from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1001;\n\nint N;\nll x[maxN], y[maxN], ans;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%lld %lld\", &x[i], &y[i]);\n    x[N] = x[0]; y[N] = y[0];\n\n    for(int i = 0; i < N; i++){\n        ans += x[i] * y[i+1];\n        ans -= y[i] * x[i+1];\n    }\n    printf(\"%lld\\n\", abs(ans));\n}\n"
  },
  "2192": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Point in Polygon.cpp",
    "summary": "Point in Polygon from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1001;\n\nstruct Point {\n    int x, y;\n    void read(){ scanf(\"%d %d\", &x, &y); }\n    Point operator +(const Point& b) const { return Point{x+b.x, y+b.y}; }\n    Point operator -(const Point& b) const { return Point{x-b.x, y-b.y}; }\n    ll operator *(const Point& b) const { return (ll) x * b.y - (ll) y * b.x; }\n    void operator +=(const Point& b) { x += b.x; y += b.y; }\n    void operator -=(const Point& b) { x -= b.x; y -= b.y; }\n    void operator *=(const int k) { x *= k; y *= k; }\n\n    ll cross(const Point& b, const Point& c) const {\n        return (b - *this) * (c - *this);\n    }\n};\n\nint N, M;\nPoint P[maxN];\n\nbool pointlineintersect(Point P1, Point P2, Point P3){\n    if(P2.cross(P1, P3) != 0)   return false;\n    return (min(P2.x, P3.x) <= P1.x && P1.x <= max(P2.x, P3.x))\n        && (min(P2.y, P3.y) <= P1.y && P1.y <= max(P2.y, P3.y));\n}\n\nvoid pointinpolygon(){\n    int cnt = 0;\n    bool boundary = false;\n    for(int i = 1; i <= N; i++){\n        int j = (i == N ? 1 : i+1);\n        if(pointlineintersect(P[0], P[i], P[j]))\n            boundary = true;\n\n        if(P[i].x <= P[0].x && P[0].x < P[j].x && P[0].cross(P[i], P[j]) < 0)       cnt++;\n        else if(P[j].x <= P[0].x && P[0].x < P[i].x && P[0].cross(P[j], P[i]) < 0)  cnt++;\n    }\n\n    if(boundary)    printf(\"BOUNDARY\\n\");\n    else if(cnt&1)  printf(\"INSIDE\\n\");\n    else            printf(\"OUTSIDE\\n\");\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++)\n        P[i].read();\n    for(int i = 0; i < M; i++){\n        P[0].read();\n        pointinpolygon();\n    }\n}\n"
  },
  "2193": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Polygon Lattice Points.cpp",
    "summary": "Polygon Lattice Points from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e5+5;\n\nint N;\nll area, boundary, inside, x[maxN], y[maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%lld %lld\", &x[i], &y[i]);\n    x[N] = x[0]; y[N] = y[0];\n\n    for(int i = 0; i < N; i++){\n        area += x[i] * y[i+1];\n        area -= y[i] * x[i+1];\n    }\n    area = abs(area);\n\n    for(int i = 0; i < N; i++){\n        if(x[i+1] == x[i])      boundary += abs(y[i+1]-y[i]);\n        else if(y[i+1] == y[i]) boundary += abs(x[i+1]-x[i]);\n        else boundary += __gcd(abs(x[i+1]-x[i]), abs(y[i+1]-y[i]));\n    }\n\n    printf(\"%lld %lld\\n\", (area+2-boundary)/2, boundary);\n}\n"
  },
  "2194": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Minimum Euclidean Distance.cpp",
    "summary": "Minimum Euclidean Distance from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<ll,ll> pll;\nconst int maxN = 2e5+1;\n\nint N;\nll best;\nbool isLeft[maxN];\npll P[maxN];\n\nll square(ll x){\n    return x*x;\n}\n\nll dist(pll A, pll B){\n    ll dx = A.first-B.first;\n    ll dy = A.second-B.second;\n    return square(dx) + square(dy);\n}\n\nvoid solve(vector<int> PX, vector<int> PY){\n    int len = PX.size();\n    if(len == 1)  return;\n\n    vector<int> LX, LY, RX, RY;\n    for(int i = 0; i < len; i++){\n        if(i < len/2){\n            LX.push_back(PX[i]);\n            isLeft[PX[i]] = true;\n        } else {\n            RX.push_back(PX[i]);\n            isLeft[PX[i]] = false;\n        }\n    }\n\n    for(int id : PY){\n        if(isLeft[id])  LY.push_back(id);\n        else            RY.push_back(id);\n    }\n\n    solve(LX, LY);\n    solve(RX, RY);\n\n    ll midX = P[LX.back()].first;\n    vector<int> stripe;\n    for(int id : PY)\n        if(square(P[id].first-midX) < best)\n            stripe.push_back(id);\n\n    for(int i = 0; i < (int) stripe.size(); i++)\n        for(int j = i+1; j < (int) stripe.size() && square(P[stripe[i]].second-P[stripe[j]].second) < best; j++)\n            best = min(best, dist(P[stripe[i]], P[stripe[j]]));\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    vector<int> sortedX, sortedY;\n    for(int i = 0, x, y; i < N; i++){\n        scanf(\"%d %d\", &x, &y);\n        P[i] = {x, y};\n        sortedX.push_back(i);\n        sortedY.push_back(i);\n    }\n    sort(sortedX.begin(), sortedX.end(), [](int A, int B){\n        return P[A].first < P[B].first;\n    });\n    sort(sortedY.begin(), sortedY.end(), [](int A, int B){\n        return P[A].second < P[B].second;\n    });\n\n    best = LLONG_MAX;\n    solve(sortedX, sortedY);\n    printf(\"%lld\\n\", best);\n}\n"
  },
  "2195": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Convex Hull.cpp",
    "summary": "Convex Hull from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+5;\n\nstruct Point {\n    int x, y;\n    void read(){ scanf(\"%d %d\", &x, &y); }\n    Point operator +(const Point& b) const { return Point{x+b.x, y+b.y}; }\n    Point operator -(const Point& b) const { return Point{x-b.x, y-b.y}; }\n    ll operator *(const Point& b) const { return (ll) x * b.y - (ll) y * b.x; }\n    bool operator <(const Point& b) const { return x == b.x ? y < b.y : x < b.x; }\n    void operator +=(const Point& b) { x += b.x; y += b.y; }\n    void operator -=(const Point &b) { x -= b.x; y -= b.y; }\n    void operator *=(const int k) { x *= k; y *= k; }\n\n    ll cross(const Point& b, const Point& c) const {\n        return (b - *this) * (c - *this);\n    }\n};\n\nint N, S;\nPoint P[maxN];\nvector<Point> hull;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        P[i].read();\n    sort(P, P+N);\n\n    for(int t = 0; t < 2; t++){\n        for(int i = 0; i < N; i++){\n            while((int) hull.size()-S >= 2){\n                Point P1 = hull[hull.size()-2];\n                Point P2 = hull[hull.size()-1];\n                if(P1.cross(P2, P[i]) <= 0) break;\n                hull.pop_back();\n            }\n            hull.push_back(P[i]);\n        }\n        hull.pop_back();\n        S = hull.size();\n        reverse(P, P+N);\n    }\n\n    printf(\"%d\\n\", S);\n    for(Point h : hull)\n        printf(\"%d %d\\n\", h.x, h.y);\n}\n"
  },
  "2205": {
    "difficulty": "Easy",
    "summary": "Print a Gray code sequence of n bits where consecutive strings differ in exactly one bit.",
    "crux": "The i-th Gray code is i xor (i shifted right by one).",
    "explanation": [
      "The binary-reflected Gray code has a compact formula: g=i^(i>>1). Consecutive integers change a suffix in binary, and the xor transform turns that into one flipped bit.",
      "Print each value padded to n bits."
    ],
    "timeComplexity": "O(n 2^n) for output.",
    "memoryComplexity": "O(1) besides output.",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    for (int i = 0; i < (1 << n); ++i) {\n        int g = i ^ (i >> 1);\n        for (int bit = n - 1; bit >= 0; --bit) {\n            cout << ((g >> bit) & 1);\n        }\n        cout << '\\n';\n    }\n    return 0;\n}"
  },
  "2206": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Pizzeria Queries.cpp",
    "summary": "Pizzeria Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1, SIZE = 4*maxN;\nconst int INF = 0x3f3f3f3f;\n\nint N, Q, p[maxN], mp[maxN], lo[SIZE], hi[SIZE], mn[2][SIZE];\n\nvoid pull(int i){\n    mn[0][i] = min(mn[0][2*i], mn[0][2*i+1]);\n    mn[1][i] = min(mn[1][2*i], mn[1][2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%d\", &p[l]);\n        mn[0][i] = l+p[l];\n        mn[1][i] = (N-l+1)+p[l];\n        mp[l] = i;\n        return;\n    }\n    int m = (l+r)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid update(int idx, int val){\n    int i = mp[idx];\n    mn[0][i] = idx+val;\n    mn[1][i] = (N-idx+1)+val;\n    i >>= 1;\n    while(i){\n        pull(i);\n        i >>= 1;\n    }\n}\n\nint query(int i, int t, int l, int r){\n    if(l > hi[i] || r < lo[i])      return INF;\n    if(l <= lo[i] && hi[i] <= r)    return mn[t][i];\n\n    int left = query(2*i, t, l, r);\n    int right = query(2*i+1, t, l, r);\n    return min(left, right);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    init(1, 1, N);\n    for(int q = 0, t, k, x; q < Q; q++){\n        scanf(\"%d %d\", &t, &k);\n        if(t == 1){\n            scanf(\"%d\", &x);\n            update(k, x);\n        } else if(t == 2){\n            int left = query(1, 1, 1, k);\n            int right = query(1, 0, k, N);\n            printf(\"%d\\n\", min(left-(N-k+1), right-k));\n        }\n    }\n}\n"
  },
  "2207": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Grundy's Game.cpp",
    "summary": "Grundy's Game from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e6+1;\n\n/**\n * A036685\n * Retrivied from https://oeis.org/A036685\n */\n\nint T, lose[42] = { 0, 1, 2, 4, 7, 10, 20, 23, 26, 50, 53, 270, 273, 276, 282, 285, 288, 316, 334, 337, 340, 346, 359, 362, 365, 386, 389, 392, 566, 630, 633, 636, 639, 673, 676, 682, 685, 923, 926, 929, 932, 1222 };\nbool b[maxN];\n\nvoid init(){\n    for(int x : lose)\n        b[x] = true;\n}\n\nint main(){\n    init();\n    scanf(\"%d\", &T);\n    for(int t = 0, N; t < T; t++){\n        scanf(\"%d\", &N);\n        printf(\"%s\\n\", b[N] ? \"second\" : \"first\");\n    }\n}\n"
  },
  "2208": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Another Game.cpp",
    "summary": "Another Game from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint T, N, x;\nbool even;\n\nint main(){\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        scanf(\"%d\", &N);\n        even = true;\n        for(int i = 0; i < N; i++){\n            scanf(\"%d\", &x);\n            even &= !(x&1);\n        }\n        printf(\"%s\\n\", even ? \"second\" : \"first\");\n    }\n}\n"
  },
  "2209": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Counting Necklaces.cpp",
    "summary": "Counting Necklaces from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nint N, M;\nll ans;\n\nll fastpow(ll a, ll b){\n    ll res = 1;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int k = 0; k < N; k++)\n        ans = (ans + fastpow(M, __gcd(k, N))) % MOD;\n    ans = (ans * fastpow(N, MOD-2)) % MOD;\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2210": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Counting Grids.cpp",
    "summary": "Counting Grids from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\n\nll N, A, B, C;\n\nll fastpow(ll a, ll b){\n    ll res = 1;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%lld\", &N);\n    A = N * N;\n    B = (A+3*(N&1))/4;\n    C = (A+(N&1))/2;\n    printf(\"%lld\\n\", ((fastpow(2, A)+2*fastpow(2, B)+fastpow(2, C))*fastpow(4,MOD-2))%MOD);\n}\n"
  },
  "2214": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Construction Problems/Inverse Inversions.cpp",
    "summary": "Inverse Inversions from the official CSES Construction Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Construction Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6+1;\n\nint N, idx, ans[maxN];\nll K;\ndeque<int> DQ;\n\nint main(){\n    scanf(\"%d %lld\", &N, &K);\n    for(int i = 1; i <= N; i++)\n        DQ.push_back(i);\n\n    for(int k = N-1; k >= 0; k--){\n        if(k <= K){\n            ans[++idx] = DQ.back();\n            DQ.pop_back();\n            K -= k;\n        } else {\n            ans[++idx] = DQ.front();\n            DQ.pop_front();\n        }\n    }\n\n    for(int i = 1; i <= idx; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==idx]);\n}\n"
  },
  "2215": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Construction Problems/Monotone Subsequences.cpp",
    "summary": "Monotone Subsequences from the official CSES Construction Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Construction Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint N, K;\n\nvoid solve(){\n    scanf(\"%d %d\", &N, &K);\n    if(K*K < N){\n        printf(\"IMPOSSIBLE\\n\");\n        return;\n    }\n\n    vector<int> ans;\n    int l = 1, r = K;\n    while(true){\n        for(int i = r; i >= l; i--)\n            ans.push_back(i);\n        if(r == N)  break;\n        l = r+1;\n        r = min(r+K, N);\n    }\n\n    for(int i = 0; i < N; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==N-1]);\n}\n\nint main(){\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        solve();\n    }\n}\n"
  },
  "2216": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Collecting Numbers.cpp",
    "summary": "Collecting Numbers from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, x, cnt, pos[maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &x);\n        pos[x] = i;\n    }\n\n    cnt = 1;\n    for(int i = 2; i <= N; i++)\n        if(pos[i-1] > pos[i])\n            cnt++;\n    printf(\"%d\\n\", cnt);\n}\n"
  },
  "2217": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Collecting Numbers II.cpp",
    "summary": "Collecting Numbers II from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nint N, M, cnt, x[maxN], pos[maxN];\n\nvoid update(int a, int b){\n    if(pos[x[a]-1] <= pos[x[a]] && b < pos[x[a]-1]) cnt++;\n    if(pos[x[a]-1] > pos[x[a]] && b >= pos[x[a]-1]) cnt--;\n    if(pos[x[a]+1] >= pos[x[a]] && b > pos[x[a]+1]) cnt++;\n    if(pos[x[a]+1] < pos[x[a]] && b <= pos[x[a]+1]) cnt--;\n    pos[x[a]] = b;\n\n    if(pos[x[b]-1] <= pos[x[b]] && a < pos[x[b]-1]) cnt++;\n    if(pos[x[b]-1] > pos[x[b]] && a >= pos[x[b]-1]) cnt--;\n    if(pos[x[b]+1] >= pos[x[b]] && a > pos[x[b]+1]) cnt++;\n    if(pos[x[b]+1] < pos[x[b]] && a <= pos[x[b]+1]) cnt--;\n    pos[x[b]] = a;\n\n    swap(x[a], x[b]);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &x[i]);\n        pos[x[i]] = i;\n    }\n    pos[N+1] = N+1;\n\n    cnt = 1;\n    for(int i = 1, ptr = 0; i <= N; i++){\n        if(ptr > pos[i])\n            cnt++;\n        ptr = pos[i];\n    }\n\n    for(int i = 0, a, b; i < M; i++){\n        scanf(\"%d %d\", &a, &b);\n        update(a, b);\n        printf(\"%d\\n\", cnt);\n    }\n}\n"
  },
  "2220": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Counting Numbers.cpp",
    "summary": "Counting Numbers from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 20;\n\nbool tight[maxN];\nll dp[10][maxN];\n\nll solve(ll x){\n    if(x <= 10) return x;\n\n    vector<int> D;\n    memset(dp, 0, sizeof(dp));\n    memset(tight, 0, sizeof(tight));\n    for(int i = 0; x; i++){\n        D.push_back(x%10);\n        x /= 10;\n    }\n    reverse(D.begin(), D.end());\n    int N = (int) D.size();\n\n    tight[0] = true;\n    for(int i = 1; i < N; i++)\n        tight[i] = tight[i-1] && (D[i] != D[i-1]);\n    for(int d = 1; d < D[0]; d++)\n        dp[d][0] = 1;\n\n    for(int i = 1; i < N; i++){\n        // Prefix [0..i-1] is same as X\n        if(tight[i-1])\n            for(int d = 0; d < D[i]; d++)\n                if(d != D[i-1])\n                    dp[d][i]++;\n\n        // Prefix [0..i-1] is all leading zeros\n        for(int d = 1; d <= 9; d++)\n            dp[d][i]++;\n\n        //  All other cases\n        for(int d1 = 0; d1 <= 9; d1++)\n            for(int d2 = 0; d2 <= 9; d2++)\n                if(d1 != d2)\n                    dp[d2][i] += dp[d1][i-1];\n    }\n\n    ll cnt = tight[N-1];\n    for(int d = 0; d <= 9; d++)\n        cnt += dp[d][N-1];\n    return cnt;\n}\n\nint main(){\n    ll a, b;\n    scanf(\"%lld %lld\", &a, &b);\n    printf(\"%lld\\n\", solve(b) - solve(a-1));\n}\n"
  },
  "2228": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Counting Sequences.cpp",
    "summary": "Counting Sequences from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6+1;\nconst ll MOD = 1e9+7;\n\nint N, K;\nll fac[maxN], inv[maxN];\n\nll fastpow(ll x, ll b){\n    ll res = 1;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid init_choose(){\n    fac[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fac[i] = (fac[i-1] * i) % MOD;\n        inv[i] = fastpow(fac[i], MOD-2);\n    }\n}\n\nll choose(int n, int k){\n    if(k < 0 || k > n)  return 0;\n    return fac[n] * inv[k] % MOD * inv[n-k] % MOD;\n}\n\nll T(int n, int k){\n    ll sum = 0;\n    for(int j = 0; j <= k; j++){\n        ll a = (j&1 ? -1 : 1);\n        ll b = choose(k, j);\n        ll c = fastpow(k-j, n);\n        ll term = (a * b % MOD * c % MOD + MOD) % MOD;\n        sum = (sum + term) % MOD;\n    }\n    return sum;\n}\n\nint main(){\n    init_choose();\n    scanf(\"%d %d\", &N, &K);\n    printf(\"%lld\\n\", T(N, K));\n}\n"
  },
  "2229": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Permutation Inversions.cpp",
    "summary": "Permutation Inversions from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 501;\nconst int maxK = maxN*(maxN-1)/2;\nconst ll MOD = 1e9+7;\n\nint N, K;\nll dp[maxN][maxK];\n\nvoid init(){\n    for(int i = 1; i < maxN; i++){\n        int r = i*(i-1)/2;\n        dp[i][0] = dp[i][r] = 1;\n        for(int j = 1; j <= r/2; j++){\n            dp[i][j] = (dp[i-1][j] + dp[i][j-1]) % MOD;\n            if(j-i >= 0)\n                dp[i][j] = (dp[i][j] - dp[i-1][j-i] + MOD) % MOD;\n        }\n        for(int j = r/2+1; j < r; j++)\n            dp[i][j] = dp[i][r-j];\n    }\n}\n\nint main(){\n    init();\n    scanf(\"%d %d\", &N, &K);\n    printf(\"%lld\\n\", dp[N][K]);\n}\n"
  },
  "2413": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Counting Towers.cpp",
    "summary": "Counting Towers from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e6;\nconst ll MOD = 1e9+7;\n\nint T, N;\nll dp[maxN+1];\n\nint main(){\n    dp[1] = 2;\n    dp[2] = 8;\n    for(int i = 3; i <= maxN; i++)\n        dp[i] = ((6*dp[i-1] - 7*dp[i-2]) % MOD + MOD) % MOD;\n\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        scanf(\"%d\", &N);\n        printf(\"%lld\\n\", dp[N]);\n    }\n}\n"
  },
  "2414": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/List of Sums.cpp",
    "summary": "List of Sums from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 101, maxM = 4951;\n\nint N, M;\nmultiset<ll> Bvals;\nll A[maxN], B[maxM];\n\nbool check(ll a0){\n    A[0] = a0;\n    Bvals.clear();\n    for(int i = 0; i < M; i++)\n        Bvals.insert(B[i]);\n\n    for(int i = 1; i < N; i++){\n        for(int j = 0; j < i-1; j++){\n            if(Bvals.find(A[j]+A[i-1]) == Bvals.end())\n                return false;\n            Bvals.erase(Bvals.lower_bound(A[j]+A[i-1]));\n        }\n        A[i] = *Bvals.begin() - A[0];\n    }\n\n    // Confirm that the last element, A[N-1], works. We desire\n    // the sum with the other A[i] to produce the remaining Bvals\n    for(int j = 0; j < N-1; j++){\n        if(Bvals.find(A[j]+A[N-1]) == Bvals.end())\n            return false;\n        Bvals.erase(Bvals.lower_bound(A[j]+A[N-1]));\n    }\n\n    return true;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    M = N*(N-1)/2;\n    for(int i = 0; i < M; i++)\n        scanf(\"%lld\", &B[i]);\n    sort(B, B+M);\n\n    for(int i = 1; i < M; i++){\n        ll a0 = (B[0] + B[1] - B[i])/2;\n        if(1 <= a0 && a0 <= B[0]/2 && check(a0)){\n            for(int j = 0; j < N; j++)\n                printf(\"%lld%c\", A[j], (\" \\n\")[j==N-1]);\n            return 0;\n        }\n    }\n\n    printf(\"IMPOSSIBLE\\n\");\n}\n"
  },
  "2415": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Functional Graph Distribution.cpp",
    "summary": "Functional Graph Distribution from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 5001;\nconst ll MOD = 1e9+7;\n\nint N;\nll pown[maxN], fac[maxN], inv[maxN], S[maxN][maxN];\n\nll inverse(ll x){\n    ll res = 1;\n    ll b = MOD-2;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid init_powers(){\n    pown[0] = 1;\n    for(int i = 1; i < maxN; i++)\n        pown[i] = (pown[i-1] * N) % MOD;\n}\n\nvoid init_choose(){\n    fac[0] = inv[0] = 1;\n    for(int i = 1; i < maxN; i++){\n        fac[i] = (fac[i-1] * i) % MOD;\n        inv[i] = inverse(fac[i]);\n    }\n}\n\nvoid init_stirling(){\n    S[1][1] = 1;\n    for(int n = 2; n < maxN; n++)\n        for(int k = 1; k <= n; k++)\n            S[n][k] = (S[n-1][k-1] - (n-1) * S[n-1][k]) % MOD;\n}\n\nll choose(int n, int k){\n    if(k < 0 || k > n)  return 0;\n    return fac[n] * inv[k] % MOD * inv[n-k] % MOD;\n}\n\nll stirling1(int n, int k){\n    return abs(S[n][k]);\n}\n\nll T(int n, int k){\n    ll sum = 0;\n    for(int j = 0; j <= n-1; j++){\n        ll a = choose(n-1, j);\n        ll b = pown[n-1-j];\n        ll c = stirling1(j+1, k);\n        sum += a * b % MOD * c % MOD;\n        sum %= MOD;\n    }\n    return sum;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    init_powers();\n    init_choose();\n    init_stirling();\n    for(int k = 1; k <= N; k++)\n        printf(\"%lld\\n\", T(N, k));\n}\n"
  },
  "2416": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Increasing Array Queries.cpp",
    "summary": "Increasing Array Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+1;\nconst int SIZE = 4*maxN;\n\nint N, Q, lo[SIZE], hi[SIZE];\nll a[maxN], ass[SIZE], mx[SIZE], sm[SIZE], ans[maxN];\nvector<pii> queries[maxN];\n\nint len(int i){\n    return hi[i]-lo[i]+1;\n}\n\nvoid assign(int i, ll val){\n    ass[i] = mx[i] = val;\n    sm[i] = val * len(i);\n}\n\nvoid push(int i){\n    if(ass[i]){\n        assign(2*i, ass[i]);\n        assign(2*i+1, ass[i]);\n        ass[i] = 0;\n    }\n}\n\nvoid pull(int i){\n    sm[i] = sm[2*i] + sm[2*i+1];\n    mx[i] = max(mx[2*i], mx[2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        sm[i] = a[l];\n        return;\n    }\n    int m = (l+r)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid update(int i, int l, int r, ll val){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        assign(i, val);\n        return;\n    }\n\n    push(i);\n    update(2*i, l, r, val);\n    update(2*i+1, l, r, val);\n    pull(i);\n}\n\nint orderOf(int i, int l, int val){\n    if(lo[i] == hi[i])                  return lo[i];\n    push(i);\n    int idx = -1;\n    if(hi[2*i] <= l || mx[2*i] < val)   idx = orderOf(2*i+1, l, val);\n    else                                idx = orderOf(2*i, l, val);\n    pull(i);\n    return idx;\n}\n\nll sum(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return 0;\n    if(l <= lo[i] && hi[i] <= r)    return sm[i];\n\n    push(i);\n    ll left = sum(2*i, l, r);\n    ll right = sum(2*i+1, l, r);\n    pull(i);\n\n    return left+right;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%lld\", &a[i]);\n\n    init(1, 1, N);\n    for(int q = 0, l, r; q < Q; q++){\n        scanf(\"%d %d\", &l, &r);\n        queries[l].push_back({r, q});\n    }\n\n    for(int i = 2; i <= N; i++) a[i] += a[i-1];\n    for(int l = N; l >= 1; l--){\n        int val = a[l]-a[l-1];\n        int modifyR = (mx[1] < val ? N+1 : orderOf(1, l, val));\n        update(1, l, modifyR-1, val);\n        for(pii q : queries[l]){\n            int r = q.first;\n            int id = q.second;\n            ans[id] = sum(1, l, r) - (a[r]-a[l-1]);\n        }\n    }\n\n    for(int i = 0; i < Q; i++)\n        printf(\"%lld\\n\", ans[i]);\n}\n"
  },
  "2417": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Counting Coprime Pairs.cpp",
    "summary": "Counting Coprime Pairs from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxX = 1e6+1;\n\nll ans;\nint N, dp[maxX];\nbool b[maxX];\nvector<int> primes;\n\nvoid init(){\n    fill(b+2, b+maxX, true);\n    for(int i = 2; i*i < maxX; i++)\n        if(b[i])\n            for(int j = i*i; j < maxX; j += i)\n                b[j] = false;\n    for(int i = 2; i < maxX; i++)\n        if(b[i])\n            primes.push_back(i);\n}\n\nvoid compute(int x){\n    vector<int> pf;\n    for(int p : primes){\n        if(x == 1)  break;\n        else if(b[x]){\n            pf.push_back(x);\n            break;\n        }\n\n        if(x % p)   continue;\n        pf.push_back(p);\n        while(x % p == 0)\n            x /= p;\n    }\n\n    int K = (int) pf.size();\n    for(int mask = 0; mask < (1<<K); mask++){\n        int mu = 1;\n        for(int i = 0; i < K; i++)\n            if(mask&(1<<i))\n                mu *= pf[i];\n\n        int k = __builtin_popcount(mask);\n        ans += (k&1 ? -dp[mu] : dp[mu]);\n        dp[mu]++;\n    }\n}\n\nint main(){\n    init();\n    scanf(\"%d\", &N);\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        compute(x);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2419": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Bitwise Operations/Xor Pyramid Peak.cpp",
    "summary": "Xor Pyramid Peak from the official CSES Bitwise Operations section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Bitwise Operations pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+5;\n\nint N, D, a, xum;\n\nint two_divisibility(int x){\n    int res = 0;\n    while(x){\n        x >>= 1;\n        res += x;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    D = two_divisibility(N-1);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &a);\n        int d1 = two_divisibility(i);\n        int d2 = two_divisibility(N-i-1);\n        if(D - d1 - d2 == 0)\n            xum ^= a;\n    }\n    printf(\"%d\\n\", xum);\n}\n"
  },
  "2420": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/String Algorithms/Palindrome Queries.cpp",
    "summary": "Palindrome Queries from the official CSES String Algorithms section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted String Algorithms pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\nconst ll p[2] = {31, 37};\nconst int maxN = 2e5+5;\n\nchar S[maxN];\nint N, K;\nll pows[2][maxN], invs[2][maxN], F[2], B[2], ds[2][2][maxN];\n\nll inverse(ll x){\n    ll res = 1;\n    ll b = MOD-2;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid update(int pt, int t, int idx, ll val){\n    val %= MOD; val += MOD; val %= MOD;\n    for(int i = idx+1; i < maxN; i += -i&i)\n        ds[pt][t][i] = (ds[pt][t][i] + val) % MOD;\n}\n\nll query(int pt, int t, int idx){\n    if(idx < 0) return 0;\n    ll sum = 0;\n    for(int i = idx+1; i > 0; i -= -i&i)\n        sum = (sum + ds[pt][t][i]) % MOD;\n    return sum;\n}\n\nvoid init(){\n    for(int t = 0; t < 2; t++){\n        pows[t][0] = invs[t][0] = 1;\n        for(int i = 1; i < maxN; i++){\n            pows[t][i] = (pows[t][i-1] * p[t]) % MOD;\n            invs[t][i] = inverse(pows[t][i]);\n        }\n        update(t, 0, 0, (int) (S[0]-'a'+1) * pows[t][N-1]);\n        update(t, 1, 0, (int) (S[0]-'a'+1));\n        for(int i = 1; i < N; i++){\n            int c = (int) (S[i]-'a'+1);\n            update(t, 0, i, c * pows[t][N-i-1]);\n            update(t, 1, i, c * pows[t][i]);\n        }\n    }\n}\n\nvoid modify(int a, char c){\n    int newchar = (int) (c - 'a' + 1);\n    int oldchar = (int) (S[a] - 'a' + 1);\n    for(int t = 0; t < 2; t++){\n        update(t, 0, a, -oldchar * pows[t][N-a-1]);\n        update(t, 0, a, newchar * pows[t][N-a-1]);\n        update(t, 1, a, -oldchar * pows[t][a]);\n        update(t, 1, a, newchar * pows[t][a]);\n    }\n    S[a] = c;\n}\n\nbool palindrome(int a, int b){\n    for(int t = 0; t < 2; t++){\n        F[t] = (query(t, 0, b) - query(t, 0, a-1) + MOD) % MOD;\n        F[t] = (F[t] * invs[t][N-b-1]) % MOD;\n        B[t] = (query(t, 1, b) - query(t, 1, a-1) + MOD) % MOD;\n        B[t] = (B[t] * invs[t][a]) % MOD;\n    }\n    return F[0] == B[0] && F[1] == B[1];\n}\n\nint main(){\n    scanf(\"%d %d %s\", &N, &K, S);\n\n    init();\n    for(int i = 0, t, a, b; i < K; i++){\n        char c;\n        scanf(\"%d\", &t);\n        if(t == 1){\n            scanf(\"%d %c\", &a, &c);\n            modify(a-1, c);\n        } else if(t == 2){\n            scanf(\"%d %d\", &a, &b);\n            printf(\"%s\\n\", palindrome(a-1, b-1) ? \"YES\" : \"NO\");\n        }\n    }\n}\n"
  },
  "2422": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Multiplication Table.cpp",
    "summary": "Multiplication Table from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nll N;\n\nll f(ll x){\n    ll cnt = 0;\n    for(ll i = 1; i <= N; i++)\n        cnt += min(N, x/i);\n    return cnt;\n}\n\nint main(){\n    scanf(\"%lld\", &N);\n    ll lo = 0, hi = N*N;\n    while(hi-lo > 1){\n        ll mid = lo + (hi-lo)/2;\n        if(f(mid) < (N*N+1)/2)  lo = mid;\n        else                    hi = mid;\n    }\n    printf(\"%lld\\n\", lo+1);\n}\n"
  },
  "2425": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Stack Weights.cpp",
    "summary": "Stack Weights from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1, SIZE = 4*maxN;\nconst int INF = 0x3f3f3f3f;\n\nint N, lo[SIZE], hi[SIZE], delta[SIZE], mx[SIZE], mn[SIZE];\n\nvoid push(int i){\n    if(delta[i] != 0){\n        delta[2*i] += delta[i];\n        delta[2*i+1] += delta[i];\n        delta[i] = 0;\n    }\n}\n\nvoid pull(int i){\n    mn[i] = min(mn[2*i]+delta[2*i], mn[2*i+1]+delta[2*i+1]);\n    mx[i] = max(mx[2*i]+delta[2*i], mx[2*i+1]+delta[2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r)  return;\n    int m = l+(r-l)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid increment(int i, int l, int r, int v){\n    if(l > hi[i] || r < lo[i])  return;\n    if(l <= lo[i] && hi[i] <= r){\n        delta[i] += v; return;\n    }\n\n    push(i);\n    increment(2*i, l, r, v);\n    increment(2*i+1, l, r, v);\n    pull(i);\n}\n\nint minimum(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return INF;\n    if(l <= lo[i] && hi[i] <= r)    return mn[i]+delta[i];\n\n    push(i);\n    int lmin = minimum(2*i, l, r);\n    int rmin = minimum(2*i+1, l, r);\n    pull(i);\n\n    return min(lmin, rmin);\n}\n\nint maximum(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return -INF;\n    if(l <= lo[i] && hi[i] <= r)    return mx[i]+delta[i];\n\n    push(i);\n    int lmax = maximum(2*i, l, r);\n    int rmax = maximum(2*i+1, l, r);\n    pull(i);\n\n    return max(lmax, rmax);\n}\n\nvoid place_coin(int c, int s){\n    int v = (s == 1 ? -1 : 1);\n    increment(1, 1, c, v);\n}\n\nchar query_stacks(){\n    int totmin = minimum(1, 1, N);\n    int totmax = maximum(1, 1, N);\n    if(totmin >= 0 && totmax <= 0)  return '?';\n    else if(totmin >= 0)            return '<';\n    else if(totmax <= 0)            return '>';\n    else                            return '?';\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    init(1, 1, N);\n    for(int i = 0, c, s; i < N; i++){\n        scanf(\"%d %d\", &c, &s);\n        place_coin(c, s);\n        printf(\"%c\\n\", query_stacks());\n    }\n}\n"
  },
  "2426": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Programmers and Artists.cpp",
    "summary": "Programmers and Artists from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+5;\n\nint N, A, B;\npii cand[maxN];\n\nmultiset<int> initial_artist_set(){\n    vector<int> all;\n    for(int i = A; i < N; i++)\n        all.push_back(cand[i].second);\n    sort(all.begin(), all.end());\n\n    reverse(all.begin(), all.end());\n    multiset<int> best;\n    for(int i = 0; i < B; i++)\n        best.insert(all[i]);\n    return best;\n}\n\nint main(){\n    scanf(\"%d %d %d\", &A, &B, &N);\n    for(int i = 0, x, y; i < N; i++){\n        scanf(\"%d %d\", &x, &y);\n        cand[i] = {x, y};\n    }\n    sort(cand, cand+N, [](const pii a, const pii b){\n        return a.first == b.first ? a.second < b.second : a.first > b.first;\n    });\n\n    ll pref = 0;\n    priority_queue<int> prefix_deltas;\n    for(int i = 0; i < A; i++){\n        pref += cand[i].first;\n        prefix_deltas.push(cand[i].second - cand[i].first);\n    }\n\n    multiset<int> remaining_art = initial_artist_set();\n    ll suf = accumulate(remaining_art.begin(), remaining_art.end(), 0LL);\n\n    ll ans = pref + suf;\n    for(int i = A; i < A+B; i++){\n        const int x = cand[i].first;\n        const int y = cand[i].second;\n        pref += x;\n\n        prefix_deltas.push(y - x);\n        pref += prefix_deltas.top();\n        prefix_deltas.pop();\n\n        auto worst_artist = remaining_art.lower_bound(y);\n        int art_value = *worst_artist;\n        remaining_art.erase(worst_artist);\n        suf -= art_value;\n\n        ans = max(ans, pref + suf);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2428": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Distinct Values Subarrays II.cpp",
    "summary": "Distinct Values Subarrays II from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+5;\n\nint N, K, x[maxN];\nmap<int,int> freq;\nll ans;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &x[i]);\n\n    int unique = 0;\n    int r = 0;\n    for(int l = 1; l <= N; l++){\n        while(r < N && (freq[x[r+1]] >= 1 || unique < K)){\n            r++;\n            freq[x[r]]++;\n            if(freq[x[r]] == 1)\n                unique++;\n        }\n\n        ans += (r-l+1);\n\n        freq[x[l]]--;\n        if(!freq[x[l]])\n            unique--;\n    }\n\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2429": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Counting Problems/Grid Completion.cpp",
    "summary": "Grid Completion from the official CSES Counting Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Counting Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll MOD = 1e9+7;\nconst int maxN = 505;\n\nint N, p[maxN], q[maxN], C[6];\nbool inp[maxN], inq[maxN];\nchar S[maxN];\nll fact[maxN], inv[maxN];\n\nll inverse(ll x){\n    ll res = 1;\n    ll b = MOD-2;\n    while(b){\n        if(b&1) res = (res * x) % MOD;\n        x = (x * x) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nll choose(int x, int y){\n    return (fact[x] * inv[y] % MOD) * inv[x-y] % MOD;\n}\n\nvoid init(){\n    fact[0] = inv[0] = 1;\n    for(int i = 1; i <= N; i++){\n        fact[i] = (fact[i-1] * i) % MOD;\n        inv[i] = (inv[i-1] * inverse(i)) % MOD;\n    }\n}\n\nll f(int i, int j, int k){\n    ll res = (choose(C[0], i)\n            * choose(C[1], j) % MOD\n            * choose(C[2], k) % MOD\n            * choose(C[3], i) % MOD);\n\n    res = (res * fact[i] % MOD\n               * fact[C[4]-i-j] % MOD\n               * fact[C[5]-i-k] % MOD);\n\n    if((i+j+k) % 2 == 1)\n        res = (MOD - res);\n\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    init();\n    for(int i = 0; i < N; i++){\n        scanf(\" %s\", S);\n        p[i] = q[i] = -1;\n        for(int j = 0; j < N; j++){\n            if(S[j] == 'A') { p[i] = j; inp[j] = true; }\n            if(S[j] == 'B') { q[i] = j; inq[j] = true; }\n        }\n    }\n\n    for(int i = 0; i < N; i++){\n        if(p[i] == -1 && q[i] == -1)                C[0]++;\n        if(p[i] == -1 && q[i] != -1 && !inp[q[i]])  C[1]++;\n        if(p[i] != -1 && q[i] == -1 && !inq[p[i]])  C[2]++;\n    }\n\n    for(int i = 0; i < N; i++){\n        if(!inp[i] && !inq[i])  C[3]++;\n        if(!inp[i])             C[4]++;\n        if(!inq[i])             C[5]++;\n    }\n\n    ll ans = 0;\n    for(int i = 0; i <= min(C[0], C[3]); i++)\n        for(int j = 0; j <= C[1]; j++)\n            for(int k = 0; k <= C[2]; k++)\n                ans = (ans + f(i, j, k)) % MOD;\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "2431": {
    "difficulty": "Medium",
    "summary": "For each query k, find the k-th digit in the infinite string 123456789101112...",
    "crux": "Skip whole blocks by digit length, then index into the exact number that contains the requested digit.",
    "explanation": [
      "There are 9 one-digit numbers, 90 two-digit numbers, 900 three-digit numbers, and so on. Subtract complete blocks until k lands inside one block.",
      "Inside a d-digit block, zero-index k. The number offset is k / d and the digit offset is k % d."
    ],
    "timeComplexity": "O(log k) per query.",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nlong long power10(int exp) {\n    long long value = 1;\n    while (exp--) value *= 10;\n    return value;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int q;\n    cin >> q;\n    while (q--) {\n        long long k;\n        cin >> k;\n        --k;\n\n        int digits = 1;\n        long long count = 9;\n        while (k >= count * digits) {\n            k -= count * digits;\n            ++digits;\n            count *= 10;\n        }\n\n        long long number = power10(digits - 1) + k / digits;\n        string s = to_string(number);\n        cout << s[k % digits] << '\\n';\n    }\n    return 0;\n}"
  },
  "2432": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems II/Grid Puzzle I.cpp",
    "summary": "Grid Puzzle I from the official CSES Additional Problems II section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems II pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 105, maxM = 2605;\nconst int INF = 0x3f3f3f3f;\n\nint N, rowTot, colTot, edgeID, p[maxN], cap[maxN][maxN];\nbool vis[maxM];\nvector<int> path, F[maxN];\nvector<pii> G[maxN];\n\nint bfs(int s = 0, int t = 2*N+1){\n    fill(p, p+2*N+2, -1);\n    p[s] = -2;\n\n    queue<pii> Q;\n    Q.push({s, INF});\n    while(!Q.empty()){\n        int u = Q.front().first;\n        int f = Q.front().second;\n        Q.pop();\n\n        for(int v : F[u]){\n            if(p[v] == -1 && cap[u][v]){\n                p[v] = u;\n                int aug = min(f, cap[u][v]);\n                if(v == t)  return aug;\n                Q.push({v, aug});\n            }\n        }\n    }\n\n    return 0;\n}\n\nvoid dfs(int u = 0){\n    path.push_back(u);\n    if(u == N)  return;\n    for(pii e : G[u]){\n        int v = e.first;\n        int id = e.second;\n        if(cap[u][v] == 0 && !vis[id]){\n            vis[id] = true;\n            dfs(v);\n            return;\n        }\n    }\n}\n\nint maxflow(int s = 0, int t = 2*N+1){\n    int flow = 0, aug = 0;\n    while(aug = bfs()){\n        flow += aug;\n        int u = t;\n        while(u != s){\n            int v = p[u];\n            cap[v][u] -= aug;\n            cap[u][v] += aug;\n            u = v;\n        }\n    }\n    return flow;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 1, c; i <= N; i++){\n        scanf(\"%d\", &c);\n        G[0].push_back({i, ++edgeID});\n        F[0].push_back(i);\n        F[i].push_back(0);\n        cap[0][i] += c;\n        rowTot += c;\n    }\n    for(int i = N+1, c; i <= 2*N; i++){\n        scanf(\"%d\", &c);\n        G[i].push_back({2*N+1, ++edgeID});\n        F[i].push_back(2*N+1);\n        F[2*N+1].push_back(i);\n        cap[i][2*N+1] += c;\n        colTot += c;\n    }\n    for(int i = 1; i <= N; i++){\n        for(int j = N+1; j <= 2*N; j++){\n            G[i].push_back({j, ++edgeID});\n            F[i].push_back(j);\n            F[j].push_back(i);\n            cap[i][j]++;\n        }\n    }\n\n    int K = maxflow();\n    if(rowTot != colTot || K != rowTot){\n        printf(\"-1\\n\");\n        return 0;\n    }\n\n    for(int i = 1; i <= N; i++){\n        for(int j = 1; j <= N; j++)\n            printf(\"%c\", (cap[i][j+N] ? '.' : 'X'));\n        printf(\"\\n\");\n    }\n}\n"
  },
  "3111": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Advanced Graph Problems/Transfer Speeds Sum.cpp",
    "summary": "Transfer Speeds Sum from the official CSES Advanced Graph Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard graph traversal approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Advanced Graph Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef array<int,3> edge;\nconst int maxN = 2e5+1;\n\nint N, ds[maxN];\nll ans;\nvector<edge> edges;\n\nint find(int u){\n    if(ds[u] < 0)   return u;\n    ds[u] = find(ds[u]);\n    return ds[u];\n}\n\nbool merge(int u, int v){\n    u = find(u); v = find(v);\n    if(u == v)  return false;\n    if(ds[u] < ds[v])   swap(u, v);\n    ds[v] += ds[u];\n    ds[u] = v;\n    return true;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, a, b, x; i < N-1; i++){\n        scanf(\"%d %d %d\", &a, &b, &x);\n        edges.push_back({a, b, x});\n    }\n\n    sort(edges.begin(), edges.end(), [](const edge& e1, const edge& e2){\n        return e1[2] > e2[2];\n    });\n\n    fill(ds, ds+N, -1);\n    for(const edge& e: edges){\n        int a = find(e[0]), b = find(e[1]);\n        int sza = -ds[a], szb = -ds[b];\n\n        ll x = e[2];\n        ans += x * sza * szb;\n        merge(a, b);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "3112": {
    "difficulty": "Special",
    "source": "CSES-Solutions-main/Interactive Problems/Hidden Integer.cpp",
    "summary": "Hidden Integer from the official CSES Interactive Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Interactive Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxX = 1e9;\n\nint main(){\n    string result;\n    int l = 0, r = maxX + 1;\n    while(l + 1 < r){\n        int m = l + (r-l) / 2;\n\n        cout << \"? \" << m << endl;\n        cin >> result;\n\n        if(result == \"YES\") l = m;\n        else                r = m;\n    }\n\n    cout << \"! \" << l+1 << endl;\n}\n"
  },
  "3139": {
    "difficulty": "Special",
    "source": "CSES-Solutions-main/Interactive Problems/Hidden Permutation.cpp",
    "summary": "Hidden Permutation from the official CSES Interactive Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Interactive Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1001;\n\nint N, ans[maxN];\nstring result;\nvector<int> inv;\n\nint binsearch(int i, int l, int r){\n    if(l == r)  return l-1;\n\n    int m = l + (r-l) / 2;\n    cout << \"? \" << i << \" \" << inv[m-1] << endl;\n    cin >> result;\n\n    if(result == \"YES\") return binsearch(i, l, m);\n    else                return binsearch(i, m+1, r);\n}\n\nint main(){\n    cin >> N;\n\n    if(N == 1){\n        cout << \"! 1\" << endl;\n        return 0;\n    }\n\n    inv.push_back(1);\n    for(int i = 2; i <= N; i++){\n        int pos = binsearch(i, 1, i);\n        inv.emplace(inv.begin() + pos, i);\n    }\n\n    for(int i = 1; i <= N; i++)\n        ans[inv[i-1]] = i;\n\n    cout << \"! \";\n    for(int i = 1; i < N; i++)\n        cout << ans[i] << \" \";\n    cout << ans[N] << endl;\n}\n"
  },
  "3151": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Bubble Sort Rounds I.cpp",
    "summary": "Bubble Sort Rounds I from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+1;\n\nint N, x[maxN];\nvector<pii> sorted;\nmap<int,int> inv;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &x[i]);\n        sorted.push_back({x[i], i});\n    }\n    sort(sorted.begin(), sorted.end(), greater<pii>());\n\n    int worst_dist = 0;\n    for(int i = 0; i < N; i++){\n        int targ = N-i-1;\n        int start = sorted[i].second;\n        worst_dist = max(worst_dist, start - targ);\n    }\n    printf(\"%d\\n\", worst_dist);\n}\n"
  },
  "3163": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Range Interval Queries.cpp",
    "summary": "Range Interval Queries from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef array<int,5> operation;\nconst int maxN = 2e5+5;\n\nint N, Q, ds[maxN], ans[maxN];\nvector<operation> ops;\n\nvoid update(int idx, int val){\n    for(int i = idx; i <= N; i += -i&i)\n        ds[i] += val;\n}\n\nint query(int idx){\n    int sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n    for(int i = 1, x; i <= N; i++){\n        scanf(\"%d\", &x);\n        ops.push_back({x, 0, i, i, -1});\n    }\n    for(int q = 1, a, b, c, d; q <= Q; q++){\n        scanf(\"%d %d %d %d\", &a, &b, &c, &d);\n        ops.push_back({c, -1, a, b, q});\n        ops.push_back({d, 1, a, b, q});\n    }\n\n    sort(ops.begin(), ops.end());\n    for(operation op : ops){\n        int type = op[1];\n        if(type == 0)   update(op[2], 1);\n        else {\n            int a = op[2], b = op[3], qid = op[4];\n            int cnt = query(b) - query(a-1);\n            ans[qid] += type * cnt;\n        }\n    }\n\n    for(int q = 1; q <= Q; q++)\n        printf(\"%d\\n\", ans[q]);\n}\n"
  },
  "3169": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Counting LCM Arrays.cpp",
    "summary": "Counting LCM Arrays from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<int,int> pii;\nconst ll MOD = 1e9+7;\n\nstruct Matrix2x2 {\n    ll a, b, c, d;\n    Matrix2x2(ll a, ll b, ll c, ll d) : a(a), b(b), c(c), d(d) {}\n\n    Matrix2x2 operator*(const Matrix2x2& other) const {\n        return Matrix2x2(\n            (a * other.a + b * other.c) % MOD,\n            (a * other.b + b * other.d) % MOD,\n            (c * other.a + d * other.c) % MOD,\n            (c * other.b + d * other.d) % MOD\n        );\n    }\n};\n\nMatrix2x2 fast_pow(Matrix2x2 base, ll exp){\n    Matrix2x2 result(1, 0, 0, 1);\n    while(exp > 0){\n        if(exp % 2 == 1)\n            result = result * base;\n        base = base * base;\n        exp /= 2;\n    }\n    return result;\n}\n\nvector<pii> prime_factor(int k){\n    vector<pii> factors;\n    for(int i = 2; i * i <= k; i++){\n        int count = 0;\n        while(k % i == 0){\n            k /= i;\n            count++;\n        }\n        if(count > 0)\n            factors.push_back({i, count});\n    }\n    if(k > 1)\n        factors.push_back({k, 1});\n    return factors;\n}\n\nll solve(int n, int k){\n    vector<pii> factors = prime_factor(k);\n\n    ll ans = 1;\n    for(const auto& [p, e] : factors){\n        Matrix2x2 base(1, 1, e, 0);\n        Matrix2x2 result = fast_pow(base, n+1);\n        ans = (ans * result.a) % MOD;\n    }\n    return ans;\n}\n\nint main(){\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0, n, k; t < T; t++){\n        scanf(\"%d %d\", &n, &k);\n        printf(\"%lld\\n\", solve(n, k));\n    }\n}\n"
  },
  "3191": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Bitwise Operations/Maximum Xor Subset.cpp",
    "summary": "Maximum Xor Subset from the official CSES Bitwise Operations section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Bitwise Operations pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int logX = 32;\n\nint N, basis[logX];\n\nvoid insert_vector(int mask){\n    for(int i = logX-1; i >= 0; i--){\n        if((mask&(1<<i)) == 0)  continue;\n        if(!basis[i]){\n            basis[i] = mask;\n            return;\n        }\n        mask ^= basis[i];\n    }\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        insert_vector(x);\n    }\n\n    int ans = 0;\n    for(int i = logX-1; i >= 0; i--){\n        if(!basis[i])           continue;\n        if((ans&(1<<i)) != 0)   continue;\n\n        ans ^= basis[i];\n    }\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "3193": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Square Subsets.cpp",
    "summary": "Square Subsets from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxX = 5005;\nconst int SIZE = 700;\nconst int MOD = 1e9+7;\n\nint N, ans;\nbool p[maxX];\nvector<int> primes;\nbitset<SIZE> basis[700];\n\nvoid generate_primes(){\n    for(int i = 2; i < maxX; i++)   p[i] = true;\n    for(int i = 2; i < maxX; i++){\n        if(p[i]){\n            primes.push_back(i);\n            for(int j = 2*i; j < maxX; j += i)\n                p[j] = false;\n        }\n    }\n}\n\nbitset<SIZE> prime_factor(int x){\n    bitset<SIZE> factors;\n    for(int i = 0; i < (int) primes.size() && primes[i] <= x; i++){\n        int power = 0;\n        while(x % primes[i] == 0){\n            x /= primes[i];\n            power++;\n        }\n        factors[i] = (power % 2 == 1);\n    }\n    return factors;\n}\n\nbool insert_vector(bitset<SIZE> mask){\n    for(int i = SIZE-1; i >= 0; i--){\n        if(mask[i] == 0)  continue;\n        if(!basis[i].any()){\n            basis[i] = mask;\n            return true;\n        }\n        mask ^= basis[i];\n    }\n    return false;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    generate_primes();\n\n    int ans = 1;\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        bitset<SIZE> factors = prime_factor(x);\n        if(!insert_vector(factors))\n            ans = (ans * 2) % MOD;\n    }\n    printf(\"%d\\n\", ans);\n}\n"
  },
  "3194": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Bitwise Operations/Xor Pyramid Diagonal.cpp",
    "summary": "Xor Pyramid Diagonal from the official CSES Bitwise Operations section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Bitwise Operations pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, a[maxN];\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &a[i]);\n\n    for(int i = 0; i < N; i++){\n        int ans = a[0];\n        for(int subset = i; subset > 0; subset = (subset-1)&i)\n            ans ^= a[subset];\n        printf(\"%d%c\", ans, (\" \\n\")[i==N-1]);\n    }\n}\n"
  },
  "3211": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Bitwise Operations/Number of Subset Xors.cpp",
    "summary": "Number of Subset Xors from the official CSES Bitwise Operations section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Bitwise Operations pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int logX = 32;\n\nint N, basis[logX];\n\nbool insert_vector(int mask){\n    for(int i = logX-1; i >= 0; i--){\n        if((mask&(1<<i)) == 0)  continue;\n        if(!basis[i]){\n            basis[i] = mask;\n            return true;\n        }\n        mask ^= basis[i];\n    }\n    return false;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n\n    ll ans = 1;\n    for(int i = 0, x; i < N; i++){\n        scanf(\"%d\", &x);\n        if(insert_vector(x))\n            ans *= 2;\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "3214": {
    "difficulty": "Hard",
    "source": "CSES-Solutions-main/Additional Problems I/Water Container Queries.cpp",
    "summary": "Water Containers Queries from the official CSES Additional Problems I section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Additional Problems I pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\n\nll gcd(ll a, ll b){\n    return b == 0 ? a : gcd(b, a % b);\n}\n\nbool solve(ll a, ll b, ll x){\n    return x % gcd(a, b) == 0 && x <= a;\n}\n\nint main(){\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0, a, b, x; t < T; t++){\n        scanf(\"%d %d %d\", &a, &b, &x);\n        printf(\"%s\\n\", solve(a, b, x) ? \"YES\" : \"NO\");\n    }\n}\n"
  },
  "3217": {
    "difficulty": "Easy",
    "summary": "For an n by n board, print the minimum knight moves from the top-left square to every square.",
    "crux": "All moves have equal cost, so a single BFS from (0,0) gives every shortest distance.",
    "explanation": [
      "A knight has eight possible moves. Push the start square into a queue, then visit each legal unvisited neighbor with distance +1.",
      "The board has at most about one million cells, which is fine for BFS with an integer distance grid."
    ],
    "timeComplexity": "O(n^2).",
    "memoryComplexity": "O(n^2).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    vector<vector<int>> dist(n, vector<int>(n, -1));\n    queue<pair<int, int>> q;\n    const int dr[8] = {2, 2, 1, 1, -1, -1, -2, -2};\n    const int dc[8] = {1, -1, 2, -2, 2, -2, 1, -1};\n\n    dist[0][0] = 0;\n    q.push({0, 0});\n\n    while (!q.empty()) {\n        auto [r, c] = q.front();\n        q.pop();\n        for (int k = 0; k < 8; ++k) {\n            int nr = r + dr[k];\n            int nc = c + dc[k];\n            if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;\n            if (dist[nr][nc] != -1) continue;\n            dist[nr][nc] = dist[r][c] + 1;\n            q.push({nr, nc});\n        }\n    }\n\n    for (int i = 0; i < n; ++i) {\n        for (int j = 0; j < n; ++j) {\n            cout << dist[i][j] << \" \\n\"[j + 1 == n];\n        }\n    }\n    return 0;\n}"
  },
  "3219": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Mex.cpp",
    "summary": "Sliding Window Mex from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, K, a[maxN];\nset<int> mex_set;\nunordered_map<int,int> freq;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &a[i]);\n\n    for(int i = 0; i <= N; i++)\n        mex_set.insert(i);\n\n    for(int i = 0; i < K; i++){\n        freq[a[i]]++;\n        if(freq[a[i]] == 1)\n            mex_set.erase(a[i]);\n    }\n\n    printf(\"%d%c\", *mex_set.begin(), (\" \\n\")[N==K]);\n    for(int i = K; i < N; i++) {\n        freq[a[i-K]]--;\n        if(freq[a[i-K]] == 0)\n            mex_set.insert(a[i-K]);\n\n        freq[a[i]]++;\n        if(freq[a[i]] == 1)\n            mex_set.erase(a[i]);\n\n        printf(\"%d%c\", *mex_set.begin(), (\" \\n\")[i==N-1]);\n    }\n}\n"
  },
  "3220": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Sum.cpp",
    "summary": "Sliding Window Sum from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e7+1;\n\nint N, K;\nll a, b, c, pre[maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    scanf(\"%lld %lld %lld %lld\", &pre[1], &a, &b, &c);\n\n    for(int i = 2; i <= N; i++)\n        pre[i] = (a * pre[i-1] + b) % c;\n\n    for(int i = 2; i <= N; i++)\n        pre[i] += pre[i-1];\n\n    ll xum = 0;\n    for(int i = K; i <= N; i++)\\\n        xum ^= (pre[i] - pre[i-K]);\n    printf(\"%lld\\n\", xum);\n}\n"
  },
  "3221": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Minimum.cpp",
    "summary": "Sliding Window Minimum from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef pair<ll,int> pii;\n\nstruct Window {\n    deque<pii> dq;\n    int l, r;\n\n    Window(){\n        l = r = 0;\n    }\n\n    void push_back(ll x){\n        while(!dq.empty() && dq.back().first >= x)   dq.pop_back();\n        dq.push_back({x, r});\n        r++;\n    }\n\n    void pop_front(){\n        if(dq.front().second == l)  dq.pop_front();\n        l++;\n    }\n\n    ll get_min(){\n        return dq.empty() ? -1 : dq.front().first;\n    }\n};\n\nint N, K;\nll x, a, b, c;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    scanf(\"%lld %lld %lld %lld\", &x, &a, &b, &c);\n\n    Window window;\n    for(int i = 0; i < K; i++){\n        window.push_back(x);\n        x = (a * x + b) % c;\n    }\n\n    ll xum = window.get_min();\n    for(int i = K; i < N; i++){\n        window.push_back(x);\n        window.pop_front();\n        xum ^= window.get_min();\n        x = (a * x + b) % c;\n    }\n\n    printf(\"%lld\\n\", xum);\n}\n"
  },
  "3222": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Distinct Values.cpp",
    "summary": "Sliding Window Distinct Values from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, K, x[maxN];\nmap<int,int> freq;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &x[i]);\n\n    int distinct = 0;\n    for(int i = 0; i < K; i++){\n        if(freq[x[i]] == 0)\n            distinct++;\n        freq[x[i]]++;\n    }\n    printf(\"%d%c\", distinct, (\" \\n\")[N==K]);\n\n    for(int i = K; i < N; i++){\n        if(freq[x[i-K]] == 1)\n            distinct--;\n        freq[x[i-K]]--;\n\n        if(freq[x[i]] == 0)\n            distinct++;\n        freq[x[i]]++;\n\n        printf(\"%d%c\", distinct, (\" \\n\")[i==N-1]);\n    }\n}\n"
  },
  "3223": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Inversions.cpp",
    "summary": "Sliding Window Inversions from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+5;\n\nint N, K, a[maxN], ds[maxN];\n\nvoid update(int idx, int val){\n    for(int i = idx; i <= N; i += -i&i)\n        ds[i] += val;\n}\n\nint query(int idx){\n    int sum = 0;\n    for(int i = idx; i > 0; i -= -i&i)\n        sum += ds[i];\n    return sum;\n}\n\nvoid compress_vals(){\n    vector<int> vals;\n    for(int i = 0; i < N; i++)\n        vals.push_back(a[i]);\n    sort(vals.begin(), vals.end());\n\n    unordered_map<int,int> mp;\n    mp.reserve(N);\n    for(int i = 0; i < N; i++)\n        if(mp.find(vals[i]) == mp.end())\n            mp[vals[i]] = i+1;\n\n    for(int i = 0; i < N; i++)\n        a[i] = mp[a[i]];\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &a[i]);\n    compress_vals();\n\n    ll inversions = 0;\n    for(int i = 0; i < K; i++){\n        inversions += i - query(a[i]);\n        update(a[i], 1);\n    }\n\n    printf(\"%lld%c\", inversions, (\" \\n\")[K==N]);\n    for(int i = K; i < N; i++){\n        inversions -= query(a[i-K]-1);\n        update(a[i-K], -1);\n\n        inversions += (K-1) - query(a[i]);\n        update(a[i], 1);\n\n        printf(\"%lld%c\", inversions, (\" \\n\")[i==N-1]);\n    }\n}\n"
  },
  "3224": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Mode.cpp",
    "summary": "Sliding Window Mode from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5;\n\nint N, K, best_freq, best_val, a[maxN];\nunordered_map<int,int> freqs;\nunordered_map<int,set<int>> vals;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &a[i]);\n\n    for(int i = 0; i < K; i++)\n        freqs[a[i]]++;\n\n    for(int i = 0; i < K; i++){\n        vals[freqs[a[i]]].insert(a[i]);\n        if(freqs[a[i]] > best_freq || (freqs[a[i]] == best_freq && a[i] < best_val)){\n            best_freq = freqs[a[i]];\n            best_val = a[i];\n        }\n    }\n\n    printf(\"%d%c\", best_val, (\" \\n\")[N==K]);\n    for(int i = K; i < N; i++){\n        vals[freqs[a[i-K]]].erase(a[i-K]);\n        vals[--freqs[a[i-K]]].insert(a[i-K]);\n        if(best_val == a[i-K]){\n            for(int f = freqs[a[i-K]]+1; f > 0; f--){\n                if(!vals[f].empty()){\n                    best_freq = f;\n                    best_val = *vals[f].begin();\n                    break;\n                }\n            }\n        }\n\n        vals[freqs[a[i]]].erase(a[i]);\n        vals[++freqs[a[i]]].insert(a[i]);\n        if(freqs[a[i]] > best_freq || (freqs[a[i]] == best_freq && a[i] < best_val)){\n            best_freq = freqs[a[i]];\n            best_val = a[i];\n        }\n\n        printf(\"%d%c\", best_val, (\" \\n\")[i==N]);\n    }\n}\n"
  },
  "3226": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Subarray Sum Queries II.cpp",
    "summary": "Subarray Sum Queries II from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\ntypedef array<ll,4> result;\nconst ll INF = 0x3f3f3f3f3f3f3f;\nconst int SIZE = 8e5;\n\nint N, Q, lo[SIZE], hi[SIZE];\nll sum[SIZE], dp[SIZE], dpl[SIZE], dpr[SIZE];\n\nresult operator+(const result &a, const result &b){\n    return {\n        a[0] + b[0],\n        max(a[1], a[0] + b[1]),\n        max(b[2], b[0] + a[2]),\n        max(max(a[3], b[3]), a[2] + b[1]),\n    };\n}\n\nvoid pull(int i){\n    dpl[i] = max(dpl[2*i], sum[2*i] + dpl[2*i+1]);\n    dpr[i] = max(dpr[2*i+1], sum[2*i+1] + dpr[2*i]);\n    dp[i] = max(dpr[2*i] + dpl[2*i+1], max(dp[2*i], dp[2*i+1]));\n    sum[i] = sum[2*i] + sum[2*i+1];\n}\n\nvoid build(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        scanf(\"%lld\", &sum[i]);\n        dpl[i] = dpr[i] = dp[i] = sum[i];\n        return;\n    }\n    int m = l+(r-l)/2;\n    build(2*i, l, m);\n    build(2*i+1, m+1, r);\n    pull(i);\n}\n\nresult query(int i, int l, int r){\n    if(lo[i] > r || hi[i] < l) return {-INF, -INF, -INF, -INF};\n    if(lo[i] >= l && hi[i] <= r) return {sum[i], dpl[i], dpr[i], dp[i]};\n    result left = query(2*i, l, r);\n    result right = query(2*i+1, l, r);\n    return left + right;\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n\n    build(1, 1, N);\n    for(int q = 0, l, r; q < Q; q++){\n        scanf(\"%d %d\", &l, &r);\n        result res = query(1, l, r);\n        printf(\"%lld\\n\", res[3] <= 0 ? 0 : res[3]);\n    }\n}\n"
  },
  "3228": {
    "difficulty": "Special",
    "source": "CSES-Solutions-main/Interactive Problems/Permuted Binary Strings.cpp",
    "summary": "Permuted Binary Strings from the official CSES Interactive Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard string algorithm approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Interactive Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxSize = 1024;\n\nint N, ans[maxSize];\nstring response;\n\nint main(){\n    cin >> N;\n    for(int i = 1; (1<<(i-1)) < N; i++){\n        cout << \"? \";\n        for(int j = 0; j < N; j++)\n            cout << (bool) (j & (1<<(i-1)));\n        cout << endl;\n\n        cin >> response;\n        for(int j = 0; j < N; j++)\n            if(response[j] == '1')\n                ans[j] += (1<<(i-1));\n    }\n\n    cout << \"! \";\n    for(int i = 0; i < N; i++)\n        cout << ans[i] + 1 << (i == N-1 ? \"\" : \" \");\n    cout << endl;\n}\n"
  },
  "3273": {
    "difficulty": "Special",
    "source": "CSES-Solutions-main/Interactive Problems/Colored Chairs.cpp",
    "summary": "Colored Chairs from the official CSES Interactive Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Interactive Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\n\nint N;\n\nchar query(int i){\n    cout << \"? \" << ((i - 1) % N) + 1 << endl;\n    char c;\n    cin >> c;\n    return c;\n}\n\nint main(){\n    cin >> N;\n\n    int l = 1, r = N+1;\n    char l_color = query(l);\n    char r_color = l_color;\n\n    while(l+1 < r){\n        int m = (l + r) / 2;\n        char m_color = query(m);\n\n        bool left_good = ((m - l) % 2 == 0) ^ (m_color == l_color);\n\n        if(left_good){\n            r = m;\n            r_color = m_color;\n        } else {\n            l = m;\n            l_color = m_color;\n        }\n    }\n\n    cout << \"! \" << l << endl;\n}\n"
  },
  "3311": {
    "difficulty": "Easy",
    "summary": "Recolor a grid using letters A-D while respecting the problem's adjacency constraints.",
    "crux": "Choose from one pair of letters for original A/B cells and the other pair for original C/D cells, alternating by checkerboard parity.",
    "explanation": [
      "The original letter tells which two-letter group to use. The cell parity decides which letter inside that group is printed.",
      "This makes neighboring cells alternate while also avoiding the original cell's forbidden group collision."
    ],
    "timeComplexity": "O(nm).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    const char choice[2][2] = {{'A', 'B'}, {'C', 'D'}};\n    for (int i = 0; i < n; ++i) {\n        for (int j = 0; j < m; ++j) {\n            char c;\n            cin >> c;\n            int group = (c < 'C') ? 1 : 0;\n            int parity = (i + j) & 1;\n            cout << choice[group][parity];\n        }\n        cout << '\\n';\n    }\n    return 0;\n}"
  },
  "3314": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Mountain Range.cpp",
    "summary": "Mountain Range from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\nconst int maxN = 2e5+1;\nconst int INF = 0x3f3f3f3f;\n\nint N, dp[maxN];\nvector<int> tallers;\nvector<pii> mountains;\nset<int,greater<int>> S_l;\nset<int> S_r;\n\nint main(){\n    scanf(\"%d\", &N);\n\n    for(int i = 1, h; i <= N; i++){\n        scanf(\"%d\", &h);\n        mountains.push_back({h, i});\n    }\n    sort(mountains.begin(), mountains.end(), greater<pii>());\n\n    int last_height = INF;\n    for(pii m : mountains){\n        int h = m.first, i = m.second;\n\n        if(last_height != h){\n            for(int t : tallers){\n                S_l.insert(t);\n                S_r.insert(t);\n            }\n            tallers.clear();\n        }\n\n        auto l_ptr = S_l.lower_bound(i);\n        auto r_ptr = S_r.lower_bound(i);\n        int l = (l_ptr == S_l.end() ? 0 : *l_ptr);\n        int r = (r_ptr == S_r.end() ? 0 : *r_ptr);\n        dp[i] = max(dp[l], dp[r]) + 1;\n\n        tallers.push_back(i);\n        last_height = h;\n    }\n\n    int best = 0;\n    for(int i = 1; i <= N; i++)\n        best = max(best, dp[i]);\n    printf(\"%d\\n\", best);\n}\n"
  },
  "3355": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Sum of Four Squares.cpp",
    "summary": "Sum of Four Squares from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int,int> pii;\ntypedef array<int,4> solution;\nconst int maxN = 1e7+1;\n\nset<int> squares;\nmap<int,solution> small_solutions;\nbool prime[maxN];\n\nvoid init_squares(){\n    for(int i = 0; i * i <= maxN; i++)\n        squares.insert(i * i);\n}\n\nvoid init_primes(){\n    for(int i = 2; i < maxN; i++)   prime[i] = true;\n    for(int i = 2; i * i < maxN; i++)\n        if(prime[i])\n            for(int j = 2*i; j < maxN; j += i)\n                prime[j] = false;\n}\n\nvoid precompute_small(){\n    for(int a = 0; a <= 100; a++)\n        for(int b = 0; b <= 100; b++)\n            for(int c = 0; c <= 20; c++)\n                for(int d = 0; d <= 5; d++)\n                    small_solutions[a*a + b*b + c*c + d*d] = {a, b, c, d};\n}\n\n// Returns a and b such that\n// a and b have opposite parity\n// and p := n - a^2 - b^2 is prime\npii find_ab(int n){\n    int sqrtn = (int) sqrt(n);\n\n    while(true){\n        int a = (rand() % sqrtn) + 1;\n        int b = (rand() % sqrtn) + 1;\n\n        if((a+b) % 2 == 0)  a++;\n\n        int p = n - a*a - b*b;\n        if(p >= 2 && prime[p])\n            return {a, b};\n    }\n}\n\n// If prime p is congruent to 1 (mod 4),\n// then there exists integers (c, d)\n// such that c^2 + d^2 = p.\n// Naively find such c and d.\npii find_cd(int p){\n    for(int c = 0; c*c <= p; c++){\n        int d_squared = p - c*c;\n        if(squares.find(d_squared) != squares.end())\n            return {c, (int) sqrt(d_squared)};\n    }\n    return {-1, -1};\n}\n\nsolution solve(int n){\n    if(small_solutions.find(n) != small_solutions.end()){\n        return small_solutions[n];\n    } else if(n == 0){\n        return {0, 0, 0, 0};\n    } else if(n % 4 == 0){\n        solution sol = solve(n / 4);\n        for(int i = 0; i < 4; i++)  sol[i] *= 2;\n        return sol;\n    } else if(n % 4 == 1 || n % 4 == 3){\n        solution sol = solve(2 * n);\n        sort(sol.begin(), sol.end(), [](int a, int b){\n            return (a % 2 > b % 2);\n        });\n        return {\n            (sol[0] + sol[1]) / 2,\n            (sol[0] - sol[1]) / 2,\n            (sol[2] + sol[3]) / 2,\n            (sol[2] - sol[3]) / 2,\n        };\n    } else {\n        pii ab = find_ab(n);\n        int a = ab.first, b = ab.second;\n        int p = n - a*a - b*b;\n        pii cd = find_cd(p);\n        int c = cd.first, d = cd.second;\n        return {a, b, c, d};\n    }\n}\n\nint main(){\n    init_squares();\n    init_primes();\n    precompute_small();\n\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0, n; t < T; t++){\n        scanf(\"%d\", &n);\n        solution sol = solve(n);\n        for(int i = 0; i < 4; i++)  sol[i] = abs(sol[i]);\n        printf(\"%d %d %d %d\\n\", sol[0], sol[1], sol[2], sol[3]);\n    }\n}\n"
  },
  "3356": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Range Queries/Distinct Values Queries II.cpp",
    "summary": "Distinct Values Queries II from the official CSES Range Queries section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Range Queries pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef pair<int, int> pii;\nconst int maxN = 2e5, SIZE = 4*maxN;\nconst int INF = 0x3f3f3f3f;\n\nint N, Q, a[maxN+1];\nint lo[SIZE], hi[SIZE], mn[SIZE], mx[SIZE];\n\nunordered_map<int,set<int,greater<int>>> prv;\nunordered_map<int,set<int>> nxt;\nunordered_map<int,int> segtree_idx;\n\nvoid pull(int i){\n    mn[i] = min(mn[2*i], mn[2*i+1]);\n    mx[i] = max(mx[2*i], mx[2*i+1]);\n}\n\nvoid init(int i, int l, int r){\n    lo[i] = l; hi[i] = r;\n    if(l == r){\n        int v = a[l];\n        mn[i] = nxt[v].upper_bound(l) == nxt[v].end() ? INF : *nxt[v].upper_bound(l);\n        mx[i] = prv[v].upper_bound(l) == prv[v].end() ? -INF : *prv[v].upper_bound(l);\n        segtree_idx[l] = i;\n        return;\n    }\n\n    int m = l+(r-l)/2;\n    init(2*i, l, m);\n    init(2*i+1, m+1, r);\n    pull(i);\n}\n\nvoid assign(int i, int _mn, int _mx){\n    i = segtree_idx[i];\n    if(_mn != -1)   mn[i] = _mn;\n    if(_mx != -1)   mx[i] = _mx;\n    while(i > 1){\n        i >>= 1;\n        pull(i);\n    }\n}\n\npii query(int i, int l, int r){\n    if(l > hi[i] || r < lo[i])      return {INF, -INF};\n    if(l <= lo[i] && hi[i] <= r)    return {mn[i], mx[i]};\n\n    pii lmin = query(2*i, l, r);\n    pii rmin = query(2*i+1, l, r);\n\n    return {min(lmin.first, rmin.first), max(lmin.second, rmin.second)};\n}\n\nvoid update(int pos, int val){\n    int old_val = a[pos];\n    int old_next = nxt[old_val].upper_bound(pos) == nxt[old_val].end() ? INF : *nxt[old_val].upper_bound(pos);\n    int old_prev = prv[old_val].upper_bound(pos) == prv[old_val].end() ? -INF : *prv[old_val].upper_bound(pos);\n\n    prv[old_val].erase(pos);\n    nxt[old_val].erase(pos);\n    if(old_next != INF)     assign(old_next, -1, old_prev);\n    if(old_prev != -INF)    assign(old_prev, old_next, -1);\n\n    a[pos] = val;\n    int new_next = nxt[val].upper_bound(pos) == nxt[val].end() ? INF : *nxt[val].upper_bound(pos);\n    int new_prev = prv[val].upper_bound(pos) == prv[val].end() ? -INF : *prv[val].upper_bound(pos);\n    prv[val].insert(pos);\n    nxt[val].insert(pos);\n\n    assign(pos, new_next, new_prev);\n    if(new_next != INF)     assign(new_next, -1, pos);\n    if(new_prev != -INF)    assign(new_prev, pos, -1);\n}\n\nint main(){\n    scanf(\"%d %d\", &N, &Q);\n\n    segtree_idx.reserve(N);\n    prv.reserve(N + Q);\n    nxt.reserve(N + Q);\n\n    for(int i = 1; i <= N; i++){\n        scanf(\"%d\", &a[i]);\n        prv[a[i]].insert(i);\n        nxt[a[i]].insert(i);\n    }\n\n    init(1, 1, N);\n    for(int q = 0, k, x, y; q < Q; q++){\n        scanf(\"%d %d %d\", &k, &x, &y);\n        if(k == 1)  update(x, y);\n        else {\n            pii res = query(1, x, y);\n            int mn_val = res.first, mx_val = res.second;\n            printf(\"%s\\n\", (mn_val <= y || mx_val >= x) ? \"NO\" : \"YES\");\n        }\n    }\n}\n"
  },
  "3396": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Next Prime.cpp",
    "summary": "Next Prime from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int sqrtN = 1e6+5;\n\nbool prime[sqrtN];\nvector<ll> p;\n\nvoid init_primes(){\n    for(int i = 2; i < sqrtN; i++)  prime[i] = true;\n\n    for(int i = 2; i * i <= sqrtN; i++)\n        if(prime[i])\n            for(int j = 2*i; j < sqrtN; j += i)\n                prime[j] = false;\n\n    for(int i = 2; i < sqrtN; i++)\n        if(prime[i])\n            p.push_back(i);\n}\n\nbool is_prime(ll n){\n    for(int i = 0; i < (int) p.size() && p[i] < n; i++)\n        if(n % p[i] == 0)\n            return false;\n    return true;\n}\n\nint main(){\n    init_primes();\n\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        ll n;\n        scanf(\"%lld\", &n);\n\n        n++;\n        while(!is_prime(n))\n            n++;\n\n        printf(\"%lld\\n\", n);\n    }\n}\n"
  },
  "3397": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Permutation Order.cpp",
    "summary": "Permutation Order from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 21;\n\nll fac[maxN];\n\nvoid init(){\n    fac[0] = 1;\n    for(int i = 1; i < maxN; i++)\n        fac[i] = fac[i-1] * i;\n}\n\nvector<int> query_one(const vector<int>& a, ll k){\n    if(a.empty())   return {};\n\n    int n = (int) a.size();\n    int first_digit = (int) (k / fac[n-1]);\n\n    ll new_k = k - (first_digit * fac[n-1]);\n    vector<int> new_a;\n    for(int i = 0; i < n; i++)\n        if(i != first_digit)\n            new_a.push_back(a[i]);\n\n    vector<int> p = query_one(new_a, new_k);\n    p.push_back(a[first_digit]);\n    return p;\n}\n\nll query_two(int n, const vector<int>& p){\n    ll k = 1;\n    for(int i = 0; i < n; i++){\n        ll place_value = fac[n-i-1];\n\n        int num_smaller = 0;\n        for(int j = 0; j < i; j++)\n            if(p[j] < p[i])\n                num_smaller++;\n\n        int digit_in_place = p[i] - num_smaller - 1;\n\n        k += place_value * digit_in_place;\n    }\n    return k;\n}\n\nint main(){\n    init();\n\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0, type, n; t < T; t++){\n        scanf(\"%d %d\", &type, &n);\n        if(type == 1){\n            ll k;\n            scanf(\"%lld\", &k);\n\n            vector<int> a;\n            for(int i = 1; i <= n; i++)\n                a.push_back(i);\n\n            vector<int> p = query_one(a, k-1);\n            reverse(p.begin(), p.end());\n\n            for(int i = 0; i < n; i++)\n                printf(\"%d%c\", p[i], (\" \\n\")[i==n-1]);\n        } else {\n            vector<int> p(n);\n            for(int i = 0; i < n; i++)\n                scanf(\"%d\", &p[i]);\n\n            printf(\"%lld\\n\", query_two(n, p));\n        }\n    }\n}\n"
  },
  "3398": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Permutation Rounds.cpp",
    "summary": "Permutation Rounds from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\nconst ll MOD = (ll) 1e9+7;\n\nint N, perm[maxN];\nbool vis[maxN], is_prime[maxN];\nvector<int> primes;\nmap<int,int> ans;\n\nvoid init_primes(){\n    for(int i = 2; i < maxN; i++)   is_prime[i] = true;\n    for(int i = 2; i < maxN; i++){\n        if(is_prime[i]){\n            primes.push_back(i);\n            for(int j = 2 * i; j < maxN; j += i)\n                is_prime[j] = false;\n        }\n    }\n}\n\nint dfs(int u){\n    vis[u] = true;\n    if(vis[perm[u]])    return 1;\n    return dfs(perm[u]) + 1;\n}\n\nvoid prime_factor(int x){\n    for(int i = 0; i < (int) primes.size() && primes[i] <= x; i++){\n        int p = primes[i];\n        int num_divisions = 0;\n        while(x % p == 0){\n            x /= p;\n            num_divisions++;\n        }\n\n        if(num_divisions > 0)\n            ans[p] = max(ans[p], num_divisions);\n    }\n}\n\nint main(){\n    init_primes();\n\n    scanf(\"%d\", &N);\n    for(int i = 1; i <= N; i++)\n        scanf(\"%d\", &perm[i]);\n\n    for(int u = 1; u <= N; u++){\n        if(!vis[u]){\n            int len = dfs(u);\n            prime_factor(len);\n        }\n    }\n\n    ll prod = 1;\n    for(auto const& [prime, power] : ans)\n        for(int i = 0; i < power; i++)\n            prod = (prod * prime) % MOD;\n    printf(\"%lld\\n\", prod);\n}\n"
  },
  "3399": {
    "difficulty": "Medium",
    "summary": "Construct two permutations for each test case so the first player wins a rounds, the second player wins b rounds, and the rest are ties.",
    "crux": "If both players must win, use a cyclic shift on exactly a+b positions; the unshifted suffix gives ties.",
    "explanation": [
      "The all-tie case is just two identical permutations. Otherwise, having only one side win is impossible, and a+b cannot exceed n.",
      "On the active block of length a+b, print the first permutation in increasing order and rotate the second by b positions. That creates exactly a wins for the first row and b wins for the second row."
    ],
    "timeComplexity": "O(n) per test case.",
    "memoryComplexity": "O(n).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int t;\n    cin >> t;\n    while (t--) {\n        int n, a, b;\n        cin >> n >> a >> b;\n\n        if (a == 0 && b == 0) {\n            cout << \"YES\\n\";\n            for (int i = 1; i <= n; ++i) cout << i << \" \\n\"[i == n];\n            for (int i = 1; i <= n; ++i) cout << i << \" \\n\"[i == n];\n            continue;\n        }\n\n        if (a == 0 || b == 0 || a + b > n) {\n            cout << \"NO\\n\";\n            continue;\n        }\n\n        vector<int> second(n + 1);\n        int active = a + b;\n        for (int value = 1; value <= active; ++value) {\n            int pos = (value + b - 1) % active + 1;\n            second[pos] = value;\n        }\n        for (int i = active + 1; i <= n; ++i) second[i] = i;\n\n        cout << \"YES\\n\";\n        for (int i = 1; i <= n; ++i) cout << i << \" \\n\"[i == n];\n        for (int i = 1; i <= n; ++i) cout << second[i] << \" \\n\"[i == n];\n    }\n    return 0;\n}"
  },
  "3403": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Dynamic Programming/Longest Common Subsequence.cpp",
    "summary": "Longest Common Subsequence from the official CSES Dynamic Programming section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard dynamic programming approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Dynamic Programming pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 1e3+1;\n\nint N, M, a[maxN], b[maxN];\nint len[maxN][maxN];\nchar ptr[maxN][maxN];\n\nint main(){\n    scanf(\"%d %d\", &N, &M);\n    for(int i = 1; i <= N; i++) scanf(\"%d\", &a[i]);\n    for(int i = 1; i <= M; i++) scanf(\"%d\", &b[i]);\n\n    for(int i = 1; i <= N; i++){\n        for(int j = 1; j <= M; j++){\n            if(len[i][j] <= len[i-1][j]){\n                len[i][j] = len[i-1][j];\n                ptr[i][j] = 'L';\n            }\n            if(len[i][j] <= len[i][j-1]){\n                len[i][j] = len[i][j-1];\n                ptr[i][j] = 'U';\n            }\n            if(a[i] == b[j] && len[i][j] <= len[i-1][j-1] + 1){\n                len[i][j] = len[i-1][j-1] + 1;\n                ptr[i][j] = 'D';\n            }\n        }\n    }\n\n    vector<int> ans;\n    int i = N, j = M;\n    while(i != 0 && j != 0){\n        char dir = ptr[i][j];\n\n        if(dir == 'L')      i--;\n        else if(dir == 'U') j--;\n        else if(dir == 'D'){\n            ans.push_back(a[i]);\n            i--; j--;\n        }\n    }\n    reverse(ans.begin(), ans.end());\n\n    int l = len[N][M];\n    printf(\"%d\\n\", l);\n    for(int i = 0; i < l; i++)\n        printf(\"%d%c\", ans[i], (\" \\n\")[i==l-1]);\n}\n"
  },
  "3405": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Or.cpp",
    "summary": "Sliding Window Or from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e7+5;\n\nint N, K, val[maxN], pre[maxN], suf[maxN];;\nll x, a, b, c;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    scanf(\"%lld %lld %lld %lld\", &x, &a, &b, &c);\n    for(int i = 0; i < N; i++){\n        val[i] = x;\n        x = (a * x + b) % c;\n    }\n\n    for(int i = 0; i < N; i++)\n        pre[i] = (i % K == 0) ? val[i] : (pre[i-1] | val[i]);\n    for(int i = N-1; i >= 0; i--)\n        suf[i] = (i % K == K-1) ? val[i] : (suf[i+1] | val[i]);\n\n    int xor_sum = 0;\n    for(int i = 0; i <= N-K; i++){\n        int l = i, r = i + K - 1;\n        int or_val = suf[l] | pre[r];\n        xor_sum ^= or_val;\n    }\n\n    printf(\"%d\\n\", xor_sum);\n}\n"
  },
  "3406": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Mathematics/Triangle Number Sums.cpp",
    "summary": "Triangle Number Sums from the official CSES Mathematics section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard math formula approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Mathematics pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll maxN = (ll) 1e12;\n\nunordered_set<ll> S;\nvector<ll> nums;\n\nbool is_two_sum(ll n){\n    int l = 0, r = (int) nums.size() - 1;\n    while(l < (int) nums.size() && r >= 0){\n        ll cur = nums[l] + nums[r];\n        if(cur == n)        return true;\n        else if(cur < n)    l++;\n        else                r--;\n    }\n    return false;\n}\n\nint answer(ll n){\n    if(S.find(n) != S.end())    return 1;\n    else if(is_two_sum(n))      return 2;\n    else                        return 3;\n}\n\nint main(){\n    S.reserve((int) 1e6);\n    for(ll i = 1, num = 1; num <= maxN; i++, num += i){\n        nums.push_back(num);\n        S.insert(num);\n    }\n\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0; t < T; t++){\n        ll n;\n        scanf(\"%lld\", &n);\n        printf(\"%d\\n\", answer(n));\n    }\n}\n"
  },
  "3410": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Maximum Manhattan Distances.cpp",
    "summary": "Maximum Manhattan Distances from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nint N;\nll l1, l2, l3, l4;\n\nint main(){\n    scanf(\"%d\", &N);\n\n    l1 = l4 = -INF;\n    l2 = l3 = INF;\n\n    for(int i = 0; i < N; i++){\n        ll x, y;\n        scanf(\"%lld %lld\", &x, &y);\n\n        l1 = max(l1, x+y);\n        l2 = min(l2, x+y);\n        l3 = min(l3, x-y);\n        l4 = max(l4, x-y);\n\n        printf(\"%lld\\n\", max(l1-l2, l4-l3));\n    }\n}\n"
  },
  "3411": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/All Manhattan Distances.cpp",
    "summary": "All Manhattan Distances from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\nconst int maxN = 2e5+1;\n\nint N, x[maxN], y[maxN];\n__int128 xcur, ycur, ans;\n\nostream& operator<<(ostream& o, const __int128& x) {\n    if(x == numeric_limits<__int128>::min())\n        return o << \"-170141183460469231731687303715884105728\";\n    else if(x < 0)  return o << \"-\" << -x;\n    else if(x < 10) return o << (char)(x + '0');\n    else            return o << x / 10 << (char)(x % 10 + '0');\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d %d\", &x[i], &y[i]);\n\n    sort(x, x+N);\n    sort(y, y+N);\n\n    xcur = ycur = ans = 0;\n    for(int i = 1; i < N; i++){\n        xcur += (__int128) (x[i] - x[i-1]) * i;\n        ycur += (__int128) (y[i] - y[i-1]) * i;\n        ans += xcur + ycur;\n    }\n    cout << ans << endl;\n}\n"
  },
  "3419": {
    "difficulty": "Easy",
    "summary": "Construct an n by n grid whose values satisfy the required mex pattern.",
    "crux": "The xor table value i xor j gives the needed mex behavior for every row and column prefix.",
    "explanation": [
      "For zero-indexed rows and columns, equal prefixes of the xor table contain a compact set of values controlled by binary bits.",
      "Printing i xor j is also the shortest implementation: no search or incremental mex maintenance is needed."
    ],
    "timeComplexity": "O(n^2).",
    "memoryComplexity": "O(1).",
    "code": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; ++i) {\n        for (int j = 0; j < n; ++j) {\n            cout << (i ^ j) << \" \\n\"[j + 1 == n];\n        }\n    }\n    return 0;\n}"
  },
  "3420": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Distinct Values Subarrays.cpp",
    "summary": "Distinct Values Subarrays from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard array sweep approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5+1;\n\nint N, r, x[maxN];\nll ans;\nset<int> S;\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++){\n        scanf(\"%d\", &x[i]);\n    }\n\n    for(int l = 0; l < N; l++){\n        while(r < N && S.find(x[r]) == S.end()){\n            S.insert(x[r]);\n            r++;\n        }\n        ans += r - l;\n        S.erase(x[l]);\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "3421": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sorting and Searching/Distinct Values Subsequences.cpp",
    "summary": "Distinct Values Subsequences from the official CSES Sorting and Searching section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sorting and Searching pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 2e5;\nconst ll MOD = 1e9+7;\n\nint N, x[maxN];\nmap<int,int> freq;\n\nll mod_inv(ll a){\n    ll res = 1;\n    ll b = MOD-2;\n    while(b > 0){\n        if(b&1)\n            res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nint main(){\n    scanf(\"%d\", &N);\n    for(int i = 0; i < N; i++)\n        scanf(\"%d\", &x[i]);\n\n    ll ans = 0;\n    ll prod = 1;\n    for(int i = 0; i < N; i++){\n        ll seqs = (prod * mod_inv(freq[x[i]]+1)) % MOD;\n        ans = (ans + seqs) % MOD;\n\n        freq[x[i]]++;\n        prod = (prod * (freq[x[i]]+1) ) % MOD;\n        prod = (prod * mod_inv(freq[x[i]])) % MOD;\n    }\n    printf(\"%lld\\n\", ans);\n}\n"
  },
  "3426": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Sliding Window Problems/Sliding Window Xor.cpp",
    "summary": "Sliding Window Xor from the official CSES Sliding Window Problems section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard competitive programming pattern approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Sliding Window Problems pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst int maxN = 1e7+1;\n\nint N, K;\nll x, a, b, c;\n\nint main(){\n    scanf(\"%d %d\", &N, &K);\n    scanf(\"%lld %lld %lld %lld\", &x, &a, &b, &c);\n\n    ll xum = 0;\n    for(int i = 1; i <= N; i++){\n        int l = max(1, i-K+1);\n        int r = min(i, N-K+1);\n        if((r - l) % 2 == 0)\n            xum ^= x;\n\n        x = (a * x + b) % c;\n    }\n    printf(\"%lld\\n\", xum);\n}\n"
  },
  "3427": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Line Segments Trace I.cpp",
    "summary": "Line Segments Trace I from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nstruct Line {\n    ll a, b;\n\n    Line() : a(0), b(-INF) {}\n    Line(ll a, ll b) : a(a), b(b) {}\n\n    ll get(ll x){\n        return a * x + b;\n    }\n};\n\nstruct Node {\n    Line line = Line();\n    Node* lc = nullptr;\n    Node* rc = nullptr;\n};\n\nstruct LiChaoTree {\n    Node* root;\n    ll size;\n    LiChaoTree(ll size) : root(nullptr), size(size) {}\n\n  private:\n    void contained_insert(Node* &node, ll tl, ll tr, Line line){\n        if(node == nullptr)     node = new Node();\n        if(node->line.get(tl) < line.get(tl))   swap(node->line, line);\n        if(node->line.get(tr) >= line.get(tr))  return;\n        if(tl == tr)    return;\n\n        ll tm = (tl + tr) / 2;\n        if(node->line.get(tm) > line.get(tm)) {\n            contained_insert(node->rc, tm+1, tr, line);\n        } else {\n            swap(node->line, line);\n            contained_insert(node->lc, tl, tm, line);\n        }\n    }\n\n    void insert(Node* &node, ll tl, ll tr, ll l, ll r, Line line){\n        if(tr < l || r < tl || tl > tr || l > r) return;\n        if(node == nullptr)     node = new Node();\n        if(l <= tl && tr <= r)  return contained_insert(node, tl, tr, line);\n\n        ll tm = (tl + tr) / 2;\n        insert(node->lc, tl, tm, l, r, line);\n        insert(node->rc, tm+1, tr, l, r, line);\n    }\n\n    ll query(Node* &node, ll tl, ll tr, ll x) {\n        if(node == nullptr) return -INF;\n        if(tl == tr)        return node->line.get(x);\n\n        ll res = node->line.get(x);\n        ll tm = (tl + tr) / 2;\n        if(x <= tm) res = max(res, query(node->lc, tl, tm, x));\n        else        res = max(res, query(node->rc, tm+1, tr, x));\n\n        return res;\n    }\n\n  public:\n    void insert(ll l, ll r, Line line) {\n        insert(root, 0, size-1, l, r, line);\n    }\n\n    ll query(ll x) {\n        return query(root, 0, size-1, x);\n    }\n};\n\nint main(){\n    int N, M;\n    scanf(\"%d %d\", &N, &M);\n    LiChaoTree tree(M+1);\n\n    for(int i = 0, y1, y2; i < N; i++){\n        scanf(\"%d %d\", &y1, &y2);\n\n        ll m = (y2 - y1) / M;\n        tree.insert(0, M, Line(m, y1));\n    }\n\n    for(int x = 0; x <= M; x++){\n        ll res = tree.query(x);\n        printf(\"%lld%c\", (res == -INF ? -1 : res), (\" \\n\")[x==M]);\n    }\n}\n"
  },
  "3428": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Line Segments Trace II.cpp",
    "summary": "Line Segments Trace II from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard geometry observation approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\n\nstruct Line {\n    ll a, b;\n\n    Line() : a(0), b(-INF) {}\n    Line(ll a, ll b) : a(a), b(b) {}\n\n    ll get(ll x){\n        return a * x + b;\n    }\n};\n\nstruct Node {\n    Line line = Line();\n    Node* lc = nullptr;\n    Node* rc = nullptr;\n};\n\nstruct LiChaoTree {\n    Node* root;\n    ll size;\n    LiChaoTree(ll size) : root(nullptr), size(size) {}\n\n  private:\n    void contained_insert(Node* &node, ll tl, ll tr, Line line){\n        if(node == nullptr)     node = new Node();\n        if(node->line.get(tl) < line.get(tl))   swap(node->line, line);\n        if(node->line.get(tr) >= line.get(tr))  return;\n        if(tl == tr)    return;\n\n        ll tm = (tl + tr) / 2;\n        if(node->line.get(tm) > line.get(tm)) {\n            contained_insert(node->rc, tm+1, tr, line);\n        } else {\n            swap(node->line, line);\n            contained_insert(node->lc, tl, tm, line);\n        }\n    }\n\n    void insert(Node* &node, ll tl, ll tr, ll l, ll r, Line line){\n        if(tr < l || r < tl || tl > tr || l > r) return;\n        if(node == nullptr)     node = new Node();\n        if(l <= tl && tr <= r)  return contained_insert(node, tl, tr, line);\n\n        ll tm = (tl + tr) / 2;\n        insert(node->lc, tl, tm, l, r, line);\n        insert(node->rc, tm+1, tr, l, r, line);\n    }\n\n    ll query(Node* &node, ll tl, ll tr, ll x) {\n        if(node == nullptr) return -INF;\n        if(tl == tr)        return node->line.get(x);\n\n        ll res = node->line.get(x);\n        ll tm = (tl + tr) / 2;\n        if(x <= tm) res = max(res, query(node->lc, tl, tm, x));\n        else        res = max(res, query(node->rc, tm+1, tr, x));\n\n        return res;\n    }\n\n  public:\n    void insert(ll l, ll r, Line line) {\n        insert(root, 0, size-1, l, r, line);\n    }\n\n    ll query(ll x) {\n        return query(root, 0, size-1, x);\n    }\n};\n\nint main(){\n    int N, M;\n    scanf(\"%d %d\", &N, &M);\n    LiChaoTree tree(M+1);\n\n    for(int i = 0, x1, y1, x2, y2; i < N; i++){\n        scanf(\"%d %d %d %d\", &x1, &y1, &x2, &y2);\n\n        ll m = (y2 - y1) / (x2 - x1);\n        ll b = y1 - m * x1;\n        tree.insert(x1, x2, Line(m, b));\n    }\n\n    for(int x = 0; x <= M; x++){\n        ll res = tree.query(x);\n        printf(\"%lld%c\", (res == -INF ? -1 : res), (\" \\n\")[x==M]);\n    }\n}\n"
  },
  "3429": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Lines and Queries I.cpp",
    "summary": "Lines and Queries I from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\nconst ll maxX = 1e5+5;\n\nstruct Line {\n    ll a, b;\n\n    Line() : a(0), b(-INF) {}\n    Line(ll a, ll b) : a(a), b(b) {}\n\n    ll get(ll x){\n        return a * x + b;\n    }\n};\n\nstruct Node {\n    Line line = Line();\n    Node* lc = nullptr;\n    Node* rc = nullptr;\n};\n\nstruct LiChaoTree {\n    Node* root;\n    ll size;\n    LiChaoTree(ll size) : root(nullptr), size(size) {}\n\n  private:\n    void contained_insert(Node* &node, ll tl, ll tr, Line line){\n        if(node == nullptr)     node = new Node();\n        if(node->line.get(tl) < line.get(tl))   swap(node->line, line);\n        if(node->line.get(tr) >= line.get(tr))  return;\n        if(tl == tr)    return;\n\n        ll tm = (tl + tr) / 2;\n        if(node->line.get(tm) > line.get(tm)) {\n            contained_insert(node->rc, tm+1, tr, line);\n        } else {\n            swap(node->line, line);\n            contained_insert(node->lc, tl, tm, line);\n        }\n    }\n\n    void insert(Node* &node, ll tl, ll tr, ll l, ll r, Line line){\n        if(tr < l || r < tl || tl > tr || l > r) return;\n        if(node == nullptr)     node = new Node();\n        if(l <= tl && tr <= r)  return contained_insert(node, tl, tr, line);\n\n        ll tm = (tl + tr) / 2;\n        insert(node->lc, tl, tm, l, r, line);\n        insert(node->rc, tm+1, tr, l, r, line);\n    }\n\n    ll query(Node* &node, ll tl, ll tr, ll x) {\n        if(node == nullptr) return -INF;\n        if(tl == tr)        return node->line.get(x);\n\n        ll res = node->line.get(x);\n        ll tm = (tl + tr) / 2;\n        if(x <= tm) res = max(res, query(node->lc, tl, tm, x));\n        else        res = max(res, query(node->rc, tm+1, tr, x));\n\n        return res;\n    }\n\n  public:\n    void insert(ll l, ll r, Line line) {\n        insert(root, 0, size-1, l, r, line);\n    }\n\n    ll query(ll x) {\n        return query(root, 0, size-1, x);\n    }\n};\n\nint main(){\n    LiChaoTree tree(maxX+1);\n\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0, type, a, b, x; t < T; t++){\n        scanf(\"%d\", &type);\n        if(type == 1){\n            scanf(\"%d %d\", &a, &b);\n            tree.insert(0, maxX, Line(a, b));\n        } else if(type == 2){\n            scanf(\"%d\", &x);\n            ll res = tree.query(x);\n            if(res == -INF) printf(\"NO\\n\");\n            else            printf(\"%lld\\n\", res);\n        }\n    }\n}\n"
  },
  "3430": {
    "difficulty": "Medium",
    "source": "CSES-Solutions-main/Geometry/Lines and Queries II.cpp",
    "summary": "Lines and Queries II from the official CSES Geometry section. This entry includes an accepted C++17 implementation integrated from the local CSES-Solutions-main bundle.",
    "crux": "Use the standard query data structure approach for this task and keep the implementation focused on the constraints.",
    "explanation": [
      "The solution follows the accepted Geometry pattern for this problem. The code keeps the core state small and processes the input in the order needed by the algorithm.",
      "The important implementation detail is to preserve the invariant maintained by the main loop or recursive routine; once that invariant is correct, the final answer follows directly from the accumulated state."
    ],
    "timeComplexity": "See code; complexity follows the dominant loop/data structure operations.",
    "memoryComplexity": "See code; memory is proportional to the stored input/state used by the implementation.",
    "code": "#include <bits/stdc++.h>\n\nusing namespace std;\ntypedef long long ll;\nconst ll INF = 0x3f3f3f3f3f3f3f3f;\nconst ll maxX = 1e5+5;\n\nstruct Line {\n    ll a, b;\n\n    Line() : a(0), b(-INF) {}\n    Line(ll a, ll b) : a(a), b(b) {}\n\n    ll get(ll x){\n        return a * x + b;\n    }\n};\n\nstruct Node {\n    Line line = Line();\n    Node* lc = nullptr;\n    Node* rc = nullptr;\n};\n\nstruct LiChaoTree {\n    Node* root;\n    ll size;\n    LiChaoTree(ll size) : root(nullptr), size(size) {}\n\n  private:\n    void contained_insert(Node* &node, ll tl, ll tr, Line line){\n        if(node == nullptr)     node = new Node();\n        if(node->line.get(tl) < line.get(tl))   swap(node->line, line);\n        if(node->line.get(tr) >= line.get(tr))  return;\n        if(tl == tr)    return;\n\n        ll tm = (tl + tr) / 2;\n        if(node->line.get(tm) > line.get(tm)) {\n            contained_insert(node->rc, tm+1, tr, line);\n        } else {\n            swap(node->line, line);\n            contained_insert(node->lc, tl, tm, line);\n        }\n    }\n\n    void insert(Node* &node, ll tl, ll tr, ll l, ll r, Line line){\n        if(tr < l || r < tl || tl > tr || l > r) return;\n        if(node == nullptr)     node = new Node();\n        if(l <= tl && tr <= r)  return contained_insert(node, tl, tr, line);\n\n        ll tm = (tl + tr) / 2;\n        insert(node->lc, tl, tm, l, r, line);\n        insert(node->rc, tm+1, tr, l, r, line);\n    }\n\n    ll query(Node* &node, ll tl, ll tr, ll x) {\n        if(node == nullptr) return -INF;\n        if(tl == tr)        return node->line.get(x);\n\n        ll res = node->line.get(x);\n        ll tm = (tl + tr) / 2;\n        if(x <= tm) res = max(res, query(node->lc, tl, tm, x));\n        else        res = max(res, query(node->rc, tm+1, tr, x));\n\n        return res;\n    }\n\n  public:\n    void insert(ll l, ll r, Line line) {\n        insert(root, 0, size-1, l, r, line);\n    }\n\n    ll query(ll x) {\n        return query(root, 0, size-1, x);\n    }\n};\n\nint main(){\n    LiChaoTree tree(maxX);\n\n    int T;\n    scanf(\"%d\", &T);\n    for(int t = 0, type, a, b, l, r, x; t < T; t++){\n        scanf(\"%d\", &type);\n        if(type == 1){\n            scanf(\"%d %d %d %d\", &a, &b, &l, &r);\n            tree.insert(l, r, Line(a, b));\n        } else if(type == 2){\n            scanf(\"%d\", &x);\n            ll res = tree.query(x);\n            if(res == -INF) printf(\"NO\\n\");\n            else            printf(\"%lld\\n\", res);\n        }\n    }\n}\n"
  }
};
