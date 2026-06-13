#!/bin/bash
echo "=== IntelliEstate Backend Setup ==="
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env .env.local 2>/dev/null || true
echo ""
echo "Setup complete! Now:"
echo "  1. Edit .env with your MySQL credentials"
echo "  2. Run: python seed.py"
echo "  3. Run: uvicorn app.main:app --reload"
