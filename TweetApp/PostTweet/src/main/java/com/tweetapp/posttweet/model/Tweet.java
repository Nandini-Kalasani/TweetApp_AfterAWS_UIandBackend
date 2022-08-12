package com.tweetapp.posttweet.model;


import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBAttribute;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBHashKey;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBTable;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.NonNull;

/*@Data
@Document
@NoArgsConstructor
@AllArgsConstructor*/
@DynamoDBTable(tableName="Tweet")
public class Tweet {

	@DynamoDBHashKey
    @DynamoDBAttribute
	private String tweetId;
	
	/*public Tweet(String tweetId, @NonNull String tweet, @NonNull String userLoginId, String postedOn) {
		super();
		//Calendar calendar = Calendar.getInstance();
		//Date now = calendar.getTime();
		this.tweetId = tweetId;
		this.tweet = tweet;
		this.userLoginId = userLoginId;
		this.postedOn = postedOn;
	}*/
	public Tweet(){
		
	}
	public String getTweetId() {
		return tweetId;
	}
	public void setTweetId(String tweetId) {
		this.tweetId = tweetId;
	}
	@NonNull
	@DynamoDBAttribute
	private String tweet;
	
	@NonNull
	@DynamoDBAttribute
	//@DynamoDBHashKey
	private String userLoginId;
	//@NonNull
	@DynamoDBAttribute
	private String postedOn;
	@DynamoDBAttribute
	private int likes;
	@Override
	public String toString() {
		return "Tweet [tweetId=" + tweetId + ", tweet=" + tweet + ", userLoginId=" + userLoginId + ", postedOn="
				+ postedOn + ", likes=" + likes + "]";
	}
	public int getLikes() {
		return likes;
	}
	public void setLikes(int likes) {
		this.likes = likes;
	}
	public String getTweet() {
		return tweet;
	}
	public void setTweet(String tweet) {
		this.tweet = tweet;
	}
	public String getUserLoginId() {
		return userLoginId;
	}
	public void setUserLoginId(String userLoginId) {
		this.userLoginId = userLoginId;
	}
	public String getPostedOn() {
		return postedOn;
	}
	public void setPostedOn(String now) {
		this.postedOn = now;
	}
	
	
}
