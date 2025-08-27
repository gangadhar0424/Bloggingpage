const paginate = async (model, query = {}, options = {}) => {
  const page = parseInt(options.page, 10) || 1;
  const limit = parseInt(options.limit, 10) || 10;
  const skip = (page - 1) * limit;
  const [docs, totalDocs] = await Promise.all([
    model.find(query).skip(skip).limit(limit).lean(),
    model.countDocuments(query),
  ]);
  return {
    docs,
    page,
    limit,
    totalDocs,
    totalPages: Math.ceil(totalDocs / limit),
    hasNextPage: page * limit < totalDocs,
  };
};

module.exports = paginate;
