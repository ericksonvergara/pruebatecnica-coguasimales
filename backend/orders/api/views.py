from rest_framework import status
from rest_framework.viewsets import ModelViewSet
from django_filters.rest_framework import DjangoFilterBackend
from orders.api.serializers import OrderSerializer, OrdersProductsSerializer

# Create your views here.


class OrderApiViewSet(ModelViewSet):
    serializer_class = OrderSerializer
    queryset = OrderSerializer.Meta.model.objects.all()
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['user']


class OrdersProductsApiViewSet(ModelViewSet):
    serializer_class = OrdersProductsSerializer
    queryset = OrdersProductsSerializer.Meta.model.objects.all()
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['order']
