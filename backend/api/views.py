from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Employee, Attendance
from .serializers import EmployeeSerializer, AttendanceSerializer

class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
    lookup_field = 'employee_id'
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=['get'])
    def next_id(self, request):
        last_employee = Employee.objects.order_by('-id').first()
        if last_employee and last_employee.employee_id.startswith('EMP'):
            try:
                last_id = int(last_employee.employee_id.replace('EMP', ''))
                new_id = f"EMP{last_id + 1:03d}"
            except ValueError:
                new_id = "EMP001"
        else:
            new_id = "EMP001"
        return Response({'next_id': new_id})

class AttendanceViewSet(viewsets.ModelViewSet):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]
    queryset = Attendance.objects.all()

    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Filter by employee if provided
        employee_id = self.request.query_params.get('employee_id')
        if employee_id:
            queryset = queryset.filter(employee__employee_id=employee_id)
            
        # Filter by date range
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        
        if start_date and end_date:
            queryset = queryset.filter(date__range=[start_date, end_date])
        elif start_date:
            queryset = queryset.filter(date__gte=start_date)
            
        return queryset
