# 🍔 burger-feedback-api

This is a Node.js-based microservice designed to manage burger feedbacks.

## 🛠️ Quick Start

1. Create Docker containers for the production and test databases:

```bash
docker run -d \
  --name mongo_burger_feedback_api \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  -v mongo_dev_data:/data/db \
  mongo:latest

docker run -d \
  --name mongo_burger_feedback_api_test \
  -p 27018:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  -v mongo_test_data:/data/db \
  mongo:latest
```

> Note: You can always delete them with command like this:

```bash
docker rm -f mongo_burger_feedback_api mongo_burger_feedback_api_test
```

2. Clone the repository:

```bash
git clone https://github.com/IlliaFransua/burger-feedback-api
cd ./burger-feedback-api
```

3. Create `.env` and `.env.test` files and write your database credentials:

> Note: If you created Docker containers following the example above, you can just rename `.env.example` to `.env` and `.env.test.example` to `.env.test`

4. Build the project and run the tests:

```bash
npm i
npm run build
npm run test
```

> Note: You can view the test coverage percentage using the command `npm run coverage`

5. Run the project:

```bash
npm start
```

6. Open `./bruno` folder in Bruno and you can play around with requests.

> Note: [Bruno](https://www.usebruno.com/) is an open source project that's a very good analogue of [Postman](https://www.postman.com/). It does not require registration, and its interface is very minimalistic, while still offering all the necessary functionality.

## 🌐 Endpoints

| **Action**                          | **Endpoint**                                                                            | **HTTP Method** | **Purpose**                                                                                                                                                                                           |
| ----------------------------------- | --------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create a new feedback               | `/api/burgers/feedbacks`<br><br>`{`<br>`burgerId: number,` <br>`comment: string`<br>`}` | `POST`          | Accepts a `FeedbackCreateRequest` object, validates `burgerId` and `comment`. Saves the feedback and returns 201 Created.                                                                             |
| Get feedbacks (filtered)            | `/api/burgers/feedbacks?burgerId=1&size=10&from=0`                                      | `GET`           | Returns a feedback list for a specific `burgerId`. Supports filtering via the query parameters `size` and `from`. The `from` and `size` parameters are not necessarily – default values will be used. |
| Get feedback counts for each burger | `/api/burgers/feedbacks/_counts`<br><br>`{`<br>`burgerIds: number[]`<br>`}`             | `POST`          | Accepts a list of `burgerIds` (an array of 1 to 50 elements). Returns the number of feedbacks for each ID, including 0 for those with no reviews.                                                     |

## ❗ Important to know

In the current version of the project, return status codes in bad scenarios will return code 200 or 400. This is due a bad error handler.

> Note: If anyone decides to fix the status codes, please also fix the tests and add there correct status code checks.
