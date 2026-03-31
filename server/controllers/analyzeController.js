const pdfParse = require('pdf-parse');
const { extractSkills } = require('../utils/analyzer');

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    let text = "";

    try {
      const data = await pdfParse(req.file.buffer);

      // 🔥 CLEAN TEXT (IMPORTANT FIX)
      text = data.text
        .replace(/[^a-zA-Z0-9 .,\n]/g, " ")  // remove special chars
        .toLowerCase();

    } catch (pdfError) {
      console.error("PDF ERROR:", pdfError.message);
      return res.status(400).json({
        error: "Invalid or unsupported PDF format"
      });
    }

    const result = extractSkills(text);

    res.json(result);

  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: "Server failed" });
  }
};