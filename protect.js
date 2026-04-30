import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const { token } = req.headers;
  const decoded = jwt.verify(token, process.env.SECRET_KEY);
  console.log(decoded);

  if (decoded.id == 100) {
    req.id = decoded.id;
    next();
  } else {
    return res.json({ success: false, message: "Veuiiler vous authentifier" });
  }
};
