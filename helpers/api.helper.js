async function createUser(apiContext, name, job) {
  const response = await apiContext.post('https://reqres.in/api/users', {
    data: { name, job },
    headers: {
      'x-api-key': 'reqres-free-v1', 
    },
  });

 
  console.log('Status răspuns API:', response.status());
  console.log('Corp răspuns API:', await response.text());

  
  if (!response.ok()) {
    throw new Error(`Cererea API a eșuat cu statusul ${response.status()}`);
  }

  const user = await response.json();
  return user;
}


async function loginViaAPI(request) {
  const response = await request.post('https://reqres.in/api/login', {
    data: {
      email: 'eve.holt@reqres.in',  
      password: 'pistol'  
    },
    headers: {
      'x-api-key': 'reqres-free-v1',  
    }
  });

 
  console.log('Login Status:', response.status());
  console.log('Login Response Body:', await response.text());

  if (!response.ok()) {
    throw new Error('Autentificare eșuată');
  }

  const body = await response.json();
  return body.token;  
}

module.exports = { createUser, loginViaAPI };

