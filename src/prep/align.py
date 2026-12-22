#!/usr/bin/env python3
"""Lines a BEFORE photo up with its AFTER so the string line can be dragged between them.
align.py before.jpg after.jpg outname [manual points file]   writes /tmp/s-ext/al-<name>.jpg (check sheet) and prints the homography quality"""
import cv2, sys, numpy as np, json, os
b, a, name = sys.argv[1:4]; pts = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else None
B, A = cv2.imread(b), cv2.imread(a); W = 1500
def fit(i): s = W / max(i.shape[:2]); return cv2.resize(i, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
B, A = fit(B), fit(A)
if pts: p, q = np.float32([x[0] for x in pts]), np.float32([x[1] for x in pts]); H, m = cv2.findHomography(p, q, cv2.RANSAC if len(p) > 6 else 0, 8.0); print('manual', len(p))
else:
    s = cv2.SIFT_create(9000, contrastThreshold=.02); c = cv2.createCLAHE(3, (8, 8)); g = lambda i: c.apply(cv2.cvtColor(i, cv2.COLOR_BGR2GRAY))
    k1, d1 = s.detectAndCompute(g(B), None); k2, d2 = s.detectAndCompute(g(A), None); M = cv2.BFMatcher().knnMatch(d1, d2, k=2); G = [m for m, n in M if m.distance < .74 * n.distance]
    p, q = np.float32([k1[m.queryIdx].pt for m in G]), np.float32([k2[m.trainIdx].pt for m in G]); H, m = cv2.findHomography(p, q, cv2.USAC_MAGSAC, 6.0, maxIters=20000, confidence=.999); print(name, 'matches', len(G), 'inliers', int(m.sum()))
w = cv2.warpPerspective(B, H, (A.shape[1], A.shape[0])); np.save(f'/tmp/s-ext/H-{name}.npy', H); mix = cv2.addWeighted(w, .5, A, .5, 0); r = cv2.resize(np.hstack([w, A, mix]), None, fx=.42, fy=.42, interpolation=cv2.INTER_AREA); cv2.imwrite(f'/tmp/s-ext/al-{name}.jpg', r, [1, 80])
