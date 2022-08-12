package com.tweetapp.posttweet.config;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.amazonaws.auth.AWSCredentials;
import com.amazonaws.auth.AWSStaticCredentialsProvider;
import com.amazonaws.auth.BasicAWSCredentials;
import com.amazonaws.client.builder.AwsClientBuilder;
import com.amazonaws.regions.Regions;
import com.amazonaws.services.dynamodbv2.AmazonDynamoDB;
import com.amazonaws.services.dynamodbv2.AmazonDynamoDBClientBuilder;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapperConfig;
import com.amazonaws.services.dynamodbv2.model.CreateTableRequest;
import com.amazonaws.services.dynamodbv2.model.ProvisionedThroughput;
import com.amazonaws.services.dynamodbv2.util.TableUtils;

import lombok.Value;

@Configuration
public class DynamoDbConfig {
	
	
	@Bean
    public DynamoDBMapper dynamoDBMapper() {
        return new DynamoDBMapper(buildAmazonDynamoDB());
    }

 

    private AmazonDynamoDB buildAmazonDynamoDB() {
        return AmazonDynamoDBClientBuilder.standard()
                .withEndpointConfiguration(
                        new AwsClientBuilder.EndpointConfiguration("dynamodb.us-east-1.amazonaws.com", "us-east-1"))
                .withCredentials(new AWSStaticCredentialsProvider(
                        new BasicAWSCredentials("AKIA6NTN526EFK2JVEPD", "2V5beSs68cn1Y5YJNRAk/dCy2R5741Mdmdgr6WPF")))
                .build();
    }


	   /* @Value("${aws.accessKey}")
	    private String awsAccessKey;
	    @Value("${aws.secretKey}")
	    private String awsSecretKey;
	    @Bean
	    public DynamoDBMapper dynamoDBMapper() {
	        AmazonDynamoDB client = AmazonDynamoDBClientBuilder.standard()
	                .withCredentials(new AWSStaticCredentialsProvider(amazonAWSCredentials()))
	                .withRegion(Regions.US_EAST_1).build();
	        DynamoDBMapper dynamoDBMapper = new DynamoDBMapper(client, DynamoDBMapperConfig.DEFAULT);
	        init(dynamoDBMapper, client);
	        return dynamoDBMapper;
	    }

	    @Bean
	    public AWSCredentials amazonAWSCredentials() {
	        return new BasicAWSCredentials(awsAccessKey, awsSecretKey);
	    }
	    /*public void init(DynamoDBMapper dynamoDBMapper, AmazonDynamoDB client) {

	        CreateTableRequest tableRequest = dynamoDBMapper.generateCreateTableRequest(Tweet.class);
	        tableRequest.setProvisionedThroughput(new ProvisionedThroughput(1L, 1L));
	        if (TableUtils.createTableIfNotExists(client, tableRequest)) {
	            System.out.println("Table created");
	        }

	    } */

		 

}



	
	
