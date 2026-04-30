#---------------------------------------------------------------------------------------------------
@positive
Feature: Test GET call verify response
#---------------------------------------------------------------------------------------------------

#---------------------------------------------------------------------------------------------------
Scenario: C00000001 - GET product by id returns JSON with core fields
#---------------------------------------------------------------------------------------------------
  # Expected body is classpath JSON; update data/getProduct1Expected.json if DummyJSON changes product 1
  * def expected = read('classpath:poc/api/dummyjson/data/getProduct1Expected.json')
  Given url baseUrl
  And path 'products', 1
  When method get
  Then status 200
  And match response == expected
