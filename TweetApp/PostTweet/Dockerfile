FROM openjdk:8-jdk-alpine
LABEL maintainer="nandini.kalasani"
EXPOSE 8081
ADD target/PostTweet-0.0.1-SNAPSHOT.jar PostTweet-0.0.1-SNAPSHOT.jar
ENTRYPOINT ["java", "-jar", "/PostTweet-0.0.1-SNAPSHOT.jar"]