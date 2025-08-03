FROM tiangolo/uvicorn-gunicorn-fastapi:python3.11

RUN apt-get -o Acquire::Check-Valid-Until=false update

COPY ./requirements.txt /app/requirements.txt

RUN pip install --no-cache-dir --upgrade -r /app/requirements.txt

COPY ./app /app/app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]