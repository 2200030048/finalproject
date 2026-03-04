function searchPlace(){

let input=document.getElementById("searchInput").value.toLowerCase();
let result=document.getElementById("results");

result.innerHTML="";

if(input==="beach"){

result.innerHTML=`
<h2>Beach Recommendations</h2>
<img src="images/beach1.jpg">
<img src="images/beach2.jpg">
`;

}

else if(input==="temple"){

result.innerHTML=`
<h2>Temple Recommendations</h2>
<img src="images/temple1.jpg">
<img src="images/temple2.jpg">
`;

}

else if(input==="country"){

result.innerHTML=`
<h2>Country Recommendations</h2>
<img src="images/country1.jpg">
<img src="images/country2.jpg">
`;

}

else{

result.innerHTML="<p>No results found</p>";

}

}