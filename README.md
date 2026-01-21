# PlaylistRanker - TypeScript Port

This is a TypeScript port of my original Python implementation ([here](https://colab.research.google.com/drive/134Ba2VyKSvqjYuQYMIEdyyW7m-O1qYXd?usp=sharing)) for ranking songs based on pairwise comparisons.

This version uses `ml-matrix` library instead of NumPy, so I had to re-implement a custom Ridge Regression since scikit-learn is Python-specific.
