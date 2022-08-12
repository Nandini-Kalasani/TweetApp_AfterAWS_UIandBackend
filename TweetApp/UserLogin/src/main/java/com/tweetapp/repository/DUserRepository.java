package com.tweetapp.repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBSaveExpression;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBScanExpression;
import com.amazonaws.services.dynamodbv2.datamodeling.PaginatedScanList;
import com.amazonaws.services.dynamodbv2.model.AttributeValue;
import com.amazonaws.services.dynamodbv2.model.ExpectedAttributeValue;
import com.tweetapp.model.User;


@Repository
public class DUserRepository {
	
	@Autowired
	private DynamoDBMapper dynamoDBMapper;

	public String register(User user) {
		if(user.getFirstName().isEmpty()||user.getLastName().isEmpty()||user.getLoginId().isEmpty()||user.getPassword().isEmpty()||user.getConfirmPassword().isEmpty()||user.getContactNumber().isEmpty())
		{

			try {
			throw new Exception("Enter all the mandatory fields");
			}
			catch(Exception e) {
				e.printStackTrace();
			}
		
		}
		else {
			User u=dynamoDBMapper.load(User.class,user.getLoginId());
		    if(u!=null) {
		     return "user already exists with the login id";
		    }
		    else if(!user.getLoginId().equals(user.getEmail())) {
		    	return "Login Id and Email should be same";
		    }
		    else
		    { 	
			if(user.getPassword().equals(user.getConfirmPassword())) {
				//PasswordEncoder enc=new BCryptPasswordEncoder();
				
				//String pwd=enc.encode(user.getPassword());
				//user.setPassword(pwd);
				//user.setConfirmPassword(pwd);
				dynamoDBMapper.save(user);
				//System.out.println(getAllUsers());
				}
				else {
					try {
					throw new Exception("Confirm password should be same as password");
					}
					catch(Exception e) {
						return "registration failed. Confirm password should be same as password";
					}
				}
			//userRepo.save(user);
			return "registration success";
			//pwd=enc.encode(pwd);
		}
		}
		return "All the fields are mandatory";
	}
	
	public User findByLoginId(String userName) {
		
		System.out.println("find by login");

	
		User user=dynamoDBMapper.load(User.class,userName);
		return user;
		 

		 }

	public User findByEmail(String email) {
		User u=dynamoDBMapper.load(User.class, email);
		//System.out.println(u);
		return dynamoDBMapper.load(User.class, email);
	}

	public void updatePassword(String username, User user) {
		dynamoDBMapper.save(user, new DynamoDBSaveExpression().withExpectedEntry("loginId",
				new ExpectedAttributeValue(new AttributeValue().withS(username))));
	}

	public List<User> searchUserByName(String userName) {

		HashMap<String, AttributeValue> eav = new HashMap<String, AttributeValue>();
		eav.put(":v1", new AttributeValue().withS(userName));

		DynamoDBScanExpression scanExpression = new DynamoDBScanExpression()
				.withFilterExpression("begins_with(loginId,:v1)").withExpressionAttributeValues(eav);

		List<User> users = dynamoDBMapper.scan(User.class, scanExpression);

		return users;

	}

	public List<User> getAllUsers() {

		DynamoDBScanExpression scanExpression = new DynamoDBScanExpression();
		List<User> iList = dynamoDBMapper.scan(User.class, scanExpression);
		return iList;
	}
	public User setPassowrdToken(String email,String token) {
		// TODO Auto-generated method stub
		//User user=userRepo.findByLoginId(email);
		User user=dynamoDBMapper.load(User.class,email);
		//System.out.println(user);
		if(user!=null)
		{
			user.setResetPwdToken(token);
			//userRepo.deleteByLoginId(user.getLoginId());
			//userRepo.save(user);
			
			return user;
		}
		else
		 return null;
		
	}
	public void updatePassword(User user, String newPwd) {
		// TODO Auto-generated method stub
	
			//PasswordEncoder enc=new BCryptPasswordEncoder();
			//String pwd=enc.encode(newPwd);
			user.setPassword(newPwd);
			user.setConfirmPassword(newPwd);
			user.setResetPwdToken(null);
			User u=dynamoDBMapper.load(User.class,user.getLoginId());
			//userRepo.deleteByLoginId(user.getLoginId());
			dynamoDBMapper.delete(u);
			//userRepo.save(user);
			dynamoDBMapper.save(user);
		
		
		
	}

}