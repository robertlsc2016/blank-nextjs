"use client";

import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, Home, Check } from "lucide-react";
import { getReflection } from "@/services/getReflection";
import { api } from "@/services/api";
import { Tag } from "@/components/Tag";

const Reading: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [sections, setSections] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showScrollDown, setShowScrollDown] = useState(false);

  const [fontSize, setFontSize] = useState<number>(16);

  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    fetchReflection();
  }, []);

  const fetchReflection = async () => {
    setLoading(true);
    try {
      const { data } = await getReflection();
      if (data) {
        setData(data);
        setSections(Object.keys(data));
        setCurrentIndex(0);
      }
    } catch (err) {
      console.error("Erro ao gerar reflexão:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data || !sections.length) {
    return (
      <Container>
        <p>Criando uma Reflexão para Você!</p>
      </Container>
    );
  }

  const isLastScreen = currentIndex === sections.length;
  const currentSection = data[sections[currentIndex]];

  const resetScrollState = () => {
    setShowScrollDown(false);
    if (scrollRef.current)
      scrollRef.current.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleNext = () => {
    if (currentIndex < sections.length) {
      setCurrentIndex((prev) => prev + 1);
      resetScrollState();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      resetScrollState();
    }
  };

  const finishReading = async () => {
    await api.post("/streak/control/today-completed");
    router.push("/home");
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const isEndReached = el.scrollTop + el.clientHeight >= el.scrollHeight - 20;
    setShowScrollDown(!isEndReached);
  };

  const scrollToEnd = () => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  };

  const handleFontSizeChange = (action: "increase" | "decrease") => {
    if (action == "increase" && fontSize < 64) {
      setFontSize((prev) => prev + 2);
    }

    if (action == "decrease" && fontSize > 12) {
      setFontSize((prev) => prev - 2);
    }
  };

  return (
    <Container>
      <Tag />
      <InnerWrapper>
        <Content>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: "16px",
              // border: "1px solid red",
            }}
          >
            <Title>
              {isLastScreen
                ? "Leitura de hoje realizada!"
                : currentSection?.section_name}
            </Title>

            {!isLastScreen && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "24px",
                }}
              >
                <p
                  onClick={() => handleFontSizeChange("decrease")}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    // background: 'red',
                    height: "100%",
                    width: "32px",
                    fontSize: "24px",
                    fontWeight: "200",
                    opacity: "0.5",
                    color: "gray",
                    cursor: "pointer",
                  }}
                >
                  A-
                </p>

                <p
                  onClick={() => handleFontSizeChange("increase")}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    // background: 'red',
                    height: "100%",
                    width: "32px",
                    fontSize: "24px",
                    fontWeight: "100",
                    opacity: "0.5",
                    color: "gray",
                    cursor: "pointer",
                  }}
                >
                  A+
                </p>
              </div>
            )}
          </div>

          {!isLastScreen && (
            <ScrollContainer>
              <ScrollContent ref={scrollRef} onScroll={handleScroll}>
                <Verse fontSize={fontSize}>{currentSection.text}</Verse>
                {currentIndex === 0 && (
                  <Reference>
                    {data.verse_of_day.book_name} {data.verse_of_day.chapter}:
                    {data.verse_of_day.verse}
                  </Reference>
                )}
              </ScrollContent>

              {showScrollDown && (
                <ScrollToEndButton onClick={scrollToEnd}>
                  <ArrowDown size={20} color="white" />
                </ScrollToEndButton>
              )}
            </ScrollContainer>
          )}
        </Content>
      </InnerWrapper>

      <NavigationWrapper>
        {currentIndex === 0 && (
          <NavButton onClick={finishReading}>
            <Home size={28} color="white" />
          </NavButton>
        )}

        {currentIndex > 0 && (
          <NavButton onClick={handlePrev}>
            <ArrowLeft size={32} color="white" />
          </NavButton>
        )}

        <NavButton
          onClick={isLastScreen ? finishReading : handleNext}
          completed={isLastScreen}
        >
          {isLastScreen ? (
            <Check size={32} color="white" />
          ) : (
            <ArrowRight size={32} color="white" />
          )}
        </NavButton>
      </NavigationWrapper>
    </Container>
  );
};

export const Container = styled.main`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  flex-direction: column;

  background-color: white;
  overflow: hidden;
  position: relative;

  height: 100dvh;
  width: 100dvw;
`;

export const InnerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10vh 16px 96px 16px;

  width: 100%;
  height: 100%;

  max-width: 600px;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  /* height: 500; */

  /* border: 1px solid blue; */

  height: 100%;
  width: 100%;
`;

export const Title = styled.h1`
  font-size: 36px;
  font-weight: bold;
  color: #000;
`;

export const ScrollContainer = styled.div`
  position: relative;
  height: 100%;
  overflow: hidden;

  /* border: 1px solid red; */
`;

export const ScrollContent = styled.div`
  height: 100%;
  overflow-y: auto;
  padding-right: 8px;
  scroll-behavior: smooth;
`;

export const Verse = styled.p<{ fontSize: number }>`
  color: #000;
  /* font-size: fontSize; */
  line-height: 1.5;
  margin-bottom: 16px;

  font-size: ${({ fontSize }) => `${fontSize}px`};
`;

export const Reference = styled.p`
  font-size: 12px;
  color: #828282;
  font-style: italic;
`;

export const NavigationWrapper = styled.div`
  position: fixed;
  bottom: 32px;
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: center;
  align-items: center;
`;

export const NavButton = styled.button<{ completed?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ completed }) =>
    completed ? "#4ad028bc" : "#126ce39e"};
  border: none;
  border-radius: 16px;
  width: 64px;
  height: 64px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ completed }) => (completed ? "#3cb41e" : "#0e5bbd")};
  }
`;

export const ScrollToEndButton = styled.button`
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: rgba(18, 108, 227, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
`;

export default Reading;
