package com.tweetapp.posttweet.repo;

import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.AutoConfigureOrder;
import org.springframework.stereotype.Repository;

import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBSaveExpression;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBScanExpression;
import com.amazonaws.services.dynamodbv2.model.AttributeValue;
import com.amazonaws.services.dynamodbv2.model.ExpectedAttributeValue;
import com.tweetapp.posttweet.model.Reply;
import com.tweetapp.posttweet.model.Tweet;


@Repository
public class DReplyRepository {

	@Autowired
	private DynamoDBMapper dynamoDBMapper;
	
	
	public String replyTweet(String token,String username,Reply reply,String id) {
		if(token!=null) {
			Calendar calendar = Calendar.getInstance();
			Date now = calendar.getTime();
			String date=now.toString();
			reply.setRepliedOn(date);
			reply.setTweetId(id);
			dynamoDBMapper.save(reply);
			//kafkaTemplate.send(topic,username+" replied to tweet "+id);
			return "Reply added";
		  }
		else {
			return "token invalid";
		}
		
	
	}
	

	public void updateReply(String tweetId, Reply reply) {
		dynamoDBMapper.save(reply, new DynamoDBSaveExpression().withExpectedEntry("tweetId",
				new ExpectedAttributeValue(new AttributeValue().withS(tweetId))));
	}
	
	

	public Reply getRepliesByTweetId(String token,String userName,String tweetId) {

		 HashMap<String, AttributeValue> expressionAttributeValues = new HashMap<String, AttributeValue>();
		 expressionAttributeValues.put(":v1", new AttributeValue().withS(userName));

		 DynamoDBScanExpression scanExpression = new DynamoDBScanExpression()
		.withFilterExpression("begins_with(tweetId,:v1)").withExpressionAttributeValues(expressionAttributeValues);

		 List<Reply> replies = dynamoDBMapper.scan(Reply.class, scanExpression);

		 return replies.get(0);

		 }
	public String deleteReply(String token,String cuser,String replyId) {
		// TODO Auto-generated method stub
		//Reply r=replyRepo.findByReplyId(replyId);
		
		if(token!=null&&cuser!=null)
		{
			Reply r=dynamoDBMapper.load(Reply.class,replyId);
		dynamoDBMapper.delete(r);
		//kafkaTemplate.send(topic,cuser+" deleting tweet ");
		return "reply deleted";
		}
		else
			return "token invalid";
	}
	public List<Reply> getRepliesByTweet(String token,String cuser,String tweetId) {
		// TODO Auto-generated method stub
		if(token!=null)
		{
			System.out.println("replies method");
			DynamoDBScanExpression scanExpression = new DynamoDBScanExpression();
			List<Reply> iList = dynamoDBMapper.scan(Reply.class, scanExpression);
			return iList;
		}
		else
			return null;
	}

}
