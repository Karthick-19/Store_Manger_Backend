const Product = require("../models/product");

const getAllProductsStatic = async (req, res) => {
  const search = "d";
  // const product = await Product.find({
  //   name: { $regex: search, $options: "i" }
  // });
  const product = await Product.find({
    // page: 2,
    featured: true,
    price: { $gt: 30 },
  });
  res.status(200).json({ product, nBHits: product.length });
};

const getAllProducts = async (req, res) => {
  const { featured, company, name, sort, fields, numericFilters } = req.query;
  const queryObject = {};
  if (featured) {
    queryObject.featured = featured === "true" ? true : false;
  }
  if (company) {
    queryObject.company = company;
  }
  if (name) {
    //passing in a regular expression function and options i means case sensitive
    queryObject.name = { $regex: name, $options: "i" };
  }
  let result = Product.find(queryObject);
  if (sort) {
    const sortList = sort.split(",").join(" ");
    result = result.sort(sortList);
  } else {
    result = result.sort("createdAt");
  }
  if (fields) {
    const fielsList = fields.split(",").join(" ");
    result = result.select(fielsList);
  }
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  if (numericFilters) {
    const operatorMap = {
      ">": "$gt",
      "<": "$lt",
      ">=": "$gte",
      "<=": "$lte",
      "=": "eq",
    };
    const regEx = /\b(<|>|<=|>=|=)\b/g;
    let filters = numericFilters.replace(
      regEx,
      (match) => `-${operatorMap[match]}-`
    );
    const options = ["price", "rating"];
    filters = filters.split(",").forEach((item) => {
      const [field, operator, value] = item.split("-");
      if (options.includes(field)) {
        queryObject[field] = { [operator]: Number(value) };
      }
    });
    console.log(queryObject);
  }
  result = result.skip(skip).limit(limit);
  const products = await result;
  res.status(200).json({ products, nBHits: products.length });
};

const getSingleProduct = async (req, res) => {
  const product = await Product.find();
};
module.exports = { getAllProducts, getAllProductsStatic };
