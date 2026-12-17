// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"Jon Green","layouts":{"wide":{"W":816,"H":480,"Ht":480,"map":[[236.7,210.8],[499.6,85.1],[354.7,307.3],[334.0,80.8],[505.2,106.7],[256.1,221.4],[329.5,102.5],[484.1,100.4],[313.7,88.6],[452.9,327.0],[496.1,126.8],[506.5,321.5],[585.5,211.3],[360.1,327.1],[487.0,309.2],[475.5,328.9],[551.7,189.9],[568.9,230.3],[351.2,96.0],[337.8,295.1],[507.9,292.5],[333.9,316.3],[340.3,337.0],[345.0,118.2],[493.8,339.6],[563.5,208.7],[475.1,120.7],[465.6,307.6],[476.8,289.8],[547.6,224.2]],"time":[[624.2,402.8],[776.0,121.5],[776.0,332.5],[715.9,51.2],[725.4,121.5],[725.4,402.8],[734.9,51.2],[684.3,121.5],[674.8,51.2],[665.3,271.7],[665.3,121.5],[665.3,252.7],[674.8,191.8],[674.8,332.5],[684.3,252.7],[684.3,271.7],[614.7,191.8],[633.7,191.8],[624.2,51.2],[633.7,323.0],[624.2,262.2],[614.7,323.0],[614.7,342.0],[573.6,51.2],[523.0,262.2],[472.4,191.8],[472.4,121.5],[431.3,262.2],[412.3,262.2],[270.0,191.8]],"labels":[{"x":326.8,"y":22.3,"size":14.3,"lines":["News and","misinformation online"],"w":168,"anchor":"middle"},{"x":493.7,"y":25.1,"size":14.3,"lines":["Elite rhetoric","and ideology"],"w":112,"anchor":"middle"},{"x":631.7,"y":206.9,"size":14.3,"lines":["Candidates and","representation"],"w":112,"anchor":"start"},{"x":490.9,"y":395.6,"size":15.4,"lines":["Race, voting","and democracy"],"w":112,"anchor":"middle"},{"x":329.1,"y":387.5,"size":14.3,"lines":["Science, health","and COVID-19"],"w":120,"anchor":"middle"},{"x":190.3,"y":208.8,"size":13.2,"lines":["Methods for text","and experiments"],"w":118,"anchor":"end"}],"halos":[{"x":326.8,"y":93.0,"r":46.3},{"x":493.7,"y":95.8,"r":46.3},{"x":575.4,"y":210.1,"r":46.3},{"x":490.9,"y":324.9,"r":53.3},{"x":329.1,"y":324.9,"r":46.3},{"x":237.0,"y":211.8,"r":36.6}],"axis":{"left":270,"right":40,"top":8,"lane":70.3,"y0":2016,"y1":2026}},"tall":{"W":403,"H":508,"Ht":580,"map":[[215.3,80.7],[87.9,338.2],[305.6,193.0],[92.0,158.0],[126.3,344.2],[225.9,100.1],[101.1,195.4],[105.4,352.0],[86.0,179.2],[295.4,335.2],[107.9,330.4],[340.1,329.8],[207.0,422.3],[298.3,172.7],[309.4,352.5],[336.9,307.3],[193.0,396.9],[214.7,400.7],[106.9,173.1],[323.6,203.6],[318.3,332.9],[338.8,187.9],[320.5,176.2],[122.9,188.7],[332.1,349.8],[229.0,417.8],[127.1,321.9],[302.6,314.8],[316.4,299.2],[235.6,396.5]],"time":[[367.6,409.0],[132.2,547.0],[308.8,547.0],[63.9,501.0],[132.2,501.0],[367.6,501.0],[82.9,501.0],[141.8,455.0],[73.4,455.0],[240.4,464.5],[122.8,455.0],[240.4,445.5],[191.1,455.0],[308.8,455.0],[259.4,445.5],[259.4,464.5],[181.6,409.0],[200.6,409.0],[73.4,409.0],[318.2,399.5],[249.9,409.0],[299.2,399.5],[299.2,418.5],[73.4,363.0],[249.9,317.0],[191.1,271.0],[132.2,271.0],[259.4,225.0],[240.4,225.0],[191.1,87.0]],"labels":[{"x":97.5,"y":44.0,"size":14.3,"lines":["News and","misinformation online"],"w":168,"anchor":"middle"},{"x":100.3,"y":400.3,"size":14.3,"lines":["Elite rhetoric","and ideology"],"w":112,"anchor":"middle"},{"x":214.6,"y":482.0,"size":14.3,"lines":["Candidates and","representation"],"w":112,"anchor":"middle"},{"x":329.4,"y":405.6,"size":15.4,"lines":["Race, voting","and democracy"],"w":112,"anchor":"middle"},{"x":329.4,"y":102.3,"size":14.3,"lines":["Science, health","and COVID-19"],"w":120,"anchor":"middle"},{"x":216.3,"y":21.2,"size":13.2,"lines":["Methods for text","and experiments"],"w":118,"anchor":"middle"}],"halos":[{"x":97.5,"y":170.8,"r":46.3},{"x":100.3,"y":337.7,"r":46.3},{"x":214.6,"y":419.4,"r":46.3},{"x":329.4,"y":334.9,"r":53.3},{"x":329.4,"y":173.1,"r":46.3},{"x":216.3,"y":81.0,"r":36.6}],"axis":{"tall":true,"left":44,"top":64,"colw":58.8,"yh":46,"y0":2016,"y1":2026,"names":[["News and","misinformation","online"],["Elite","rhetoric","and","ideology"],["Candidates","and","representation"],["Race,","voting and","democracy"],["Science,","health and","COVID-19"],["Methods for","text and","experiments"]],"fs":8.5}}},"themes":[{"id":"news-and-misinformation-online","name":"News and misinformation online","color":"#0b4f6c"},{"id":"elite-rhetoric-and-ideology","name":"Elite rhetoric and ideology","color":"#c2563f"},{"id":"candidates-and-representation","name":"Candidates and representation","color":"#b07d1a"},{"id":"race-voting-and-democracy","name":"Race, voting and democracy","color":"#5a5ea8"},{"id":"science-health-and-covid-19","name":"Science, health and COVID-19","color":"#2f7f7a"},{"id":"methods-for-text-and-experiments","name":"Methods for text and experiments","color":"#5f8a3a"}],"papers":[{"t":"Machine Learning for Experiments in the Social Sciences","h":"Machine Learning for Experiments","a":["Jon Green","Mark H. White II"],"v":"Cambridge University Press, Elements Series in Experimental Political Science","y":"2023","w":false,"u":"https://doi.org/10.1017/9781009168236","s":"A practical introduction to machine learning for readers who are familiar with experiments.","ab":"Causal inference and machine learning are typically introduced in the social sciences separately as theoretically distinct methodological traditions. However, applications of machine learning in causal inference are increasingly prevalent. This Element provides theoretical and practical introductions to machine learning for social scientists interested in applying such methods to experimental data. We show how machine learning can be useful for conducting robust causal inference and provide a theoretical foundation researchers can \u2026","f":"","th":5},{"t":"Political Pundits and the Maintenance of Ideological Coalitions","h":"Pundits and ideological coalitions","a":["Allison Wan","Jon Green"],"v":"Political Behavior","y":"2026","w":false,"u":"https://doi.org/10.1007/s11109-026-10156-5","s":"","ab":"","f":"","th":1},{"t":"Representation in Science and Trust in Scientists in the United States","h":"Representation in science and trust in scientists","a":["James Druckman","Katherine Ognyanova","Alauna Safarpour","Jonathan Schulman","Kristin Lunz Trujillo","Ata Uslu","Jon Green","Matthew Baum","Alexi Quintana","Hong Qu","Roy Perlis","David Lazer"],"v":"Nature Human Behaviour","y":"2026","w":false,"u":"https://doi.org/10.1038/s41562-025-02358-4","s":"","ab":"American scientists are notably unrepresentative of the population. The disproportionately small number of scientists who are women, Black, Hispanic or Latino, from rural areas, religious, and from lower socioeconomic backgrounds has consequences. Specifically, it means that, relative to their counterparts, individuals who identify as such are more dissimilar and more socially distant from scientists. These individuals, in turn, have less trust in scientists, which has palpable implications for health decisions \u2026","f":"","th":4},{"t":"Using co-sharing to identify use of mainstream news for promoting potentially misleading narratives","h":"Mainstream news in misleading narratives","a":["Pranav Goel","Jon Green","David Lazer","Philip Resnik"],"v":"Nature Human Behaviour","y":"2025","w":false,"u":"https://doi.org/10.1038/s41562-025-02223-4","s":"Uses co-sharing behavior and narrative extraction to identify cases of true information from reliable sources being strategically repurposed to promote potentially misleading narratives.","ab":"Much of the research quantifying volume and spread of online misinformation measures the construct at the source level, identifying a set of specific unreliable domains that account for a relatively small share of news consumption. This source-level dichotomy obscures the potential for users to repurpose factually true information from reliable sources to advance misleading narratives. We demonstrate this potentially far more prevalent form of misinformation by identifying articles from reliable \u2026","f":"","th":0},{"t":"Meet the Press: Gendered Conversational Norms in Televised Political Discussions","h":"Meet the Press","a":["Daniel Naftel","Jon Green","Kelsey Shoub","Jared Edgerton","Mallory Wagner","Skyler Cranmer"],"v":"Journal of Politics","y":"2025","w":false,"u":"https://doi.org/10.1086/732995","s":"Testing relationships between gender composition, conversational norms, and participatory equality in televised political discussions.","ab":"Televised political commentary offers a prominent venue for elites to interact with one another, modeling political talk for large numbers of viewers. When do televised discussions between political pundits reproduce or mitigate gender inequality? Extending prior work on descriptive representation and decision rules in formal deliberative settings, we examine the participatory consequences of gender composition and conversational norms on over 6,000 informal, panel-style discussions that aired on American television news \u2026","f":"","th":1},{"t":"Categorizing topics versus inferring attitudes: a theory and method for analyzing open-ended survey responses","h":"Inferring attitudes from open-ended responses","a":["William Hobbs","Jon Green"],"v":"Political Analysis","y":"2025","w":false,"u":"https://doi.org/10.1017/pan.2024.23","s":"A theory and method for inferring attitudes in open-ended survey responses and other short text documents.","ab":"Past work on closed-ended survey responses demonstrates that inferring stable political attitudes requires separating signal from noise in \u201ctop of the head\u201d answers to researchers\u2019 questions. We outline a corresponding theory of the open-ended response, in which respondents make narrow, stand-in statements to convey more abstract, general attitudes. We then present a method designed to infer those attitudes. Our approach leverages co-variation with words used relatively frequently across respondents to \u2026","f":"","th":5},{"t":"Curation Bubbles","h":"","a":["Jon Green","Stefan McCabe","Sarah Shugars","Hanyu Chwe","Luke Horgan","Shuyang Cao","David Lazer"],"v":"American Political Science Review","y":"2025","w":false,"u":"https://doi.org/10.1017/S0003055424000984","s":"Aligning theory and measurement in political information sharing on social media.","ab":"Information on social media is characterized by networked curation processes in which users select other users from whom to receive information, and those users in turn share information that promotes their identities and interests. We argue this allows for partisan \u201ccuration bubbles\u201d of users who share and consume content with consistent appeal drawn from a variety of sources. Yet, research concerning the extent of filter bubbles, echo chambers, or other \u2026","f":"","th":0},{"t":"The Rhetorical 'What Goes with What': Political Pundits and the Discursive Superstructure of Ideology in U.S. Politics","h":"The rhetorical 'what goes with what'","a":["Jon Green"],"v":"Public Opinion Quarterly","y":"2024","w":false,"u":"https://doi.org/10.1093/poq/nfae060","s":"Uses a sample of political pundits on Twitter to identify ideological structure in political discourse.","ab":"In his foundational essay, Philip Converse (1964) alludes to a small class of political sophisticates who are influential in the social construction and diffusion of ideological belief systems.However, despite their importance to the nature of ideology in the public at large, there is little empirical research focusing on those select few involved in this process of \u201ccreative synthesis\u201d\u2013 and work examining the rhetorical structures that cohere sets of plausibly-independent issue \u2026","f":"","th":1},{"t":"Post-January 6th deplatforming reduced the reach of misinformation on Twitter","h":"Post-January 6th deplatforming","a":["Stefan McCabe","Diogo Ferrari","Jon Green","David Lazer","Kevin Esterling"],"v":"Nature","y":"2024","w":false,"u":"https://doi.org/10.1038/s41586-024-07524-8","s":"","ab":"","f":"","th":0},{"t":"Guns and Democracy: Anti-System Attitudes, Protest, and Support for Violence Among Pandemic Gun-Buyers","h":"Guns and Democracy","a":["Matthew D Simonson","Matthew Lacombe","Jon Green","James N. Druckman"],"v":"Political Research Quarterly","y":"2024","w":false,"u":"https://doi.org/10.1177/10659129241249662","s":"","ab":"The last decade has given rise to substantial concern about democratic backsliding in the U.S. Manifestations include decreased trust in government, conspiratorial beliefs, contentious protests, and support for political violence. Surprisingly, prior work has not explored how these attitudes and behaviors relate to gun-buying, an action that provides people with the means to challenge the state. We address this topic by focusing on the unprecedented gun-buying surge during the COVID-19 \u2026","f":"","th":3},{"t":"Cross-Platform Partisan Positioning in Congressional Speech","h":"","a":["Jon Green","Kelsey Shoub","Rachel Blum","Lindsey Cormack"],"v":"Political Research Quarterly","y":"2024","w":false,"u":"https://doi.org/10.1177/10659129241236685","s":"","ab":"Legislative activity\u2014whether votes or communications\u2014is often represented in a single partisan or ideological dimension. But as lawmakers communicate in various venues (e.g., traditional, direct, or social media), the extent to which these estimates are interchangeable\u2014reflecting a common underlying dimension\u2014is unclear. We estimate a partisan dimension in members\u2019 tweets, Facebook posts, e-newsletters, press releases, and one-minute House floor speeches for the 116th U.S. Congress and test the extent to which representations \u2026","f":"","th":1},{"t":"Cost Sensitivity, Partisan Cues, and Support for the Green New Deal","h":"Support for the Green New Deal","a":["Salil Benegal","Jon Green"],"v":"Journal of Environmental Studies and Sciences","y":"2024","w":false,"u":"https://doi.org/10.1007/s13412-024-00897-2","s":"","ab":"Opponents of climate policy proposals frequently ground their objections in terms of costs. However, it is unclear whether these objections are persuasive to voters considering whether to support such programs. Not only do people have difficulties in understanding large numbers, partisans in particular may place more weight on the originator of a given proposal \u2013 supporting it if their own party proposed it, and opposing it otherwise. We test these \u2026","f":"","th":3},{"t":"Campaign Principal-Agent Problems: Volunteers as Faithful and Representative Agents","h":"Campaign volunteers as agents","a":["Taylor K. Chewning","Jon Green","Hans J.G. Hassell","Matthew R. Miles"],"v":"Political Behavior","y":"2024","w":false,"u":"https://doi.org/10.1007/s11109-022-09836-9","s":"","ab":"","f":"","th":2},{"t":"Covid-19 Spillover Effects onto General Vaccine Attitudes","h":"COVID-19 spillover onto vaccine attitudes","a":["Kristin Lunz Trujillo","Jon Green","Alauna Safarpour","David Lazer","Jennifer Lin","Matthew Motta"],"v":"Public Opinion Quarterly","y":"2024","w":false,"u":"https://doi.org/10.1093/poq/nfad059","s":"","ab":"Even amid the unprecedented public health challenges attributable to the COVID-19 pandemic, opposition to vaccinating against the novel coronavirus has been both prevalent and politically contentious in American public life. In this paper, we theorize that attitudes toward COVID-19 vaccination might \u201cspill over\u201d to shape attitudes toward \u201cpostpandemic\u201d vaccination programs and policy mandates for years to come. We find this to be the case using evidence from a large, original \u2026","f":"","th":4},{"t":"Divisive or Descriptive? How Americans Understand Critical Race Theory","h":"How Americans understand Critical Race Theory","a":["Alauna Safarpour","Kristin Lunz Trujillo","Jon Green","Caroline Pippert","Jennifer Lin","James N. Druckman"],"v":"Journal of Race, Ethnicity, and Politics","y":"2024","w":false,"u":"https://doi.org/10.1017/rep.2023.39","s":"","ab":"Critical Race Theory (CRT) has become a flashpoint of elite political discord, yet how Americans actually perceive CRT is unclear. We theorize that Republican elites utilized a strong framing strategy to re-define CRT as an \u201cempty signifier\u201d representing broader racial and cultural grievances. Using a survey and a pre-registered experiment among U.S. adults (N = 19,060), we find that this strategy worked. Republicans exhibit more familiarity with CRT and hold \u2026","f":"","th":3},{"t":"Social Disruption, Gun Buying, and Anti-System Beliefs","h":"","a":["Matthew Lacombe","Matthew D. Simonson","Jon Green","James N. Druckman"],"v":"Perspectives on Politics","y":"2024","w":false,"u":"https://doi.org/10.1017/S1537592722003322","s":"","ab":"Gun ownership is a highly consequential political behavior. It often signifies a belief about the inadequacy of state-provided security and leads to membership in a powerful political constituency. As a result, it is important to understand why people buy guns and how shifting purchasing patterns affect the composition of the broader gun-owning community. We address these topics by exploring the dynamics of the gun-buying spike that took place during the \u2026","f":"","th":3},{"t":"Inequalities in Online Representation: Who follows their own member of Congress on Twitter?","h":"Who follows their member of Congress on Twitter?","a":["Stefan McCabe","Jon Green","Pranav Goel","David Lazer"],"v":"Journal of Quantitative Description: Digital Media","y":"2023","w":false,"u":"https://doi.org/10.51685/jqd.2023.021","s":"Finds that Twitter users who follow their own member of Congress are older, live in wealthier areas of their district, and are more politically and demographically similar to the member than users who do not.","ab":"Members of Congress increasingly rely on social media to communicate with their constituents and other members of the public in real time. However, despite their increased use, little is known about the composition of members' audiences in these online spaces. We address these questions using a panel of Twitter users linked to their congressional district of residence through administrative data. We provide evidence that Twitter users who followed their own \u2026","f":"","th":2},{"t":"Something to Run For: Stated Motives as Indicators of Candidate Emergence","h":"Something to Run For","a":["Jon Green","Meredith Conroy","Ciera Hammond"],"v":"Political Behavior","y":"2023","w":false,"u":"https://doi.org/10.1007/s11109-023-09872-z","s":"Finds that prospective candidates for state and local office who articulated their interest in localized and goal-congruent terms were likelier to actually run for office than those who articulated their interest in more general or nationalized terms.","ab":"Patterns in candidate emergence affect who voters can choose from, and thus the quality of representative democracy. Despite extensive work considering factors that contribute to political ambition and factors that contribute to candidate emergence separately, we know less about the transition from the former to the latter. We investigate the role of motives using a novel dataset of over 10,000 open-ended statements of interest collected by Run for Something, a \u2026","f":"","th":2},{"t":"Users choose to engage with more partisan news than they are exposed to on Google Search","h":"Partisan news on Google Search","a":["Ronald E. Robertson","Jon Green","Damian Ruck","Katherine Ognyanova","Christo Wilson","David Lazer"],"v":"Nature","y":"2023","w":false,"u":"https://doi.org/10.1038/s41586-023-06078-5","s":"Finds limited evidence that users' search results systematically differ by user partisanship, but stronger evidence that users' engagement with search results does.","ab":"If popular online platforms systematically expose their users to partisan and unreliable news, they could potentially contribute to societal issues such as rising political polarization. This concern is central to the \u2018echo chamber\u2019 and \u2018filter bubble\u2019 debates, which critique the roles that user choice and algorithmic curation play in guiding users to different online information sources. These roles can be measured as exposure, defined as the URLs shown to users \u2026","f":"","th":0},{"t":"Media Use and Vaccine Resistance","h":"","a":["Jon Green","James N. Druckman","Matthew A. Baum","Katherine Ognyanova","Matthew D. Simonson","Roy H. Perlis","David Lazer"],"v":"PNAS Nexus","y":"2023","w":false,"u":"https://doi.org/10.1093/pnasnexus/pgad146","s":"","ab":"Public health requires collective action-the public best addresses health crises when individuals engage in prosocial behaviors. Failure to do so can have dire societal and economic consequences. This was made clear by the disjointed, politicized response to COVID-19 in the United States. Perhaps no aspect of the pandemic exemplified this challenge more than the sizeable percentage of individuals who delayed or refused vaccination. While scholars, practitioners, and the government devised \u2026","f":"","th":4},{"t":"Strategic Discrimination in the 2020 Democratic Primary","h":"Strategic discrimination in the 2020 primary","a":["Jon Green","Brian Schaffner","Sam Luks"],"v":"Public Opinion Quarterly","y":"2023","w":false,"u":"https://doi.org/10.1093/poq/nfac051","s":"","ab":"Primary voters frequently support the candidates they think have a greater chance of winning the general election over the candidates who most closely reflect their policy preferences\u2014a perception referred to as \u201celectability.\u201d While electability is typically taken to mean ideological moderation, recent research highlights the potential for candidates\u2019 demographic characteristics to affect such perceptions. Using a conjoint experiment conducted with a sample of nearly 3,000 likely Democratic primary voters in \u2026","f":"","th":3},{"t":"Depressive Symptoms and Conspiracy Beliefs","h":"","a":["Jon Green","James N. Druckman","Matthew A. Baum","David Lazer","Katherine Ognyanova","Roy H. Perlis"],"v":"Applied Cognitive Psychology","y":"2023","w":false,"u":"https://doi.org/10.1002/acp.4011","s":"","ab":"Conspiratorial beliefs can endanger individuals and societies by increasing the likelihood of harmful behaviors such as the flouting of public health guidelines. While scholars have identified various correlates of conspiracy beliefs, one factor that has received scant attention is depressive symptoms. We use three large surveys to explore the connection between depression and conspiracy beliefs. We find a consistent association, with the extent of the relationship depending on individual and \u2026","f":"","th":4},{"t":"Using General Messages to Persuade on a Politicized Scientific Issue","h":"General messages on a politicized scientific issue","a":["Jon Green","James N. Druckman","Matthew A. Baum","David Lazer","Katherine Ognyanova","Matthew Simonson","Jennifer Lin","Mauricio Santillana","Roy Perlis"],"v":"British Journal of Political Science","y":"2023","w":false,"u":"https://doi.org/10.1017/S0007123422000424","s":"","ab":"Politics and science have become increasingly intertwined. Salient scientific issues, such as climate change, evolution, and stem-cell research, become politicized, pitting partisans against one another. This creates a challenge of how to effectively communicate on such issues. Recent work emphasizes the need for tailored messages to specific groups. Here, we focus on whether generalized messages also can matter. We do so in the context of a highly polarized issue: extreme \u2026","f":"","th":4},{"t":"Online Engagement with 2020 Election Misinformation and Turnout in the 2021 Georgia Runoff Election","h":"Election misinformation and Georgia runoff turnout","a":["Jon Green","William Hobbs","Stefan McCabe","David Lazer"],"v":"Proceedings of the National Academy of Sciences","y":"2022","w":false,"u":"https://doi.org/10.1073/pnas.2115900119","s":"Finds relationships between public engagement with 2020 election conspiracy theories on Twitter and turnout in the 2021 Georgia runoff election.","ab":"Following the 2020 general election, Republican elected officials, including then-President Donald Trump, promoted conspiracy theories claiming that Joe Biden\u2019s close victory in Georgia was fraudulent. Such conspiratorial claims could implicate participation in the Georgia Senate runoff election in different ways\u2014signaling that voting doesn\u2019t matter, distracting from ongoing campaigns, stoking political anger at out-partisans, or providing rationalizations for (lack of) enthusiasm for voting during a transfer of power. Here, we evaluate \u2026","f":"","th":0},{"t":"Does Race Stop at the Water's Edge? Elites, the Public, and Support for Foreign Intervention among White U.S. Citizens over Time","h":"Does Race Stop at the Water's Edge?","a":["Jon Green"],"v":"Political Science Quarterly","y":"2021","w":false,"u":"https://doi.org/10.1002/polq.13168","s":"","ab":"","f":"","th":3},{"t":"It Takes a Motive: Communal and Agentic Articulated Interest and Candidate Emergence","h":"It Takes a Motive","a":["Meredith Conroy","Jon Green"],"v":"Political Research Quarterly","y":"2020","w":false,"u":"https://doi.org/10.1177/1065912920933668","s":"","ab":"More women ran for office in 2018 than any previous election year. This represents progress toward parity, but it remains unclear whether this surge in women\u2019s political ambition signals an easing of the candidate emergence path, which has typically favored men. We leverage over ten thousand intake forms of prospective candidates provided by Run for Something, a candidate recruitment nonprofit founded in 2017, to examine patterns in candidate emergence based \u2026","f":"","th":2},{"t":"Elusive Consensus: Polarization in Elite Communication on the COVID-19 Pandemic","h":"Elusive Consensus","a":["Jon Green","Jared Edgerton","Daniel Naftel","Kelsey Shoub","Skyler Cranmer"],"v":"Science Advances","y":"2020","w":false,"u":"https://doi.org/10.1126/sciadv.abc2717","s":"","ab":"Cues sent by political elites are known to influence public attitudes and behavior. Polarization in elite rhetoric may hinder effective responses to public health crises, when accurate information and rapid behavioral change can save lives. We examine polarization in cues sent to the public by current members of the U.S. House and Senate during the onset of the COVID-19 pandemic, measuring polarization as the ability to correctly classify the partisanship \u2026","f":"","th":1},{"t":"Floating Policy Voters in the 2016 U.S. Presidential Election","h":"Floating policy voters in 2016","a":["Jon Green"],"v":"Electoral Studies","y":"2019","w":false,"u":"https://doi.org/10.1016/j.electstud.2019.03.004","s":"","ab":"","f":"","th":3},{"t":"The Differential Effects of Economic Conditions and Racial Attitudes in the Election of Donald Trump","h":"Economic conditions, racial attitudes and Trump","a":["Jon Green","Sean McElwee"],"v":"Perspectives on Politics","y":"2019","w":false,"u":"https://doi.org/10.1017/S1537592718003365","s":"","ab":"Debates over the extent to which racial attitudes and economic distress explain voting behavior in the 2016 election have tended to be limited in scope, focusing on the extent to which each factor explains white voters\u2019 two-party vote choice. This limited scope obscures important ways in which these factors could have been related to voting behavior among other racial sub-groups of the electorate, as well as participation in the two-party \u2026","f":"","th":3},{"t":"The need for a translational science of democracy","h":"A translational science of democracy","a":["Michael Neblo","William Minozzi","Kevin M. Esterling","Jon Green","Jonathon Kingzette","David M. J. Lazer"],"v":"Science","y":"2016","w":false,"u":"https://doi.org/10.1126/science.aal3900","s":"","ab":"The political science community should focus on how to foster the health of democracy","f":"","th":2}],"links":[[0,28,0.119,"causal, extent, related"],[1,7,0.394,"political pundits and ideology"],[2,4,0.137,"representation, gender, women"],[2,19,0.161,"individuals, trust, health"],[2,29,0.175,"science, health"],[3,6,0.338,"sources, information, content"],[3,8,0.226,"misinformation, reach, twitter"],[3,18,0.254,"news, sources, potentially"],[3,23,0.215,"misinformation, promoting, claims"],[4,7,0.19,"discussions, pundits, relationships"],[4,25,0.104,"women, gendered, examine"],[5,13,0.133,"attitudes, general, large"],[5,14,0.129,"theory, attitudes, survey"],[5,17,0.128,"respondents, open-ended, statements"],[6,10,0.158,"partisan, media, level"],[6,18,0.284,"curation, sources, partisan"],[7,20,0.134,"preferences, ideological, stances"],[8,16,0.12,"twitter"],[8,23,0.173,"misinformation, twitter"],[9,13,0.165,"attitudes, pandemic, covid-"],[9,15,0.462,"pandemic gun buyers"],[9,19,0.176,"government, pandemic, behaviors"],[9,29,0.124,"democracy"],[10,16,0.31,"congressional, members, congress"],[10,19,0.168,"media, facebook, various"],[10,26,0.204,"polarization, members, communication"],[11,20,0.142,"support, policy, voters"],[11,24,0.15,"support, citizens"],[11,27,0.177,"policy, voters"],[12,16,0.139,"representative"],[13,19,0.245,"vaccine, covid-, vaccination"],[13,22,0.196,"vaccine, covid- vaccine, general"],[13,26,0.243,"covid-, pandemic, covid- pandemic"],[14,24,0.192,"race, elites"],[14,26,0.155,"elite, republicans, democrats"],[15,19,0.103,"individuals, covid-, exhibit"],[15,21,0.224,"beliefs, conspiracy, insight"],[16,18,0.157,"online, partisan, real"],[16,23,0.181,"online, twitter, shared"],[17,20,0.164,"candidates, general, respondents"],[17,25,0.561,"stated motives and candidate emergence"],[18,23,0.205,"engagement, online, limited"],[19,21,0.163,"individuals, various, health"],[19,22,0.192,"politicized, vaccine, vaccine resistance"],[19,26,0.175,"covid-, health, pandemic"],[20,25,0.187,"candidates, women, election"],[20,27,0.314,"voters, election, policy"],[20,28,0.205,"election, racial, voters"],[21,23,0.162,"conspiracy, relationship, conspiratorial"],[22,29,0.204,"science, need, focus"],[23,27,0.195,"election"],[23,28,0.3,"election, voting, vote"],[27,28,0.235,"election, voters"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n.rmap { --rmap-ink: #3d4950; --rmap-muted: #636d73; --rmap-title: #0b4f6c; --rmap-link: #137595;\n  --rmap-line: rgba(11, 79, 108, .10); --rmap-mat: #e5eef2;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; color: var(--rmap-muted); font-size: 13px; margin: 6px 0 0; }\n.rmap-views a.rmap-on { color: var(--rmap-ink); font-weight: 600; }\n.rmap-key .rmap-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--rmap-muted); border: 2px solid var(--rmap-muted); margin: 0 4px -1px 10px; }\n.rmap-key .rmap-dot:first-child { margin-left: 0; }\n.rmap-key .rmap-dot.rmap-hollow { background: #fff; }\n.rmap-link { stroke: #9aa9b1; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node circle { stroke-width: 2.4; transition: transform .18s ease-out; }\n.rmap-node.rmap-hot circle { transform: scale(1.6); }\n.rmap-node:focus-visible circle { stroke-width: 4; }\n.rmap-label { font-size: 13.5px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-band { fill: none; stroke: #c3cdd2; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 12.5px; fill: var(--rmap-ink); paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 12.5px; font-weight: 600; text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 12px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #56656d; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 540px; max-width: 100%; background: rgba(255,255,255,.78);\n  -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border: 1px solid #d3dee3; border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(11, 79, 108, .16); padding: 20px 22px 16px; font-size: 15px; line-height: 1.6; }\n.rmap-pop[hidden] { display: none; }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 13px; margin-bottom: 2px; font-weight: 600; }\n.rmap-pop .rmap-t { display: block; font-weight: 600; font-size: 18px; color: var(--rmap-title); line-height: 1.35; margin: 1px 0 6px; }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-s { margin: 14px 0 0; }\n.rmap-pop .rmap-ab { margin: 14px 0 0; color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-go { margin: 12px 0 0; font-weight: 600; }\n@media (prefers-reduced-motion: reduce) { .rmap-node circle { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 16.5px; }\n}\n";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    var render = function (mode) {
      var L = D.layouts[mode], W = L.W, H = L.H;

      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        count[f.th]++;
        return { f: f, theme: f.th, nb: {} };
      });
      P.forEach(function (p, i) { p.m = L.map[i]; p.tm = L.time[i]; p.x = p.m[0]; p.y = p.m[1]; });

      box.innerHTML =
        '<div class="rmap-wrap"><svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Map of ' + P.length + ' papers, grouped by theme"></svg>' +
        '<div class="rmap-pop" role="dialog" aria-label="Paper details" hidden></div></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published <i class="rmap-dot rmap-hollow"></i>Working paper</span>' +
        '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span></p>';
      var svg = box.querySelector("svg"), pop = box.querySelector(".rmap-pop"), wrap = box.querySelector(".rmap-wrap");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: L.Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16, style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        for (var y = A.y0; y <= A.y1; y++) if ((y - A.y0) % every === 0 || y === A.y1)
          el("text", { x: A.left - 8, y: A.top + (y - A.y0 + .5) * A.yh + 4, class: "rmap-year rmap-year-side" }, axis).textContent = y;
      } else {
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis).textContent = t.name;
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if ((y - A.y0) % every === 0 || y === A.y1) el("text", { x: xOf(y), y: L.Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null;
      var showTheme = function (k) {
        closePop();
        themeOn = themeOn === k ? null : k;
        svg.classList.toggle("rmap-dim", themeOn !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.theme === themeOn); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === themeOn); });
      };
      L.halos.forEach(function (h, k) {
        var c = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      D.links.forEach(function (l) {
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      Object.keys(pair).forEach(function (k) {
        var ab = k.split("-").map(Number), h1 = L.halos[ab[0]], h2 = L.halos[ab[1]];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        el("path", { class: "rmap-band", d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2,
                     "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG);
      });
      var labels = T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        var e = el("text", { class: "rmap-label", x: x, y: lb.y, style: "fill:" + t.color }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        el("circle", { r: R, style: "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () {
          if (fromTouch()) return;
          if (pinned === null && themeOn === null) focus(i); else hoverLabel(p);
          nudge(i);
        });
        g.addEventListener("mouseleave", function () {
          if (fromTouch()) return;
          nudge(null);
          if (pinned === null && themeOn === null) unfocus(); else hoverG.textContent = "";
        });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn);
      });
      cur.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      cur.outside = function () { if (pinned !== null) closePop(); };

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var focus = function (i) {
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        hoverLabel(p);
      };
      var unfocus = function () {
        hoverG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, th = T[p.theme], u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null) { themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; focus(i);
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag" style="color:' + esc(th.color) + '">' + esc(th.name) + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div></div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u ? '<p class="rmap-go"><a href="' + esc(u) + '" target="_blank" rel="noopener">Read the paper \u2197</a></p>' : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      var placePop = function (p) {
        var r = svg.getBoundingClientRect(), w = wrap.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () { pinned = null; pop.hidden = true; unfocus(); };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          if (themeOn !== null) showTheme(themeOn);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? L.Ht : L.H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      place();
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    var mode = null;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
