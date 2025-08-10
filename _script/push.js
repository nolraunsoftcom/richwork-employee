const {JWT} = require('google-auth-library');
const axios = require('axios');

const TOKEN =
  'dtcVfG5e0UjTisYJUJHTHJ:APA91bGpJ3P3nKHzz8Puf6h84ddJfvBpCC4ZXRvO8DkdZU887dEyfG7YGyD3NBHYqsKbtalV_yW_I5aBpT8C895nLqAr9kXCNSjU_NS13Ldc4lfbujp9Ceo';
const key = require('./../_files/richwork-by-appify-firebase-adminsdk-fbsvc-60ed13a989.json');

function getAccessToken() {
  return new Promise(function (resolve, reject) {
    const jwtClient = new JWT(
      key.client_email,
      null,
      key.private_key,
      ['https://www.googleapis.com/auth/cloud-platform'],
      null,
    );
    jwtClient.authorize(function (err, tokens) {
      if (err) {
        reject(err);
        return;
      }
      resolve(tokens.access_token);
    });
  });
}

getAccessToken()
  .then(res => {
    return axios.post(
      'https://fcm.googleapis.com/v1/projects/richwork-by-appify/messages:send',

      {
        message: {
          token: TOKEN,
          notification: {
            title: 'test title',
            body: 'test body',
          },
          data: {
            link: '/4',
          },
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${res}`,
        },
      },
    );
  })
  .then(res => {
    console.log(res.data);
  })
  .catch(e => {
    console.log(e);
  });
