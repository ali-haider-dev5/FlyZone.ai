import styled from "styled-components";
import { Link } from "react-router-dom";

export const HeroSection = styled(Link)`
  position: relative;
  color: white;
  display: flex;
  align-items: flex-end;
  border-radius: 12px;
  width: 70%;

  &:visited,
  &:active,
  &:focus {
    color: white;
    text-decoration: none;
  }

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    border-radius: 12px;
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const OverlayContent = styled.div`
  width: 100%;
  border-radius: 8px;
  position: absolute;
  padding-inline: 4px;
  bottom: 0;
  left: 0;
  padding: 2rem;
  background: linear-gradient(to top, rgba(0, 0, 0, 1), transparent);
  h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 0;
  }
  p {
    margin-top: 0.5rem;
    font-size: 12px;
    font-weight: 500;
    color: #bababa;
  }
`;

export const HeroSub = styled.div`
  width: 30%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const HeroCards = styled.div`
  padding-inline: 4px;
  display: flex;
  flex-direction: column;

  .banner-img {
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 8px;
  }

  p {
    font-size: 12px;
  }
`;

export const HeroCardLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  width: 100%;

  &:visited,
  &:active,
  &:focus {
    color: inherit;
    text-decoration: none;
  }
`;
export const BlogWrapper = styled.div`

.news-blogs-title {
    font-size: 2.25rem; 
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 2rem;
    position: relative;
    padding-left: 0.5rem;
}

.news-blogs-content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

@media (min-width: 768px) { 
    .news-blogs-content {
        flex-direction: row; 
    }
}

.blog-list-section {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1.5rem; 
}

.blog-item {
    background-color: #FCFCFC;
    padding: 1.25rem;
    border-radius: 0.5rem; 
    border: 1px solid #e2e8f0; 
    transition: box-shadow 0.2s ease-in-out;
    cursor: pointer;
    margin-bottom:16px;
}

.blog-category-date {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}

.blog-category {
    font-size: 12px;
    font-weight: 500; 
    color: #FF6A00;
    text-transform: uppercase;
}
.dotted{
  width: 8px;
  height: 8px;
  border-radius:50px;
  background-color:#FF6A00;
  display: inline-block;
}

.blog-date {
    font-size: 0.75rem; 
    color: #6b7280;
    font-weight:500
}

.blog-title-arrow {
    display: flex;
    align-items: flex-start; 
    justify-content:space-between;
}

.blog-title {
    font-size: 12px;
    font-weight: 600;
    color: #1a202c;
}

.arrow-icon {
    width: 1.25rem; /* w-5 */
    height: 1.25rem; /* h-5 */
    color: #4a5568; /* text-gray-600 */
    flex-shrink: 0; /* Prevent it from shrinking */
    transition: transform 0.2s ease-in-out;
}

.blog-item:hover .arrow-icon {
    transform: translateX(4px); /* Slight movement on hover */
}

.blog-author {
    font-size: 0.875rem; /* text-sm */
    color: #4a5568; /* text-gray-700 */
    font-style: italic; /* Added for anonymous */
}

.featured-section {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

@media (min-width: 768px) { 
    .featured-section {
        width: 350px; 
        flex-shrink: 0;
    }
}

.featured-card {
    background-color: #ffffff;
    border-radius: 0.5rem;
    overflow: hidden; 
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    position: relative;
    color: #ffffff;
    margin-bottom:16px;
    cursor: pointer;
}
.featured-small-image{
   width: 100%;
    height: 200px; 
    object-fit: cover;
    display: block;
}
.blog-description{
  color:#272727;
  font-size:12px;
  margin-top:10px;
}

.featured-image {
    width: 100%;
    height: 238px; 
    object-fit: cover;
    display: block;
}

.featured-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0)); /* Gradient overlay */
    padding: 1rem;
    padding-top: 3rem; /* Push text up from bottom */
}

.featured-description {
    font-size: 1.125rem; /* text-lg */
    font-weight: 600; /* font-semibold */
    line-height: 1.4;
}

/* Specific styling for the smaller featured card */
.featured-card-small .featured-image {
    height: 150px; /* Smaller height for the second featured image */
}

.featured-card-small .featured-overlay {
    padding: 0.75rem;
    padding-top: 2rem;
}

.featured-card-small .featured-description {
    font-size: 0.95rem; /* Slightly smaller text */
}
.news-blogs-title span{
  background: linear-gradient(90deg, #0C3DF2 0%, #01B5FF 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
`