const cds = require('@sap/cds')
const axios = require('axios')

module.exports = cds.service.impl(function () {

  this.on('READ', 'Employees', async () => {

    // Call external REST API
    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/users'
    )

    // Map external JSON to OData entity
    return response.data.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      street: user.address?.street,
      city: user.address?.city,
      latitude: user.address?.geo?.lat,
      longitude: user.address?.geo?.lng
    }))
  })

})
