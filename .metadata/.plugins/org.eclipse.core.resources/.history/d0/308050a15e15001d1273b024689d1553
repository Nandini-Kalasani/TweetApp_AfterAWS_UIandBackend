FROM openjdk:8-jdk-alpine
LABEL maintainer="nandini.kalasani"
EXPOSE 9090
ADD target/UserLogin-0.0.1-SNAPSHOT.jar UserLogin-0.0.1-SNAPSHOT.jar
ENTRYPOINT ["java", "-jar", "/UserLogin-0.0.1-SNAPSHOT.jar"]