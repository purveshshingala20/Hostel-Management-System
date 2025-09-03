from django.contrib import admin
from .models import NewApplication,Student,Room,RoomChangeRequest,Complaint,Attendance

@admin.register(NewApplication)
class NewApplicationAdmin(admin.ModelAdmin):
    list_display = ('student_id', 'name', 'email', 'phone', 'date')
    readonly_fields = ('student_id', 'password', 'date')


admin.site.register(Student)
admin.site.register(Room)
admin.site.register(RoomChangeRequest)
admin.site.register(Complaint)
admin.site.register(Attendance)