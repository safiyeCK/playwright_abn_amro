Opdracht: automatiseer de gegeven scenario's met Playwright. Je bent vrij om JS of TS te gebruiken. Rapportage is nog niet relevant 

1.	Alleen, 35 jaar, vast contract, geen schulden, geen koophuis
2.	Alleen, 35 jaar, vast contract, alle schulden, geen koophuis
3.	Alleen, 35 jaar, vast contract, geen schulden, wel een koophuis
4.	Alleen, 62 jaar, vast contract, geen schulden, geen koophuis

url =>  https://www.abnamro.nl/nl/prive/hypotheken/maximale-hypotheek-berekenen-verder.html

*********************
Test Case ID: TC01
Purpose: Verify the maximum mortgage calculation for a user who is single, 35 years old, has a permanent contract, has no debts, and does not own a house.

Pre-Condition: The mortgage calculation page must be accessible and available before starting the tests; the user should be able to fill out the form without logging in

No	       Steps
1	Go to the mortgage calculation page
2	Reject cookies (“Niet akkoord”).
3	Click the “Reken verder” button.
4	Click the “Verder zonder inloggen” option. 
5	Select the “Ik koop alleen” option.
6	Enter “35” in the age field.Click the “Ok, ga verder” button	
7	Select “Vast contract” as the work situation.Click the “Ok, ga verder” button.	
8	Enter a valid value in the gross income field. Click the “Ok, ga verder” button.	
9	For the question “Heeft u een studieschuld?”, select “Nee”.
10	For the question “Heeft u leningen?”, select “Nee”.
11	For the question “Betaalt u alimentatie?”, select “Nee”
12	For the question “Heeft u al een koopwoning?”, select “Nee”.
13	Enter a valid value in the “Hoeveel geld wilt u zelf inbrengen?” field. Click the “Ok, ga verder” button.	
14	Verify to the “Maximale hypotheek” heading and the calculated mortgage amount should be visible on the screen.

************************
Test Case ID: TC02
Purpose:  Verify the maximum mortgage calculation for a user who is single, 35 years old, has a permanent contract, has all types of debts, and does not own a house.

Pre-Condition: The mortgage calculation page must be accessible and available before starting the tests; the user should be able to fill out the form without logging in


No         Steps
1- Go to the mortgage calculation page.
2- Reject cookies (“Niet akkoord”).
3- Click the “Reken verder” button.
4- Select the “Verder zonder inloggen” option.
5- Select the “Ik koop alleen” option.
6- Enter “35” in the age field. Click the “Ok, ga verder” button.
7- Select “Vast contract” as the work situation. Click the “Ok, ga verder” button. 
8- Enter the "Wat is uw bruto inkomen per jaar?". Click the “Ok, ga verder” button. 
9- “Heeft u een studieschuld?”, select “Ja” 
    Enter the "Wat is uw DUO maandbedrag"?. Click the “Ok, ga verder” button.
10- “Heeft u leningen?”, select “Ja” 
    Enter the "Wat kost u dat per maand?". Click the “Ok, ga verder” button.
11- “Betaalt u alimentatie?”, select “Ja”
    Enter the "Hoeveel per maand?" Click the “Ok, ga verder” button.
12- “Heeft u al een koopwoning?”, select “Nee”
13- Enter the "Hoeveel geld wilt u zelf inbrengen?".Click the “Ok, ga verder” button.
14- Verify to the “Maximale hypotheek” heading and the calculated mortgage amount should be visible on the screen


*******************************

Test Case ID: TC03
Purpose: Verify the maximum mortgage calculation for a user who is single, 35 years old, has a permanent contract, has no debts, and already owns a house.

Pre-Condition: The mortgage calculation page must be accessible and available before starting the tests; the user should be able to fill out the form without logging in

No	       Steps
1	Go to the mortgage calculation page
2	Reject cookies (“Niet akkoord”).
3	Click the “Reken verder” button.
4	Click the “Verder zonder inloggen” option. 
5	Select the “Ik koop alleen” option.
6	Enter “35” in the age field.Click the “Ok, ga verder” button	
7	Select “Vast contract” as the work situation.Click the “Ok, ga verder” button.
9	Enter the "Wat is uw bruto inkomen per jaar?" Click the “Ok, ga verder” button.	
10	For the question “Heeft u een studieschuld?”, select “Nee”.
11	For the question “Heeft u leningen?”, select “Nee”.
12	For the question “Betaalt u alimentatie?”, select “Nee”
13	For the question “Heeft u al een koopwoning?”, select “Ja”.
14 Enter the “Wat is uw koopwoning waard?” Click the “Ok, ga verder” button. 
15 Enter the “Hoe hoog is uw uitstaande hypotheekschuld?” Click the “Ok, ga verder” button.
16-	Enter the “Hoeveel geld wilt u zelf inbrengen?” Click the “Ok, ga verder” button.	
17	Verify to the “Maximale hypotheek” heading and the calculated mortgage amount should be visible on the screen.

***********************************

Test Case ID: TC04
Purpose: Verify the maximum mortgage calculation for a user who is single, 62 years old, has a permanent contract, has no debts, and does not own a house.

Pre-Condition: The mortgage calculation page must be accessible and available before starting the tests; the user should be able to fill out the form without logging in

No	       Steps
1	Go to the mortgage calculation page
2	Reject cookies (“Niet akkoord”).
3	Click the “Reken verder” button.
4	Click the “Verder zonder inloggen” option. 
5	Select the “Ik koop alleen” option.
6	Enter “62” in the age field.Click the “Ok, ga verder” button
7	Select “Vast contract” as the work situation.Click the “Ok, ga verder” button.
8	Enter the "Wat is uw bruto inkomen per jaar?" Click the “Ok, ga verder” button.	
9	For the question “Weet u wat straks het pensioeninkomen is?”, select “Nee”.
10	For the question “Heeft u leningen?”, select “Nee”.
11	For the question “Betaalt u alimentatie?”, select “Nee”
12	For the question “Heeft u al een koopwoning?”, select “Nee”.
13	Enter the “Hoeveel geld wilt u zelf inbrengen?” 	Click the “Ok, ga verder” button.
14	Verify to the “Maximale hypotheek” heading and the calculated mortgage amount should be visible on the screen.


3 odev=>
1=> 3 adimi birlestir. yani borcun var mi- ja sonra borcu gir- sonra ok ga verder.. 
2=> gittigin her sayfada dogru sayfada misin control Enter
3=>Diger siklardaki ilerlemeleri de test et yani vast kontrat degilde baskasi olsa nasil olur gibi..


npm run allure:chrome