"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateDentalTips } from '@/ai/flows/generate-dental-tips';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  query: z.string().min(10, 'Please enter a more detailed question.'),
});

export function AiTipsSection() {
  const [tips, setTips] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTips('');
    try {
      const result = await generateDentalTips({
        query: values.query,
        website: 'website.com',
        email: 'test@test.com',
        address: 'Woodberry Down, London N4 2TG',
        phone: '1234 567 890',
      });
      setTips(result.tips);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem generating your tips. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-tips" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-800">AI Pro Tips</h2>
          <p className="mt-2 font-body text-lg text-gray-600 max-w-2xl mx-auto">
            Have a dental question? Ask our AI assistant for quick tips and advice.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Ask a question</CardTitle>
              <CardDescription>Enter your dental-related question below.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="query"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="e.g., How can I whiten my teeth naturally?" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    {isLoading ? 'Generating...' : 'Get Tips'}
                  </Button>
                </form>
              </Form>
              {tips && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
                  <h3 className="font-headline font-bold text-lg mb-2 text-gray-800">AI-Generated Tip:</h3>
                  <p className="font-body text-gray-700 whitespace-pre-wrap">{tips}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
