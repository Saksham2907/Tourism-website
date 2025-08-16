function initMap() {
  // Center map at Rishikesh
  var rishikesh = { lat: 30.0869, lng: 78.2676 };

  var map = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: rishikesh,
  });

  // Add marker
  new google.maps.Marker({
    position: rishikesh,
    map: map,
    title: "Welcome to Rishikesh!",
  });
}
