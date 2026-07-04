const Order = require("../models/Order");

exports.createOrder = async (
  req,
  res
) => {
  try {

    const {
      orderItems,
      totalPrice,
      isPaid
    } = req.body;

    const order =
      await Order.create({
        user: req.user.id,
        orderItems,
        totalPrice,
        isPaid:
          isPaid || false,
      });

    res.status(201).json(order);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};

exports.getMyOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find({
        user: req.user.id,
      });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getAllOrders =
async (req, res) => {

  try {

    const orders =
      await Order.find()
        .populate(
          "user",
          "name email"
        );

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};
exports.updateOrderStatus =
async (req, res) => {

  try {

    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status:
            req.body.status,
        },
        {
          new: true,
        }
      );

    res.json(order);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};