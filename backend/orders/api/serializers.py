from rest_framework import serializers
from orders.models import Order, OrdersProducts


class OrderSerializer(serializers.ModelSerializer):
    # created_at = serializers.DateTimeField(format="%Y-%m-%d %H:%M")

    class Meta:
        model = Order
        fields = ('id', 'user', 'total_price', 'created_at')


class OrdersProductsSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrdersProducts
        fields = ('id', 'order', 'product',
                  'unit_price', 'quantity', 'subtotal')
