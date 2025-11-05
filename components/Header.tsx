"use client";

import Link from "next/link";
import styled from "styled-components";

const HeaderWrapper = styled.header`
    background-color: #1e1e1e;
    color: white;
    padding: 16px 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const Nav = styled.nav`
    margin-top: 8px;
`;

const NavList = styled.ul`
    display: flex;
    gap: 24px; /* space between links */
    list-style: none;
    padding: 0;
    margin: 0;
`;

export default function Header() {
return (
    <HeaderWrapper>
    <h2>CS391 Arsenal App</h2>
    <Nav>
        <NavList>
        <li>
            <Link href="/">Home</Link>
        </li>
        <li>
            <Link href="/arsenal">Players</Link>
        </li>
        </NavList>
    </Nav>
    </HeaderWrapper>
);
}