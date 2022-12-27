//openweathermap.org API KEY : a7af1366f876314e1a5aa6a80df4f6a4
const APIKEY = "a7af1366f876314e1a5aa6a80df4f6a4";

function onGeoOk(position){
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    console.log("경도 : " + lat );
    console.log("위도 : " + lon );
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIKEY}&units=metric`;
    console.log("url : " + url);
    fetch(url).then(response => response.json()).then(data => {
        const city = document.querySelector("#weather span:first-child")
        const weather = document.querySelector("#weather span:last-child")
        city.innerText = data.name;
        weather.innerText = data.weather[0].main;

    });
}
function onGeoError(){
    alert("위치를 찾을 수 없어 날씨안내가 불가합니다.");
}


navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);