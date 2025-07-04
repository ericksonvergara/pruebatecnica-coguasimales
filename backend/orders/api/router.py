from rest_framework.routers import DefaultRouter
from orders.api.views import OrderApiViewSet, OrdersProductsApiViewSet


router_orders = DefaultRouter()


router_orders.register(
    prefix='orders', basename='orders', viewset=OrderApiViewSet)
router_orders.register(
    prefix='orders-products', basename='orders-products', viewset=OrdersProductsApiViewSet)
