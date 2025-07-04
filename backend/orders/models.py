from django.db import models
from users.models import User
from products.models import Product
from decimal import Decimal

# Create your models here.


class Order(models.Model):
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name='orders')
    total_price = models.DecimalField(
        max_digits=10, decimal_places=2, default=Decimal('0.00'))
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} - {self.created_at.strftime('%Y-%m-%d %H:%M:%S')} by {self.user.username}"


class OrdersProducts(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name='order_products')
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name='product_orders')
    unit_price = models.DecimalField(
        max_digits=10, decimal_places=2, default=Decimal('0.00'))
    quantity = models.PositiveIntegerField(default=1)
    subtotal = models.DecimalField(
        max_digits=10, decimal_places=2, default=Decimal('0.00'))

    def __str__(self):
        return f"Order {self.order_id.created_at} - Product {self.product_id} - Quantity {self.quantity}"

    def fetch_and_set_unit_price(self):
        # Seteamos el valor de precio con el precio del producto en el instante que se agregó al carrito (para evitar que al actualizar el producto me cambie este pedido)
        self.unit_price = self.product.price
        self.subtotal = self.unit_price * self.quantity

    def save(self, *args, **kwargs):
        # Aseguramos que el unit_price y subtotal se calculen antes de guardar
        self.fetch_and_set_unit_price()
        super().save(*args, **kwargs)
        # Actualizamos el total del pedido al agregar un producto
        order = self.order
        total = sum(item.subtotal for item in order.order_products.all())
        order.total_price = total
        order.save()
