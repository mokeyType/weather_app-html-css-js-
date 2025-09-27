

document.addEventListener('DOMContentLoaded',function (){
   let place;
   const apiKey = 'da5cc509bc967933cf9f957a7a06eb9b'; // Replace with a valid API key
   let currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=${apiKey}&units=metric`;
   let forecastWeatherUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${place}&appid=${apiKey}&units=metric`;
   let search_bar = document.querySelector('#input_bar');
   let search_button = document.querySelector('#search_button');
   let today_weather = document.querySelector('.todays_weather');
   let name_s = document.querySelector('.name');
   let temp_s = document.querySelector('.temp');
   let skc_s = document.querySelector('.sky_condition');
   let c_icon = document.querySelector('.icon_c');
   let other_day = document.querySelector('.other_day');
   let d1 = document.querySelector('.d1');
   let d2 = document.querySelector('.d2');
   let d3 = document.querySelector('.d3');
   let d4 = document.querySelector('.d4');
   let body = document.querySelector('body');
   function put_key1(city,key){
      currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;
      return currentWeatherUrl;
   }
   function put_key2(city,key){
    forecastWeatherUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&units=metric`;
    return forecastWeatherUrl;
   }
   function getDayFromTimestamp(timestamp) {
    // Convert seconds to milliseconds
    const date = new Date(timestamp * 1000);

    // Get the full name of the day
    const options = { weekday: 'long' };
    return date.toLocaleDateString('en-US', options);
   }
    
    function display_fw(data){
       let list = data.list;
       let day_container = [d1,d2,d3,d4];
       for(let i = 0;i<4;i++){
         let index = 8*i;
         let ts = list[index].dt;
         let temp = list[index].main.temp;
         const img  = list[index].weather[0].icon; 
         console.log(img);
         let day = getDayFromTimestamp(ts);
         let currentcontainer = day_container[i];
         currentcontainer.children[0].textContent = day;
         currentcontainer.children[1].innerHTML =  `<img src="https://openweathermap.org/img/wn/${img}@2x.png" alt="weather icon">`;
         currentcontainer.children[2].textContent = temp;
       }
    }
     async function find_fw(){
        place = search_bar.value; 
        let fw = put_key2(place,apiKey);
        
        try{
        let response2 = await fetch(fw);
        if(!response2.ok) 
        {   
            throw new Error('Network response was not ok');
        }
        let r2data = await response2.json();
        console.log(r2data);
        display_fw(r2data);
        }
        catch(e){
        other_day.innerHTML = `<p>${e}</p>`;
        }
        finally{
        console.log("all data fetch");
        }
     }
    

     // function to set background 
     function select_bg(con){
        con = con.toLowerCase();;
        body.className = ''; // Reset existing classes


        switch (con) {
        case 'clear':
            body.classList.add('clear');
            break;
        case 'clouds':
            body.classList.add('clouds');
            break;
        case 'rain':
            body.classList.add('rain');
            break;
        case 'snow':
            body.classList.add('snow');
            break;
        default:
            body.classList.add('default');
            break;
        }
     }
     
    //function to display current wheater 
    function display_cw(data){
      name_s.textContent = place;
      temp_s.textContent = "temprature: "+ data.main.temp;
      skc_s.textContent = data.weather[0].description;
      let condition =  data.weather[0].main;
      console.log(condition);
      select_bg(condition);
      const currentIcon = data.weather[0].icon;
      c_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${currentIcon}@2x.png" alt="weather icon">`
    }


   //async function to fetch data
   async function find_tw()
   {
    place = search_bar.value; 
    
    let cw = put_key1(place,apiKey);
    search_button.disabled = true;
    search_button.innerHTML = "loading...";
    
    try{
        let response1 = await fetch(cw);
        if(!response1.ok) 
        {
            throw new Error('Network response was not ok');
        }
        let r1data = await response1.json();
        console.log(r1data);
        display_cw(r1data);
        find_fw();
    }
    catch(e){
        today_weather.innerHTML = `<p>${e}</p>`;
    }
    finally{
        search_button.disabled = false;
        search_button.innerHTML = "search";
    }
     
   }
   search_button.addEventListener('click',find_tw);
})