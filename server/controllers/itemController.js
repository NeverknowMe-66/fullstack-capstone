exports.getItems = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const offset = (page - 1) * limit;

    const [items] = await db.query(
      `
      SELECT * FROM items
      WHERE user_id = ?
      AND title LIKE ?
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
      `,
      [req.user.id, `%${search}%`, Number(limit), Number(offset)]
    );

    const [[count]] = await db.query(
      `
      SELECT COUNT(*) as total FROM items
      WHERE user_id = ?
      AND title LIKE ?
      `,
      [req.user.id, `%${search}%`]
    );

    res.json({
      items,
      total: count.total,
      page: Number(page),
      pages: Math.ceil(count.total / limit),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch items" });
  }
};