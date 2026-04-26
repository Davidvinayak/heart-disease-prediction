from django.shortcuts import render

# Create your views here.
import joblib
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

# Load model
model = joblib.load("../model.pkl")

@csrf_exempt
def predict(request):
    if request.method == "POST":
        data = json.loads(request.body)

        values = [[
            data['male'],
            data['age'],
            data['education'],
            data['currentSmoker'],
            data['cigsPerDay'],
            data['BPMeds'],
            data['prevalentStroke'],
            data['prevalentHyp'],
            data['diabetes'],
            data['totChol'],
            data['sysBP'],
            data['diaBP'],
            data['BMI'],
            data['heartRate'],
            data['glucose']
        ]]

        result = model.predict(values)[0]

        return JsonResponse({"prediction": int(result)})

    # 👇 ADD THIS PART (IMPORTANT)
    return JsonResponse({"message": "Send POST request"})