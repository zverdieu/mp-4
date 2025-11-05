"use client";

import styled from "styled-components";

const FooterWrapper = styled.footer`
    background-color: #1e1e1e;
    color: white;
    padding: 16px 32px;
    text-align: center;

    a {
        color: #f0a500;
        text-decoration: underline;
        margin-left: 4px;
    }
`;

export default function Footer() {
return (
    <FooterWrapper>
    <p>
        All Rights Reserved by Zacharie Verdieu
        <a href="#">Credits</a> &#169;
    </p>
    </FooterWrapper>
);
}