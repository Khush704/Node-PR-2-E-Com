

//delete product account
productRouter.delete("/:id", productController.deleteProduct);

//update product
productRouter.patch("/:id", productController.updateProduct);