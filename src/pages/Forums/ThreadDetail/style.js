import styled from "styled-components";

export const Container = styled.div`
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
`;

export const ThreadHeader = styled.div`
  background: linear-gradient(to right, #007bff, #00c6ff);
  padding: 10px 20px;
  color: #fff;
  font-weight: bold;
  font-size: 18px;
  border-radius: 10px 10px 0 0;
`;

export const UserRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
`;

export const Avatar = styled.img`
  width: 67px;
  height: 67px;
  border-radius: 50%;
  object-fit: cover;
`;

export const CommentAvatar = styled.img`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
`;

export const UserInfo = styled.div`
  font-weight: 500;
  font-size: 16px;
`;

export const UserInfoTime = styled.div`
  font-weight: 500;
  font-size: 14px;
  color: #474747;
`;

export const Description = styled.p`
  font-weight: 400;
  font-size: 14px;
  color: #474747;
  padding-top: 4px;
`;

export const PostImage = styled.img`
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  margin: 6px 0;
`;

export const CommentPostImage = styled.img`
  width: 30%;
  max-height: 400px;
  object-fit: cover;
  margin: 6px 0;
  border-radius: 11px;
`;

export const StatsRow = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #333;
  padding: 0px 10px;
`;

export const CommentBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  padding-block: 10px;
`;

export const CommentDiv = styled.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border: none;
  outline: none;
  font-size: 14px;
  border: 1px solid #cfe5ff;
  border-radius: 8px;
  background-color: #f6f6f6;
  color: #8c8c8c;
  padding-right: 20px;
`;

export const CommentInput = styled.input`
  border: none;
  outline: none;
  font-size: 14px;
  border-radius: 8px;
  padding: 10px;
  background-color: #f6f6f6;
  color: #8c8c8c;
`;

export const CommentItem = styled.div`
  margin-top: 30px;
  border: 2px solid black;
  display: flex;
  flex-direction: row;
  padding: 10px;
  gap: 10px;
`;

export const CommentActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  font-size: 12px;
  color: #555;
`;

export const Reply = styled.div`
  padding-left: 60px;
  margin-top: 20px;
`;

export const LoadMore = styled.div`
  text-align: center;
  padding: 20px;
  color: #999;
  cursor: pointer;
`;
