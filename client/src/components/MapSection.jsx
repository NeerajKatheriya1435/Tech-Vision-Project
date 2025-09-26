
import React from "react";
import "../css/mapsection.css";

const MapSection = () => {
    return (
        <div className="map-container">
            <div className="map-frame">
                {/* Head Office */}
                <div className="map-box">
                    <iframe
                        title="Institute Location"
                        src="https://maps.google.com/maps?q=Tech Vision Technologies, Rampur Garden, Bareilly, UP&output=embed"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default MapSection;


