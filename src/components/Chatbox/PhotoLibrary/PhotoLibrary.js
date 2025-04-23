import React from "react";
import PhotoLibraryWrpper from "./style";
import GalleryImage1 from "../../../assets/images/new/g-1.JPG";
import GalleryImage2 from "../../../assets/images/new/g-2.JPG";
import GalleryImage3 from "../../../assets/images/new/g-3.JPG";
import GalleryImage4 from "../../../assets/images/new/g-4.JPG";

function PhotoLibrary() {
  return (
    <PhotoLibraryWrpper>
      <div className="d-flex flex-column align-items-center justify-content-center gallery">
        <div className="d-flex flex-row">
          <div className="gallery-img">
            <img src={GalleryImage4} alt="Gallery 1"></img>
            <img src={GalleryImage2} alt="Gallery 2"></img>
            <img src={GalleryImage3} alt="Gallery 3"></img>
          </div>
        </div>
        <div className="d-flex flex-row">
          <div className="gallery-half">
            <img src={GalleryImage4} alt="Gallery 1"></img>
            <img src={GalleryImage2} alt="Gallery 2"></img>
          </div>
        </div>
        <div className="gallery-full">
          <img src={GalleryImage1} alt="Gallery 4"></img>
        </div>
        <div className="d-flex flex-row">
          <div className="gallery-img">
            <img src={GalleryImage4} alt="Gallery 1"></img>
            <img src={GalleryImage2} alt="Gallery 2"></img>
            <img src={GalleryImage3} alt="Gallery 3"></img>
          </div>
        </div>
        <div className="d-flex flex-row">
          <div className="gallery-half">
            <img src={GalleryImage4} alt="Gallery 1"></img>
            <img src={GalleryImage2} alt="Gallery 2"></img>
          </div>
        </div>
        <div className="gallery-full">
          <img src={GalleryImage1} alt="Gallery 4"></img>
        </div>
        <div className="d-flex flex-row">
          <div className="gallery-img">
            <img src={GalleryImage4} alt="Gallery 1"></img>
            <img src={GalleryImage2} alt="Gallery 2"></img>
            <img src={GalleryImage3} alt="Gallery 3"></img>
          </div>
        </div>
        <div className="d-flex flex-row">
          <div className="gallery-half">
            <img src={GalleryImage4} alt="Gallery 1"></img>
            <img src={GalleryImage2} alt="Gallery 2"></img>
          </div>
        </div>
        <div className="gallery-full">
          <img src={GalleryImage1} alt="Gallery 4"></img>
        </div>
        {/* <button className="load-more">Load More</button> */}
      </div>
    </PhotoLibraryWrpper>
  );
}

export default PhotoLibrary;
