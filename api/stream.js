export default async function handler(req, res) {
  const { type, id } = req.query;

  try {
    // Example placeholder streams (we'll improve this after deploy)
    const streams = [
      {
        name: "YvesVuitton 1080p",
        title: "1080p Stream",
        url: `https://example.com/stream/${id}/1080p`
      },
      {
        name: "YvesVuitton 4K",
        title: "4K Stream",
        url: `https://example.com/stream/${id}/4k`
      }
    ];

    res.status(200).json({ streams });
  } catch (err) {
    res.status(500).json({ streams: [] });
  }
}
