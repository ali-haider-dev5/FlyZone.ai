import Styled from "styled-components";
const PhotoLibraryWrpper = Styled.div`

.gallery{
height:345px;
overflow-y:auto;
}

.gallery-img img{
width:33.33%;
padding: 4px;
border-radius: 12px;
object-fit: cover;
}

.gallery-half img{
width:50%;
padding: 4px;
border-radius: 12px;
object-fit: cover;
}

.gallery-full img{
width:100%;
padding: 4px;
border-radius: 12px;
object-fit: cover;

}


`;
export default PhotoLibraryWrpper;
