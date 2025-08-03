import pytest
import pytest_asyncio
from httpx import AsyncClient
from fastapi import status

import sys
import os

current_dir = os.path.dirname(os.path.abspath(__file__))
app_dir = os.path.dirname(os.path.dirname(current_dir))
sys.path.append(app_dir)

from config import get_settings
from main import app 



settings = get_settings()


async def get_mock_email():
    from uuid import uuid4

    return f"{uuid4()}@example.com"


@pytest_asyncio.fixture(autouse=True)
async def client():
    async with AsyncClient(app=app, base_url="http://localhost:8000") as ac:
        yield ac


@pytest.mark.asyncio
async def test_initialize_register(client):
    email = await get_mock_email()
    response = await client.post("/api/users/register", json={"email": email})
    assert response.status_code == status.HTTP_201_CREATED
    assert "email" in response.json()

    response = await client.post("/api/users/register", json={"email": email})
    assert response.status_code == status.HTTP_400_BAD_REQUEST



@pytest.mark.asyncio
async def test_verify_otp(client):
    email = await get_mock_email()
    response = await client.post("/api/users/register", json={"email": email})
    assert response.status_code == status.HTTP_201_CREATED
    
    otp = input("Enter OTP: ")

    response = await client.post("/api/users/verifyOTP", json={"email": email, "otp": otp})
    assert response.status_code == status.HTTP_200_OK
    assert response.json()["verify"] == True


@pytest.mark.asyncio
async def test_finalize_register(client):
    # Create fake email
    email = await get_mock_email()

    response = await client.post("/api/users/register", json={"email": email})

    response = await client.post(
        f"/api/users/setCredentials",
        json={"email": email,"name": "123456", "password": "strongpassword" },
    )
    assert response.status_code == status.HTTP_400_BAD_REQUEST

    otp = input("Enter OTP: ")

    # Assuming OTP is sent and is '123456'
    response = await client.post("/api/users/verifyOTP", json={"email": email, "otp": otp})
    assert response.status_code == status.HTTP_200_OK
    assert response.json()["verify"] == True

    response = await client.post(
        f"/api/users/setCredentials",
        json={"email": email,"name": "123456", "password": "strongpassword" },
    )
    assert response.status_code == status.HTTP_201_CREATED


@pytest.mark.asyncio
async def test_signin(client):
    # Create fake email
    email = await get_mock_email()

    response = await client.post("/api/users/register", json={"email": email})

    otp = input("Enter OTP: ")

    # Assuming OTP is sent and is '123456'
    response = await client.post("/api/users/verifyOTP", json={"email": email, "otp": otp})
    assert response.status_code == status.HTTP_200_OK
    assert response.json()["verify"] == True

    response = await client.post(
        f"/api/users/setCredentials",
        json={"email": email,  "name": "123456","password": "strongpassword"},
    )
    assert response.status_code == status.HTTP_201_CREATED

    response = await client.post(
        "/api/users/token",
        data={
            "grant_type": "password",
            "username": email,
            "password": "strongpassword",
        },
    )
    assert response.status_code == status.HTTP_200_OK
    assert "access_token" in response.json()


@pytest.mark.asyncio
async def test_me(client):
    # Create fake email
    email = await get_mock_email()

    response = await client.post("/api/users/register", json={"email": email})

    otp = input("Enter OTP: ")

    # Assuming OTP is sent and is '123456'
    response = await client.post("/api/users/verifyOTP", json={"email": email, "otp": otp})
    assert response.status_code == status.HTTP_200_OK
    assert response.json()["verify"] == True

    response = await client.post(
        f"/api/users/setCredentials",
        json={"email": email, "name": "123456" ,"password": "strongpassword"},
    )
    assert response.status_code == status.HTTP_201_CREATED

    response = await client.post(
        "/api/users/token",
        data={
            "grant_type": "password",
            "username": email,
            "password": "strongpassword",
        },
    )
    assert response.status_code == status.HTTP_200_OK
    assert "access_token" in response.json()
    access_token = response.json()["access_token"]


    headers = {"Authorization": f"Bearer {access_token}"}
    response = await client.get("/api/users/Me", headers=headers)

    assert response.status_code == status.HTTP_200_OK
    assert response.json()["email"] == email
    assert response.json()["name"] == "123456"
