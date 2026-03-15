import os
import json
from flask import Flask, render_template, request, jsonify
import anthropic

app = Flask(__name__)
client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

SYSTEM_PROMPT = """You are a medical report translator helping patients understand their spine MRI reports.

Given a radiology report, you must return ONLY a valid JSON object with this exact structure:
{
  "summary": "A 2-3 sentence plain English summary of the overall findings",
  "sections": [
    {
      "title": "Section heading",
      "plain_text": "Plain English explanation of this section",
      "medical_terms": [
        {"term": "medical word", "definition": "plain English definition"}
      ]
    }
  ],
  "affected_levels": [
    {
      "level": "L4-L5",
      "structures": ["disc", "nerve root"],
      "severity": "moderate",
      "finding": "Brief plain English description of what's happening here"
    }
  ],
  "key_findings": ["Finding 1 in plain English", "Finding 2 in plain English"],
  "recommendations": "What the patient should know or do next, in plain English"
}

For affected_levels:
- level must be one of: C1-C2, C2-C3, C3-C4, C4-C5, C5-C6, C6-C7, C7-T1, T1-T2, T2-T3, T3-T4, T4-T5, T5-T6, T6-T7, T7-T8, T8-T9, T9-T10, T10-T11, T11-T12, T12-L1, L1-L2, L2-L3, L3-L4, L4-L5, L5-S1, or individual vertebrae like C3, L4, etc.
- severity must be: mild, moderate, severe, or normal
- structures can include: disc, vertebra, nerve root, spinal cord, facet joint, ligament, foramen

Return ONLY the JSON object, no markdown, no preamble."""

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    report_text = data.get("report", "").strip()

    if not report_text:
        return jsonify({"error": "No report text provided"}), 400

    try:
        message = client.messages.create(
            model="claude-opus-4-5",
            max_tokens=4096,
            system=SYSTEM_PROMPT,
            messages=[
                {"role": "user", "content": f"Translate this MRI report:\n\n{report_text}"}
            ]
        )

        raw = message.content[0].text.strip()
        if raw.startswith("```"):
            raw = raw.split("\n", 1)[1]
            raw = raw.rsplit("```", 1)[0]

        result = json.loads(raw)
        return jsonify(result)

    except json.JSONDecodeError as e:
        return jsonify({"error": f"Failed to parse AI response: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
