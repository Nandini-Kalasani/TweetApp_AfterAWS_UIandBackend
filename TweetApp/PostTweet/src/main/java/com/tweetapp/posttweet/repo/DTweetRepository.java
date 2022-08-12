package com.tweetapp.posttweet.repo;

import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapperTableModel;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBQueryExpression;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBSaveExpression;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBScanExpression;
import com.amazonaws.services.dynamodbv2.document.QueryFilter;
import com.amazonaws.services.dynamodbv2.document.Table;
import com.amazonaws.services.dynamodbv2.document.spec.QuerySpec;
import com.amazonaws.services.dynamodbv2.model.AttributeValue;
import com.amazonaws.services.dynamodbv2.model.Condition;
import com.amazonaws.services.dynamodbv2.model.ExpectedAttributeValue;
import com.amazonaws.services.dynamodbv2.model.QueryRequest;
import com.amazonaws.services.dynamodbv2.model.QueryResult;
import com.tweetapp.posttweet.model.Tweet;


@Repository
public class DTweetRepository{
	
	@Autowired
	private DynamoDBMapper dynamoDBMapper;

	public String postTweet(String token,String cuser,Tweet tweet) {
		
		if(token!=null&&cuser!=null)
		{
		Calendar calendar = Calendar.getInstance();
		Date now = calendar.getTime();
		String date=now.toString();
		tweet.setPostedOn(date);
		
		dynamoDBMapper.save(tweet);
		//kafkaTemplate.send(topic,"saving tweet");
		return "Tweet Posted";
		}
		else
			return "session invalid";
		
	}
	

	public String updateTweet(String token,String cuser, Tweet tweet) {
		
		if(token!=null&&cuser!=null)
		{
			
		Tweet t=dynamoDBMapper.load(Tweet.class,tweet.getTweetId());
		dynamoDBMapper.delete(t);
		System.out.println("update method");
		//tweetRepo.deleteByTweetId(t.getTweetId());
		Calendar calendar = Calendar.getInstance();
		Date now = calendar.getTime();
		String date=now.toString();
		tweet.setPostedOn(date);
		dynamoDBMapper.save(tweet);
		//kafkaTemplate.send(topic,cuser+" Updatating tweet "+tweet.getTweetId());
		return "Tweet Updated";
		}
		else {
			return "session invalid";
		}
		/*System.out.println("update method");
		dynamoDBMapper.save(tweet, new DynamoDBSaveExpression().withExpectedEntry("tweetId",
				new ExpectedAttributeValue(new AttributeValue().
						withS(tweet.getTweetId())))
				);
		return "success";*/
	}
	
	public int like(String token,String cuser,String tweetId) {
		
		if(cuser!=null)
		{
		
			
		Tweet t=dynamoDBMapper.load(Tweet.class,tweetId);//tweetRepo.findByTweetId(tweetId);
		
		int likes=t.getLikes();
		t.setLikes(++likes);
		String date=t.getPostedOn();
		Tweet tw=dynamoDBMapper.load(Tweet.class,tweetId);
		dynamoDBMapper.delete(tw);
		System.out.println("likes method");
		
		t.setPostedOn(date);
		dynamoDBMapper.save(t);
		//kafkaTemplate.send(topic,cuser+" liked tweet "+tweetId);
		return t.getLikes();
		}
		else
		{
			//System.out.println("like else");
			return -1;
		}
		
		/*Tweet tw=dynamoDBMapper.load(Tweet.class, tweetId);
		int likes=tw.getLikes();
		tw.setLikes(++likes);
		dynamoDBMapper.save(tw, new DynamoDBSaveExpression().withExpectedEntry("tweetId",
				new ExpectedAttributeValue(new AttributeValue().withS(tweetId))));
		return tw.getLikes();*/
	}

	public List<Tweet> searchUserByLogin(String userName) {

		 HashMap<String, AttributeValue> expressionAttributeValues = new HashMap<String, AttributeValue>();
		 expressionAttributeValues.put(":v1", new AttributeValue().withS(userName));

		 DynamoDBScanExpression scanExpression = new DynamoDBScanExpression()
		.withFilterExpression("begins_with(userLoginId,:v1)").withExpressionAttributeValues(expressionAttributeValues);

		 List<Tweet> users = dynamoDBMapper.scan(Tweet.class, scanExpression);

		 return users;

		 }

	
	public String deleteTweet(String token,String cuser,String tweetId) {
		Tweet tw=dynamoDBMapper.load(Tweet.class, tweetId);
		dynamoDBMapper.delete(tw);
		return "Tweet Deleted!!!";
	}
	
	public Tweet getTweetByID(String tweetId) {
		Tweet tw=dynamoDBMapper.load(Tweet.class, tweetId);
		return tw;
	}

	public List<Tweet> getAllTweets(String token,String loginId ) {
		
		
		/*System.out.println("entered  method getall tweets");
		if(token!=null&&loginId!=null) {
			//System.out.println("session valid");
		List<Tweet> tweets=dynamoDBMapper.load(),loginId);//tweetRepo.findByUserLoginId(loginId);
		//kafkaTemplate.send(topic,"getting all tweets of "+loginId);
		
		/*if(tweets.size()==0)
			return new ExceptionMessage("No posts to display");
		 return tweets;
	
		}
		else {
			//System.out.println("invalid");
			return new String("session invalid");
		}
      */
		DynamoDBScanExpression scanExpression = new DynamoDBScanExpression();
		List<Tweet> iList = dynamoDBMapper.scan(Tweet.class, scanExpression);
		return iList;
		
        
	}

}