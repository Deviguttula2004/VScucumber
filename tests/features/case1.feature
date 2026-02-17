Feature:home_Search
Scenario: validate google search page working

Given  brower is open
And  user is on google search page
When  user enters atleast in search page
Then  user is navigated to search results
