import React from "react";
import { FaThumbsUp } from "react-icons/fa";
import { BsFillReplyFill } from "react-icons/bs";
import { MdReport } from "react-icons/md";
import FlyzoneImg from "../../../assets/images/flyzone-memories-2.jpg";
import Profile from "../../../assets/images/Avatar1.png";
import { AiOutlineLike } from "react-icons/ai";
import { FaRegCommentDots } from "react-icons/fa6";
import { IoEyeOutline } from "react-icons/io5";
import { BsFillSendFill } from "react-icons/bs";
import {
  Container,
  ThreadHeader,
  UserRow,
  Avatar,
  CommentAvatar,
  UserInfo,
  UserInfoTime,
  Description,
  PostImage,
  StatsRow,
  CommentBox,
  CommentDiv,
  CommentInput,
  CommentItem,
  CommentPostImage,
  CommentActions,
  Reply,
  LoadMore,
} from "./style";

export default function ThreadDetail() {
  return (
    <div className="container layout-space">
      <Container>
        <ThreadHeader>
          Event Forum &gt; What an amazing catch today in the South Pacific!
        </ThreadHeader>
        <div className="px-4 py-3">
          <UserRow>
            <Avatar src={Profile} />
            <div>
              <UserInfo>
                What an amazing catch today in the South Pacific!
              </UserInfo>
              <UserInfoTime>02-12-2025 03:07 PM</UserInfoTime>
            </div>
          </UserRow>

          <Description>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Description>

          <PostImage src={FlyzoneImg} />

          <StatsRow>
            <span>
              <AiOutlineLike size={22} color="#0771EF" /> 910
            </span>
            <span>
              <FaRegCommentDots size={22} color="#0771EF" /> 63,758
            </span>
            <span>
              <IoEyeOutline size={22} color="#0771EF" /> 57,266
            </span>
          </StatsRow>

          <CommentBox>
            <CommentAvatar src={Profile} />
            <CommentDiv placeholder="Type something...">
              <CommentInput placeholder="Type your comment here..." />
              <BsFillSendFill color="#0771EF" />
            </CommentDiv>
          </CommentBox>

          <CommentItem>
            <Avatar src="https://i.pravatar.cc/40?u=user1" />
            <div>
              <UserRow>
                <div>
                  <UserInfo>Jack Daniels</UserInfo>
                  <UserInfoTime>02-12-2025 03:07 PM</UserInfoTime>
                </div>
              </UserRow>
              <Description>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore.Lorem ipsum dolor sit amet,
                consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                labore.Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor incididunt ut labore.
              </Description>
              <CommentPostImage src={FlyzoneImg} />
              <CommentActions>
                <span>
                  <FaThumbsUp /> 29 Likes
                </span>
                <span>
                  <BsFillReplyFill /> 14 replies
                </span>
                <span>
                  <MdReport color="red" /> Report
                </span>
              </CommentActions>

              <Reply>
                <UserRow>
                  <Avatar src="https://i.pravatar.cc/40?u=user2" />
                  <div>
                    <UserInfo>Jack Daniels</UserInfo>
                    <small>02-12-2025 03:07 PM</small>
                  </div>
                </UserRow>
                <Description>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore.
                </Description>
              </Reply>
            </div>
          </CommentItem>

          <CommentItem>
            <UserRow>
              <Avatar src="https://i.pravatar.cc/40?u=user3" />
              <div>
                <UserInfo>Jack Daniels</UserInfo>
                <small>02-12-2025 03:07 PM</small>
              </div>
            </UserRow>
            <Description>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore.
            </Description>
            <PostImage src={FlyzoneImg} />
            <CommentActions>
              <span>
                <FaThumbsUp /> 29 Likes
              </span>
              <span>
                <BsFillReplyFill /> 14 replies
              </span>
              <span>
                <MdReport color="red" /> Report
              </span>
            </CommentActions>
          </CommentItem>

          <LoadMore>
            <span>◉ Load more comments</span>
          </LoadMore>
        </div>
      </Container>
    </div>
  );
}
